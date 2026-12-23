import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { dentroDoLimite, MIN } from "./lib/seguranca";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Páginas que dependem de login/sessão nunca vão para o cache da CDN.
const PRIVATE_PREFIXES = ["/admin", "/conta", "/carrinho", "/api", "/_serverFn"];

/**
 * Deixa a CDN da Vercel guardar páginas públicas por 60 s (e servir a cópia
 * antiga enquanto atualiza em segundo plano). Antes era "max-age=0" em tudo,
 * então cada visita ia até o banco (~1–1,5 s de espera, 9 s no cold start).
 * Só aplica a GET anônimo (sem cookie), HTML, status 200 e sem Set-Cookie,
 * para nunca guardar uma página personalizada de um usuário logado.
 */
function withEdgeCache(request: Request, pathname: string, response: Response): Response {
  if (request.method !== "GET") return response;
  if (request.headers.get("cookie")) return response;
  if (PRIVATE_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return response;
  if (response.status !== 200) return response;
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  if (response.headers.has("set-cookie")) return response;
  const headers = new Headers(response.headers);
  headers.set("cache-control", "public, max-age=0, must-revalidate");
  headers.set("cdn-cache-control", "public, s-maxage=60, stale-while-revalidate=300");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}


// ─── Proteções comuns a todas as respostas ────────────────────────────────────
// Cabeçalhos que o navegador usa para se defender:
//  • nosniff: não "adivinha" o tipo do arquivo (evita rodar arquivo como script);
//  • frame-ancestors/X-Frame-Options: outro site não pode exibir este numa moldura
//    escondida para enganar o visitante (clickjacking);
//  • Referrer-Policy: não vaza o endereço completo da página para outros sites;
//  • Permissions-Policy: o site nunca pede câmera, microfone nem localização.
const CABECALHOS_SEGURANCA: Record<string, string> = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "content-security-policy": "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

function comProtecao(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(CABECALHOS_SEGURANCA)) if (!headers.has(k)) headers.set(k, v);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function json(dados: unknown, status = 200): Response {
  return new Response(JSON.stringify(dados), { status, headers: { "content-type": "application/json" } });
}

async function lerCorpo<T>(request: Request): Promise<T | null> {
  try {
    const texto = await request.text();
    if (texto.length > 2000) return null;
    const dados = JSON.parse(texto);
    return dados && typeof dados === "object" ? (dados as T) : null;
  } catch {
    return null;
  }
}

function ipDe(request: Request): string {
  return (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sem-ip";
}

async function atender(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    try {
      // Better Auth intercepta /api/auth/* antes do roteador SSR
      const { pathname } = new URL(request.url);

      // ── OTP bypass: chama auth.api.* diretamente sem passar pelo roteador HTTP
      // (evita o bug de 404 no plugin emailOTP via auth.handler)
      if (pathname === "/api/otp/send" && request.method === "POST") {
        const { auth } = await import("./lib/auth");
        const body = await lerCorpo<{ email: string; type: string }>(request);
        if (!body) return json({ error: "Pedido inválido." }, 400);
        // Corta o disparo de e-mails em massa: 5 por IP e 3 por e-mail a cada 15 min.
        const ip = ipDe(request);
        const email = String(body.email ?? "").trim().toLowerCase();
        if (!dentroDoLimite(`otp-envio:${ip}`, 5, 15 * MIN) || !dentroDoLimite(`otp-envio-email:${email}`, 3, 15 * MIN)) {
          return json({ error: "Muitas tentativas. Aguarde alguns minutos e tente de novo." }, 429);
        }
        try {
          await (auth.api as any).sendVerificationOTP({ body: { email, type: body.type } });
          return new Response(JSON.stringify({ success: true }), {
            headers: { "content-type": "application/json" },
          });
        } catch (e: any) {
          const status = typeof e?.statusCode === "number" ? e.statusCode : 400;
          return new Response(JSON.stringify({ error: e?.message ?? String(e) }), {
            status,
            headers: { "content-type": "application/json" },
          });
        }
      }

      if (pathname === "/api/otp/verify" && request.method === "POST") {
        const { auth } = await import("./lib/auth");
        const body = await lerCorpo<{ email: string; otp: string }>(request);
        if (!body) return json({ error: "Pedido inválido." }, 400);
        // Impede tentar adivinhar o código: 10 tentativas por IP e por e-mail a cada 15 min.
        const ip = ipDe(request);
        const email = String(body.email ?? "").trim().toLowerCase();
        if (!dentroDoLimite(`otp-codigo:${ip}`, 10, 15 * MIN) || !dentroDoLimite(`otp-codigo-email:${email}`, 10, 15 * MIN)) {
          return json({ error: "Muitas tentativas. Aguarde alguns minutos e tente de novo." }, 429);
        }
        try {
          // asResponse: true → retorna Response com Set-Cookie
          const response = await (auth.api as any).signInEmailOTP({ body, asResponse: true }) as Response;
          return response;
        } catch (e: any) {
          const status = typeof e?.statusCode === "number" ? e.statusCode : 400;
          return new Response(JSON.stringify({ error: e?.message ?? String(e) }), {
            status,
            headers: { "content-type": "application/json" },
          });
        }
      }

      // Contador de cliques no WhatsApp (ver src/lib/cliques.ts)
      if (pathname === "/api/clique-whatsapp" && request.method === "POST") {
        const { registrarCliqueWhatsapp } = await import("./lib/cliques");
        return registrarCliqueWhatsapp(request);
      }

      if (pathname.startsWith("/api/auth")) {
        const { auth } = await import("./lib/auth");
        return auth.handler(request);
      }

      // Sitemap índice + sitemaps por seção (ver src/lib/sitemap.ts)
      if (pathname === "/sitemap.xml" || pathname.startsWith("/sitemaps/")) {
        const { handleSitemap, SITEMAP_PATHS } = await import("./lib/sitemap");
        if ((SITEMAP_PATHS as readonly string[]).includes(pathname)) return handleSitemap(pathname);
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withEdgeCache(request, pathname, await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    return comProtecao(await atender(request, env, ctx));
  },
};

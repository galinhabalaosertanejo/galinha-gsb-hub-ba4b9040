// ─── Ferramentas de segurança compartilhadas (só rodam no servidor) ─────────────
//
// • Token assinado (HMAC-SHA256) usado nas sessões do painel e do cliente.
// • Limite de tentativas por IP/e-mail, para travar quem tenta adivinhar senha
//   ou disparar e-mails em massa.
//
// Usa Web Crypto (globalThis.crypto) para não puxar node:crypto no bundle do cliente.

const utf8 = new TextEncoder();

export const b64url = {
  encode: (bytes: Uint8Array) =>
    btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  decode: (s: string) => {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
  },
};

export function sessionSecret(): string {
  // Mesmos nomes que o Better Auth aceita (ele já exige um deles em produção).
  const secret =
    process.env.ADMIN_SESSION_SECRET || process.env.BETTER_AUTH_SECRET || process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("ADMIN_SESSION_SECRET/BETTER_AUTH_SECRET ausente — configure na Vercel.");
  }
  return secret;
}

export async function hmac(message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    utf8.encode(sessionSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, utf8.encode(message));
  return b64url.encode(new Uint8Array(sig));
}

/** Comparação em tempo constante (evita descobrir a assinatura medindo o tempo). */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// ─── Limite de tentativas ─────────────────────────────────────────────────────
// Guardado na memória do servidor. Na Vercel cada instância tem a sua contagem,
// então o limite real pode ser algumas vezes maior — ainda assim corta ataques
// automatizados (milhares de tentativas) sem precisar de tabela nova no banco.

const contagens = new Map<string, { n: number; ate: number }>();

/** Devolve true se ainda pode; false se passou de `max` tentativas na janela. */
export function dentroDoLimite(chave: string, max: number, janelaMs: number): boolean {
  const agora = Date.now();
  if (contagens.size > 5000) {
    for (const [k, v] of contagens) if (v.ate < agora) contagens.delete(k);
  }
  const atual = contagens.get(chave);
  if (!atual || atual.ate < agora) {
    contagens.set(chave, { n: 1, ate: agora + janelaMs });
    return true;
  }
  atual.n += 1;
  return atual.n <= max;
}

/** IP de quem fez a requisição (a Vercel preenche x-forwarded-for). */
export async function ipDaRequisicao(): Promise<string> {
  try {
    const { getRequestIP } = await import("@tanstack/react-start/server");
    return getRequestIP({ xForwardedFor: true }) ?? "sem-ip";
  } catch {
    return "sem-ip";
  }
}

/** Lança erro amigável se o IP passou do limite para esta ação. */
export async function exigirLimite(acao: string, max: number, janelaMs: number, extra = "") {
  const ip = await ipDaRequisicao();
  if (!dentroDoLimite(`${acao}:${ip}${extra ? `:${extra}` : ""}`, max, janelaMs)) {
    throw new Error("Muitas tentativas. Aguarde alguns minutos e tente de novo.");
  }
}

export const MIN = 60 * 1000;

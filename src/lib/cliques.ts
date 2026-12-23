// ─── Contador de cliques no WhatsApp ──────────────────────────────────────────
//
// Cada clique em um link do WhatsApp no site manda um aviso curto para
// /api/clique-whatsapp (ver src/server.ts e analytics-tracker.tsx). Aqui:
//   • registrarCliqueWhatsapp: valida e grava o clique (só no servidor);
//   • resumoCliquesWhatsapp: números para a tela /admin/cliques (só com login).
//
// Privacidade: não guarda IP, nome nem telefone. "visitante" é um código
// embaralhado (IP + navegador + dia + segredo do servidor) que muda todo dia —
// serve só para contar quantas pessoas diferentes clicaram em cada dia.
// Cliques feitos com o login do painel aberto não contam.

import { createServerFn } from "@tanstack/react-start";
import { prisma } from "./prisma";
import { requireAdmin } from "./admin-auth";
import { b64url, dentroDoLimite, MIN, sessionSecret } from "./seguranca";

// Mesmo formato que o Prisma cria para o model WhatsappClick (schema.prisma).
const CRIAR_TABELA = `CREATE TABLE IF NOT EXISTS \`whatsapp_clicks\` (
  \`id\` VARCHAR(191) NOT NULL,
  \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  \`pagina\` VARCHAR(191) NOT NULL,
  \`tipo\` VARCHAR(191) NOT NULL,
  \`produtos\` VARCHAR(191) NULL,
  \`local\` VARCHAR(191) NOT NULL,
  \`celular\` BOOLEAN NOT NULL DEFAULT false,
  \`visitante\` VARCHAR(191) NOT NULL,
  INDEX \`whatsapp_clicks_createdAt_idx\`(\`createdAt\`),
  PRIMARY KEY (\`id\`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`;

let tabela: Promise<unknown> | null = null;
function tabelaPronta() {
  tabela ??= prisma.$executeRawUnsafe(CRIAR_TABELA).catch((err: unknown) => {
    tabela = null; // tenta de novo no próximo clique
    throw err;
  });
  return tabela;
}

const LOCAIS = new Set(["botao-flutuante", "cabecalho", "rodape", "pagina"]);
const ROBO = /bot|crawl|spider|slurp|headless|preview|facebookexternalhit|whatsapp\/|lighthouse/i;

/** O que a pessoa ia pedir, lido da mensagem pronta do link. */
export function lerMensagem(texto: string) {
  const t = texto.toLowerCase();
  const tipo = /formul[aá]rio de contato/.test(t)
    ? "Formulário de contato"
    : /quando vai ter|novamente/.test(t)
    ? "Aviso de disponibilidade"
    : /d[uú]vida/.test(t)
      ? "Dúvida sobre produto"
      : /comprar/.test(t)
        ? "Compra"
        : /informa[cç]/.test(t)
          ? "Informações gerais"
          : "Outro";
  const produtos = [
    /\bovos?\b/.test(t) && "Ovos férteis",
    /\bgalos?\b/.test(t) && "Galo",
    /\bgalinhas?\b/.test(t) && "Galinha",
    /pintinhos?/.test(t) && "Pintinho",
  ].filter(Boolean) as string[];
  return { tipo, produtos };
}

function diaEmBrasilia(d = new Date()) {
  return new Date(d.getTime() - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

async function codigoDoVisitante(ip: string, navegador: string) {
  const dados = new TextEncoder().encode(`${ip}|${navegador}|${diaEmBrasilia()}|${sessionSecret()}`);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", dados));
  return b64url.encode(hash).slice(0, 22);
}

/** Grava um clique. Devolve sempre 204 — quem clica nunca percebe nada. */
export async function registrarCliqueWhatsapp(request: Request): Promise<Response> {
  const pronto = new Response(null, { status: 204 });
  try {
    const navegador = request.headers.get("user-agent") ?? "";
    if (!navegador || ROBO.test(navegador)) return pronto;
    // Cliques do próprio dono (com o painel logado) não contam.
    if (/(?:^|;\s*)admin_session=/.test(request.headers.get("cookie") ?? "")) return pronto;

    const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sem-ip";
    if (!dentroDoLimite(`clique-whats:${ip}`, 30, 10 * MIN)) return pronto;

    const texto = await request.text();
    if (texto.length > 3000) return pronto;
    const corpo = JSON.parse(texto) as { pagina?: unknown; mensagem?: unknown; local?: unknown };
    const pagina = typeof corpo.pagina === "string" && corpo.pagina.startsWith("/") ? corpo.pagina.slice(0, 180) : "/";
    if (pagina.startsWith("/admin")) return pronto;
    const local = typeof corpo.local === "string" && LOCAIS.has(corpo.local) ? corpo.local : "pagina";
    const { tipo, produtos } = lerMensagem(typeof corpo.mensagem === "string" ? corpo.mensagem.slice(0, 1000) : "");

    await tabelaPronta();
    await prisma.whatsappClick.create({
      data: {
        pagina,
        tipo,
        produtos: produtos.length ? produtos.join(", ") : null,
        local,
        celular: /mobile|android|iphone|ipad/i.test(navegador),
        visitante: await codigoDoVisitante(ip, navegador),
      },
    });
  } catch (err) {
    console.error("[clique-whatsapp]", err instanceof Error ? err.message : String(err));
  }
  return pronto;
}

// ─── Resumo para o painel ─────────────────────────────────────────────────────

type Linha = { createdAt: Date; pagina: string; tipo: string; produtos: string | null; local: string; celular: boolean; visitante: string };

const contar = (itens: string[]) =>
  Object.entries(itens.reduce<Record<string, number>>((m, k) => ((m[k] = (m[k] ?? 0) + 1), m), {}))
    .map(([nome, n]) => ({ nome, n }))
    .sort((a, b) => b.n - a.n);

function periodo(linhas: Linha[]) {
  // pessoas = soma, dia a dia, de visitantes diferentes (o código muda todo dia)
  const porDia = new Map<string, Set<string>>();
  for (const l of linhas) {
    const d = diaEmBrasilia(l.createdAt);
    if (!porDia.has(d)) porDia.set(d, new Set());
    porDia.get(d)!.add(l.visitante);
  }
  let pessoas = 0;
  for (const s of porDia.values()) pessoas += s.size;
  return { cliques: linhas.length, pessoas };
}

export const resumoCliquesWhatsapp = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  try {
    await tabelaPronta();
    const desde = new Date(Date.now() - 31 * 24 * 60 * 60 * 1000);
    const [linhas, total, primeiro] = await Promise.all([
      prisma.whatsappClick.findMany({
        where: { createdAt: { gte: desde } },
        orderBy: { createdAt: "desc" },
        take: 50_000,
        select: { createdAt: true, pagina: true, tipo: true, produtos: true, local: true, celular: true, visitante: true },
      }) as Promise<Linha[]>,
      prisma.whatsappClick.count(),
      prisma.whatsappClick.findFirst({ orderBy: { createdAt: "asc" }, select: { createdAt: true } }),
    ]);

    const hoje = diaEmBrasilia();
    const dias = Array.from({ length: 30 }, (_, i) => diaEmBrasilia(new Date(Date.now() - (29 - i) * 86_400_000)));
    const noDia = (d: string) => linhas.filter((l) => diaEmBrasilia(l.createdAt) === d);
    const aPartir = (d: string) => linhas.filter((l) => diaEmBrasilia(l.createdAt) >= d);
    const ult30 = aPartir(dias[0]);

    return {
      ok: true as const,
      desde: primeiro?.createdAt.toISOString() ?? null,
      total,
      hoje: periodo(noDia(hoje)),
      ontem: periodo(noDia(dias[28])),
      semana: periodo(aPartir(dias[23])),
      mes: periodo(ult30),
      porDia: dias.map((d) => ({ dia: d, ...periodo(noDia(d)) })),
      porTipo: contar(ult30.map((l) => l.tipo)),
      porProduto: contar(ult30.flatMap((l) => (l.produtos ? l.produtos.split(", ") : ["Nenhum produto específico"]))),
      porPagina: contar(ult30.map((l) => l.pagina)).slice(0, 8),
      porLocal: contar(ult30.map((l) => l.local)),
      celular: ult30.filter((l) => l.celular).length,
      ultimos: linhas.slice(0, 12).map((l) => ({
        quando: l.createdAt.toISOString(),
        pagina: l.pagina,
        tipo: l.tipo,
        produtos: l.produtos,
        celular: l.celular,
      })),
    };
  } catch (err) {
    console.error("[resumoCliquesWhatsapp]", err instanceof Error ? err.message : String(err));
    return { ok: false as const, erro: "Não foi possível carregar os cliques agora." };
  }
});

import { createFileRoute, useRouter } from "@tanstack/react-router";
import { MessageCircle, MousePointerClick, RefreshCw, Smartphone, Users } from "lucide-react";
import { useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { resumoCliquesWhatsapp } from "@/lib/cliques";
import { PLANTEL } from "@/lib/criatorio";

export const Route = createFileRoute("/admin/cliques")({
  loader: () => resumoCliquesWhatsapp(),
  component: Cliques,
});

const FUSO = "America/Sao_Paulo";
const numero = (n: number) => n.toLocaleString("pt-BR");
const vezes = (n: number, um: string, varios: string) => `${numero(n)} ${n === 1 ? um : varios}`;

function nomeDaPagina(p: string) {
  if (p === "/") return "Início";
  if (p === "/catalogo") return "Loja";
  if (p.startsWith("/catalogo/")) return `Produto: ${PLANTEL[p.slice(10)]?.titulo ?? p.slice(10)}`;
  if (p === "/blog") return "Blog";
  if (p.startsWith("/blog/")) { const t = p.slice(6).replace(/-/g, " ").slice(0, 48); return `Artigo: ${t.charAt(0).toUpperCase()}${t.slice(1)}`; }
  if (p.startsWith("/guia")) return p === "/guia" ? "Guia" : `Guia: ${p.slice(6)}`;
  if (p === "/sobre") return "Institucional";
  if (p === "/contato") return "Contato";
  return p;
}

const NOME_DO_LOCAL: Record<string, string> = {
  "botao-flutuante": "Botão verde flutuante",
  cabecalho: "Cabeçalho (topo)",
  rodape: "Rodapé",
  pagina: "Botões dentro da página",
};

const diaCurto = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

function Cliques() {
  const dados = Route.useLoaderData();
  const router = useRouter();
  const [atualizando, setAtualizando] = useState(false);

  const atualizar = async () => {
    setAtualizando(true);
    await router.invalidate();
    setAtualizando(false);
  };

  if (!dados.ok) {
    return (
      <AdminShell title="Cliques no WhatsApp">
        <div className="rounded-2xl bg-card p-8 text-center text-sm text-muted-foreground shadow-[var(--shadow-soft)]">{dados.erro}</div>
      </AdminShell>
    );
  }

  const vazio = dados.total === 0;
  const maxDia = Math.max(1, ...dados.porDia.map((d) => d.cliques));
  const pctCelular = dados.mes.cliques ? Math.round((dados.celular / dados.mes.cliques) * 100) : 0;

  return (
    <AdminShell title="Cliques no WhatsApp">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Conta cada vez que alguém toca em um botão ou link que abre o seu WhatsApp. Mostra quem chegou até a conversa — não
          quem enviou a mensagem. Seus próprios cliques, com o painel aberto, não entram na conta.
        </p>
        <button
          onClick={atualizar}
          disabled={atualizando}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold hover:bg-muted disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${atualizando ? "animate-spin" : ""}`} /> Atualizar
        </button>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Numero titulo="Hoje" valor={dados.hoje.cliques} pessoas={dados.hoje.pessoas} destaque />
        <Numero titulo="Ontem" valor={dados.ontem.cliques} pessoas={dados.ontem.pessoas} />
        <Numero titulo="Últimos 7 dias" valor={dados.semana.cliques} pessoas={dados.semana.pessoas} />
        <Numero titulo="Últimos 30 dias" valor={dados.mes.cliques} pessoas={dados.mes.pessoas} />
      </div>

      {vazio ? (
        <div className="mt-6 rounded-2xl bg-card p-10 text-center shadow-[var(--shadow-soft)]">
          <MessageCircle className="mx-auto h-8 w-8 text-primary" />
          <p className="mt-3 font-display text-lg">Ainda não há cliques registrados.</p>
          <p className="mt-1 text-sm text-muted-foreground">A contagem começa a partir de agora. Volte mais tarde para ver os números.</p>
        </div>
      ) : (
        <>
          {/* ── Cliques por dia ───────────────────────────────── */}
          <section className="mt-6 min-w-0 rounded-2xl bg-card p-5 shadow-[var(--shadow-soft)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg">Cliques por dia</h2>
              <span className="text-xs text-muted-foreground">Últimos 30 dias · passe o dedo ou o mouse nas barras</span>
            </div>
            <div className="mt-4 flex gap-2">
              <div className="flex w-6 flex-col justify-between pb-6 text-right text-[11px] tabular-nums text-muted-foreground">
                <span>{maxDia}</span>
                <span>0</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="relative flex h-44 items-end gap-[2px] border-b border-border" role="list" aria-label="Cliques por dia nos últimos 30 dias">
                  {dados.porDia.map((d, i) => (
                    <div key={d.dia} role="listitem" tabIndex={0} aria-label={`${diaCurto(d.dia)}: ${vezes(d.cliques, "clique", "cliques")}, ${vezes(d.pessoas, "pessoa", "pessoas")}`} className="group relative flex h-full flex-1 items-end outline-none">
                      <div
                        className={`w-full rounded-t-[4px] transition-colors ${d.cliques ? "bg-primary group-hover:bg-primary/75 group-focus:bg-primary/75" : ""}`}
                        style={{ height: d.cliques ? `${Math.max(3, (d.cliques / maxDia) * 100)}%` : 0 }}
                      />
                      <div className={`pointer-events-none absolute bottom-full z-10 mb-2 hidden whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1.5 text-xs text-background shadow-lg group-hover:block group-focus:block ${i < 4 ? "left-0" : i > 25 ? "right-0" : "left-1/2 -translate-x-1/2"}`}>
                        <b>{diaCurto(d.dia)}</b> · {vezes(d.cliques, "clique", "cliques")} · {vezes(d.pessoas, "pessoa", "pessoas")}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-muted-foreground">
                  {dados.porDia.filter((_, i) => i % 7 === 1 || i === 29).map((d) => (
                    <span key={d.dia}>{diaCurto(d.dia)}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Lista titulo="O que a pessoa ia pedir" itens={dados.porTipo} />
            <Lista titulo="Produtos citados na mensagem" itens={dados.porProduto} />
            <Lista titulo="Página onde clicou" itens={dados.porPagina.map((p) => ({ ...p, nome: nomeDaPagina(p.nome) }))} />
            <Lista titulo="Qual botão foi usado" itens={dados.porLocal.map((p) => ({ ...p, nome: NOME_DO_LOCAL[p.nome] ?? p.nome }))} />
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_2fr]">
            <section className="min-w-0 rounded-2xl bg-card p-5 shadow-[var(--shadow-soft)]">
              <h2 className="flex items-center gap-2 font-display text-lg"><Smartphone className="h-5 w-5 text-primary" /> Aparelho</h2>
              <p className="mt-3 font-display text-4xl tabular-nums">{pctCelular}%</p>
              <p className="text-sm text-muted-foreground">dos cliques dos últimos 30 dias vieram do celular</p>
              <p className="mt-4 text-sm text-muted-foreground">
                Total desde o início: <b className="text-foreground">{vezes(dados.total, "clique", "cliques")}</b>
                {dados.desde && <> (desde {new Date(dados.desde).toLocaleDateString("pt-BR", { timeZone: FUSO })})</>}
              </p>
            </section>

            <section className="min-w-0 overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-soft)]">
              <h2 className="px-5 pt-5 font-display text-lg">Últimos cliques</h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-y bg-muted/50">
                    <tr className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <th className="px-5 py-2.5">Quando</th>
                      <th className="px-5 py-2.5">Página</th>
                      <th className="px-5 py-2.5">Pedido</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {dados.ultimos.map((u, i) => (
                      <tr key={i}>
                        <td className="whitespace-nowrap px-5 py-2.5 tabular-nums text-muted-foreground">
                          {new Date(u.quando).toLocaleString("pt-BR", { timeZone: FUSO, day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}
                          {u.celular && <Smartphone className="ml-1.5 inline h-3.5 w-3.5" aria-label="celular" />}
                        </td>
                        <td className="px-5 py-2.5">{nomeDaPagina(u.pagina)}</td>
                        <td className="px-5 py-2.5 text-muted-foreground">{u.tipo}{u.produtos ? ` · ${u.produtos}` : ""}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </>
      )}

      <p className="mt-6 text-xs text-muted-foreground">
        Sem guardar IP nem dados pessoais. “Pessoas” conta aparelhos diferentes em cada dia; quem volta em outro dia conta de novo.
      </p>
    </AdminShell>
  );
}

function Numero({ titulo, valor, pessoas, destaque }: { titulo: string; valor: number; pessoas: number; destaque?: boolean }) {
  return (
    <div className={`min-w-0 rounded-2xl bg-card p-4 sm:p-5 shadow-[var(--shadow-soft)] ${destaque ? "ring-2 ring-primary/40" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{titulo}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-2 font-display text-2xl tabular-nums sm:text-3xl">
        <MousePointerClick className="h-5 w-5 text-primary" aria-hidden="true" />
        {numero(valor)}
        <span className="text-sm font-normal text-muted-foreground">{valor === 1 ? "clique" : "cliques"}</span>
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Users className="h-3.5 w-3.5" aria-hidden="true" /> {vezes(pessoas, "pessoa", "pessoas")}
      </p>
    </div>
  );
}

function Lista({ titulo, itens }: { titulo: string; itens: { nome: string; n: number }[] }) {
  const max = Math.max(1, ...itens.map((i) => i.n));
  const soma = itens.reduce((s, i) => s + i.n, 0) || 1;
  return (
    <section className="min-w-0 rounded-2xl bg-card p-5 shadow-[var(--shadow-soft)]">
      <h2 className="font-display text-lg">{titulo}</h2>
      <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
      {itens.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">Nada ainda.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {itens.map((i) => (
            <li key={i.nome} title={`${i.nome}: ${vezes(i.n, "clique", "cliques")}`}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0 truncate">{i.nome}</span>
                <span className="shrink-0 tabular-nums text-muted-foreground">
                  <b className="text-foreground">{numero(i.n)}</b> · {Math.round((i.n / soma) * 100)}%
                </span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-muted">
                <div className="h-2 rounded-full bg-primary" style={{ width: `${(i.n / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

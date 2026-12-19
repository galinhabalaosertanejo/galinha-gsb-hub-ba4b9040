import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/site-layout";
import { AdSlot } from "@/components/site/ad-slot";
import { BlogLikeButton } from "@/components/site/blog-like-button";
import { CtaBand } from "@/components/site/page-kit";
import { useEfeitos } from "@/components/criatorio/efeitos";
import { PaginaTopo, atraso } from "@/components/criatorio/pagina-topo";
import { useHydrated } from "@/hooks/use-hydrated";
import { listPublishedBlogSummaries } from "@/lib/blog";
import { GUIA_CHAPTERS, TEMA_CURTO, chapterForPost } from "@/lib/guia-map";
import { plainText } from "@/lib/seo";

// Blog — visual do pacote "Site GSB BH Criatório": destaque grande, filtros
// sobre a borda do topo, busca e o bloco escuro do Guia da GSB.

const TITULO = "Blog do GSB BH Criatório | Manejo, reprodução e saúde da Sertaneja Balão";
const DESCRICAO =
  "Artigos sobre a Galinha Sertaneja Balão: manejo, reprodução, saúde, seleção e o Guia da GSB em oito capítulos.";

export const Route = createFileRoute("/blog/")({
  loader: async () => {
    try {
      const all = await listPublishedBlogSummaries();
      return { posts: all.filter((p) => p.published) };
    } catch {
      return { posts: [] };
    }
  },
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO },
      { property: "og:image", content: "https://galinhagsb.com.br/logo.png" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESCRICAO },
    ],
  }),
  component: Blog,
});

/** Linha de apoio de cada capítulo do Guia, pelo número do capítulo. */
const RESUMO_GUIA: Record<number, string> = {
  1: "Baixa Grande e a formação da raça",
  2: "Padrão morfológico e dimorfismo",
  3: "Cores e padrões da GSB",
  4: "Três rodadas de avaliação",
  5: "Fertilidade e incubação",
  6: "Aquecimento e desenvolvimento",
  7: "Instalações, ração e consumo por fase",
  8: "Vacinas, quarentena e prevenção",
};

const semAcento = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const temaDe = (slug: string) => chapterForPost(slug)?.num ?? 0;

function Meta({ slug, iso }: { slug: string; iso: string }) {
  const hydrated = useHydrated();
  return (
    <div className="meta">
      <span className="cat">{TEMA_CURTO[temaDe(slug)] ?? "Blog"}</span>
      {hydrated && (
        <time dateTime={iso}>
          {new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" }).replace(/\.| de/g, "")}
        </time>
      )}
    </div>
  );
}

function Blog() {
  const { posts } = Route.useLoaderData();
  const [tema, setTema] = useState(0);
  const [busca, setBusca] = useState("");
  const ref = useEfeitos<HTMLDivElement>();
  const temas = [...new Set(posts.map((p) => temaDe(p.slug)).filter(Boolean))].sort((a, b) => a - b);
  const termo = semAcento(busca.trim());
  const visiveis = posts.filter(
    (p) =>
      (tema === 0 || temaDe(p.slug) === tema) &&
      (!termo || semAcento(`${plainText(p.title)} ${plainText(p.excerpt)}`).includes(termo)),
  );
  // O destaque só aparece sem busca: com busca, todos os achados têm o mesmo peso.
  const destaque = termo ? undefined : visiveis[0];
  const lista = destaque ? visiveis.slice(1) : visiveis;

  return (
    <SiteLayout>
      <div className="gsbbh" ref={ref}>
        <PaginaTopo rotulo="Blog e Guia da GSB" titulo="Conteúdo sobre a GSB," destaque="escrito com fonte.">
          Manejo, reprodução, saúde e seleção da Sertaneja Balão. Os artigos separam relato de criador de recomendação técnica.
        </PaginaTopo>

        <section className="secao" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="filtros" role="group" aria-label="Filtrar artigos por tema">
              {[0, ...temas].map((n) => (
                <button key={n} type="button" className="chip" aria-pressed={tema === n} onClick={() => setTema(n)}>
                  {n === 0 ? "Todos" : TEMA_CURTO[n]}
                </button>
              ))}
              <label className="busca">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
                <input type="search" placeholder="Buscar artigo" aria-label="Buscar artigo" value={busca} onChange={(e) => setBusca(e.target.value)} />
              </label>
            </div>

            {destaque && (
              <Link to="/blog/$slug" params={{ slug: destaque.slug }} className="destaque">
                <div className="foto">{destaque.coverImage && <img src={destaque.coverImage} alt="" fetchPriority="high" />}</div>
                <div className="txt">
                  <Meta slug={destaque.slug} iso={destaque.createdAt} />
                  <h2>{plainText(destaque.title)}</h2>
                  {destaque.excerpt && <p className="lead" style={{ fontSize: 16 }}>{plainText(destaque.excerpt)}</p>}
                  <span className="btn mata" style={{ justifySelf: "start" }}>Ler artigo</span>
                </div>
              </Link>
            )}

            <AdSlot slot="blog" label="Espaço publicitário" className="mb-10" placeholder={null} />

            <div className="posts" aria-live="polite">
              {lista.map((p) => (
                <article key={p.id} className="post">
                  <Link to="/blog/$slug" params={{ slug: p.slug }} className="foto" tabIndex={-1} aria-hidden="true">
                    {p.coverImage && <img src={p.coverImage} alt="" loading="lazy" decoding="async" />}
                  </Link>
                  <div className="txt">
                    <Meta slug={p.slug} iso={p.createdAt} />
                    <h3><Link to="/blog/$slug" params={{ slug: p.slug }}>{plainText(p.title)}</Link></h3>
                    <p>{plainText(p.excerpt)}</p>
                    <div><BlogLikeButton postId={p.id} initialCount={p.likeCount} /></div>
                  </div>
                </article>
              ))}
              {visiveis.length === 0 && (
                <p className="vazio">{posts.length ? "Nenhum artigo encontrado com esse filtro." : "Nenhum artigo publicado ainda."}</p>
              )}
            </div>
          </div>
        </section>

        <section className="secao escura">
          <div className="wrap">
            <div className="cabeca">
              <span className="eyebrow" data-reveal>Guia da GSB</span>
              <h2 data-reveal style={atraso(1)}>Oito capítulos, do ovo à seleção.</h2>
              <p className="lead" data-reveal style={atraso(2)}>
                O guia é a página-pilar de cada assunto. Os artigos do blog aprofundam cada ponto.{" "}
                <Link to="/guia" style={{ textDecoration: "underline" }}>Abrir o guia completo</Link>
              </p>
            </div>
            <div className="guia">
              {GUIA_CHAPTERS.map((c, i) => (
                <Link key={c.to} to={c.to as "/"} data-reveal style={atraso((i % 4) + 1)}>
                  <small>CAPÍTULO {c.num}</small>
                  <b>{TEMA_CURTO[c.num]}</b>
                  <span>{RESUMO_GUIA[c.num]}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      <CtaBand
        title="Ficou com alguma dúvida?"
        text="Mande sua pergunta ao criatório: ela pode virar o próximo artigo do blog."
        message="Olá! Li o blog do site e tenho uma dúvida sobre a Sertaneja Balão."
      />
    </SiteLayout>
  );
}

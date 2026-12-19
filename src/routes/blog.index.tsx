import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { SiteLayout } from "@/components/site/site-layout";
import { Palavras } from "@/components/criatorio/pagina-topo";
import { Penas } from "@/components/criatorio/penas";
import { listPublishedBlogSummaries } from "@/lib/blog";
import { cartoesDoBlog, dataCurta } from "@/lib/criatorio-blog";

// Trazido do pacote "Site GSB BH Criatório" com os mesmos textos e classes
// (estilo em styles/criatorio.css).
// Os artigos vêm do painel: um artigo novo entra sozinho, em primeiro.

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

const semAcento = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function Blog() {
  const { posts } = Route.useLoaderData();
  const [tema, setTema] = useState("Todos");
  const [busca, setBusca] = useState("");
  const cartoes = cartoesDoBlog(posts);
  const temas = ["Todos", ...new Set(cartoes.map((p) => p.tema))];
  const termo = semAcento(busca.trim());
  const combina = (p: (typeof cartoes)[number]) =>
    (tema === "Todos" || p.tema === tema) && (!termo || semAcento(`${p.titulo} ${p.resumo}`).includes(termo));
  const [destaque, ...outros] = cartoes;
  const lista = outros.filter(combina);

  return (
    <SiteLayout pacote>
      <section className="pagina-topo">
        <Penas leve />
        <div className="wrap">
          <span className="eyebrow">Blog</span>
          <h1><Palavras texto="Conteúdo sobre a GSB," destaque="escrito com fonte." /></h1>
          <p className="lead">Manejo, reprodução, saúde e seleção da Sertaneja Balão. Cada artigo indica referências técnicas e separa relato de criador de recomendação técnica.</p>
        </div>
      </section>
      <section className="secao" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="filtros" role="toolbar" aria-label="Filtrar artigos por tema">
            {temas.map((t) => (
              <button key={t} className="chip" type="button" aria-pressed={t === tema} onClick={() => setTema(t)}>{t}</button>
            ))}
            <label className="busca">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <input type="search" placeholder="Buscar artigo" aria-label="Buscar artigo" value={busca} onChange={(e) => setBusca(e.target.value)} />
            </label>
          </div>
          {destaque && combina(destaque) && (
            <Link to="/blog/$slug" params={{ slug: destaque.slug }} className="destaque" id="destaque">
              <div className="foto"><img src={destaque.foto} alt="" /></div>
              <div className="txt">
                <div className="meta"><span className="cat">{destaque.tema}</span><span>{dataCurta(destaque.data)}</span>{destaque.min && <span>{destaque.min} min de leitura</span>}</div>
                <h2>{destaque.titulo}</h2>
                <p className="lead" style={{ fontSize: "16px" }}>{destaque.resumo}</p>
                <span className="btn mata" style={{ justifySelf: "start" }}>Ler artigo</span>
              </div>
            </Link>
          )}
          <div className="posts" id="posts" aria-live="polite">
            {!lista.length && <p className="vazio">Nenhum artigo encontrado com esse filtro.</p>}
            {lista.map((p, i) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="post" data-reveal style={{ "--d": i % 3 } as CSSProperties}>
                <div className="foto"><picture><source media="(max-width: 600px)" srcSet={p.mini} /><img src={p.foto} alt="" loading="lazy" /></picture></div>
                <div className="txt">
                  <div className="meta"><span className="cat">{p.tema}</span><span>{dataCurta(p.data)}</span>{p.min && <span>{p.min} min</span>}</div>
                  <h3>{p.titulo}</h3>
                  <p>{p.resumo}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="secao escura">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>Guia da GSB</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>Oito capítulos, do ovo à seleção.</h2>
            <p className="lead" data-reveal style={{ "--d": 2 } as CSSProperties}>O guia é a página-pilar de cada assunto. Os artigos do blog aprofundam cada ponto.</p>
          </div>
          <div className="guia">
            <Link to="/guia/origem" data-reveal style={{ "--d": 1 } as CSSProperties}><small>CAPÍTULO 1</small><b>Origem</b><span>Baixa Grande e a formação da raça</span></Link>
            <Link to="/guia/caracteristicas" data-reveal style={{ "--d": 2 } as CSSProperties}><small>CAPÍTULO 2</small><b>Características</b><span>Padrão morfológico e dimorfismo</span></Link>
            <Link to="/guia/plumagem" data-reveal style={{ "--d": 3 } as CSSProperties}><small>CAPÍTULO 3</small><b>Plumagem</b><span>Cores e padrões da GSB</span></Link>
            <Link to="/guia/alimentacao" data-reveal style={{ "--d": 4 } as CSSProperties}><small>CAPÍTULO 4</small><b>Alimentação</b><span>Ração e consumo por fase</span></Link>
            <Link to="/guia/reproducao" data-reveal style={{ "--d": 1 } as CSSProperties}><small>CAPÍTULO 5</small><b>Reprodução</b><span>Fertilidade e incubação</span></Link>
            <Link to="/guia/pintinhos" data-reveal style={{ "--d": 2 } as CSSProperties}><small>CAPÍTULO 6</small><b>Pintinhos</b><span>Aquecimento e desenvolvimento</span></Link>
            <Link to="/guia/selecao" data-reveal style={{ "--d": 3 } as CSSProperties}><small>CAPÍTULO 7</small><b>Seleção</b><span>Três rodadas de avaliação</span></Link>
            <Link to="/guia/sanidade" data-reveal style={{ "--d": 4 } as CSSProperties}><small>CAPÍTULO 8</small><b>Sanidade</b><span>Vacinas, quarentena e prevenção</span></Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

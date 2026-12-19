import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/site-layout";
import { useWhatsapp } from "@/components/site/page-kit";
import { Palavras } from "@/components/criatorio/pagina-topo";
import { listPosts } from "@/lib/posts";
import { listPublishedBlogSummaries } from "@/lib/blog";
import { listCategories } from "@/lib/categories";
import { formatBRL } from "@/lib/format";
import { SITE_URL, plainText } from "@/lib/seo";
import { fraseAviso, fraseCompra } from "@/lib/compra";
import { PLANTEL, criatorioJsonLd, telefoneCurto } from "@/lib/criatorio";
import { ARTIGO_PRINCIPAL, cartoesDoBlog, diaEMes } from "@/lib/criatorio-blog";

// Trazido do pacote "Site GSB BH Criatório" com os mesmos textos e classes
// (estilo em styles/criatorio.css).
// Preços, anúncios e artigos continuam vindo do painel.

const TITULO = "Galinha GSB | Sertaneja Balão: Guia da Raça e Plantel do GSB BH Criatório";
const DESCRICAO =
  "Portal Galinha GSB, especializado na Galinha Sertaneja Balão. Notícias, conteúdos sobre criação e manejo, ovos férteis, pintinhos, galinhas e reprodutores GSB.";
const IMAGEM = `${SITE_URL}/criatorio/visao-geral.jpg`;

export const Route = createFileRoute("/")({
  loader: async () => {
    const [posts, blog, categories] = await Promise.allSettled([listPosts(), listPublishedBlogSummaries(), listCategories()]);
    return {
      posts: posts.status === "fulfilled" ? posts.value : [],
      blog: blog.status === "fulfilled" ? blog.value : [],
      categories: categories.status === "fulfilled" ? categories.value : [],
    };
  },
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: "Galinha GSB, a Sertaneja Balão | GSB BH Criatório" },
      { property: "og:description", content: DESCRICAO },
      { property: "og:image", content: IMAGEM },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESCRICAO },
      { name: "twitter:image", content: IMAGEM },
    ],
    links: [{ rel: "preload", href: "/criatorio/galo-gsb.webp", as: "image" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          criatorioJsonLd(SITE_URL),
          { "@context": "https://schema.org", "@type": "WebSite", name: "Galinha GSB", url: SITE_URL, inLanguage: "pt-BR" },
        ]),
      },
    ],
  }),
  component: Home,
});

const esgotado = (p: { status: string; inStock?: boolean }) => p.status === "SOLD" || p.inStock === false;

function Home() {
  const { posts, blog, categories } = Route.useLoaderData();
  const { settings, href } = useWhatsapp();
  const produtos = posts.filter((p) => p.status !== "DRAFT");
  const artigos = cartoesDoBlog(blog.filter((p) => p.published));
  const principal = artigos.find((p) => p.slug.startsWith(ARTIGO_PRINCIPAL)) ?? artigos[0];
  const recentes = artigos.filter((p) => p !== principal).slice(0, 4);

  return (
    <SiteLayout pacote>
      <section className="ini-hero">
        <div className="wrap ini-hero-grade">
          <div className="ini-hero-txt">
            <span className="ini-rotulo">Raça brasileira de grande porte</span>
            <h1><Palavras texto="Galinha GSB, a" destaque="Sertaneja Balão" /></h1>
            <p>Portal Galinha GSB, especializado na Galinha Sertaneja Balão. Encontre notícias, conteúdos sobre criação e manejo, além de ovos férteis, pintinhos, galinhas e reprodutores GSB.</p>
            <div className="ini-acoes">
              <a className="ini-btn" href="#plantel">Ver aves disponíveis</a>
              <Link to="/guia" className="ini-btn contorno">Conhecer a raça</Link>
            </div>
          </div>
          <figure className="ini-hero-foto">
            <img src="/criatorio/galo-gsb.webp" alt="Galo GSB" width={1024} height={1024} fetchPriority="high" />
            <figcaption><b>até 8 kg</b><span>peso de um galo adulto</span></figcaption>
          </figure>
        </div>
      </section>
      <section className="ini-secao" id="plantel" aria-labelledby="plantel-titulo">
        <div className="wrap">
          <div className="ini-cabeca">
            <div>
              <span className="ini-rotulo">Catálogo</span>
              <h2 id="plantel-titulo">Do plantel do GSB BH</h2>
              <p>Consulte a disponibilidade pelo WhatsApp. Sem ninhada no momento? Peça para ser avisado da próxima.</p>
            </div>
            <Link to="/catalogo" className="ia-todos">Ver a loja completa</Link>
          </div>
          <div className="filtros plantel-filtros" role="group" aria-label="Filtrar catálogo">
            <button className="chip" type="button" data-filtro="todas" aria-pressed="true">Todos</button>
            <button className="chip" type="button" data-filtro="ovos" aria-pressed="false">Ovos férteis</button>
            <button className="chip" type="button" data-filtro="galinhas" aria-pressed="false">Galinhas</button>
            <button className="chip" type="button" data-filtro="reprodutores" aria-pressed="false">Reprodutores</button>
            <button className="chip" type="button" data-filtro="pintinhos" aria-pressed="false">Pintinhos</button>
          </div>
          <div className="ini-catalogo">
            {produtos.map((p) => (
              <article key={p.id} data-grupo={PLANTEL[p.slug]?.grupo ?? "outros"}>
                <Link to="/catalogo/$slug" params={{ slug: p.slug }} className="foto">
                  {esgotado(p) && <span>Esgotado</span>}
                  <img src={p.images[0]} alt={PLANTEL[p.slug]?.alt ?? plainText(p.title)} width={960} height={1200} loading="lazy" decoding="async" />
                </Link>
                <div className="txt">
                  <small>{categories.find((c) => c.id === p.category)?.label}</small>
                  <h3><Link to="/catalogo/$slug" params={{ slug: p.slug }}>{plainText(p.title)}</Link></h3>
                  <div className="ic-preco">
                    <b>{p.price ? formatBRL(p.price) : "Sob consulta"}{PLANTEL[p.slug]?.freteIncluso && <span className="lj-frete">Frete incluso</span>}</b>
                  </div>
                  <a className="ic-comprar" href={href(esgotado(p) ? fraseAviso(p) : fraseCompra({ item: p, qtd: 1 }))} target="_blank" rel="noopener noreferrer">
                    <svg aria-hidden="true"><use href="#i-zap" /></svg>{esgotado(p) ? "Avise-me" : "Comprar"}
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="ini-nota">Fotos do plantel do GSB BH, com caráter ilustrativo. Preços e disponibilidade são confirmados no atendimento.</p>
          <div className="ini-selos">
            <div>
              <h3>Procedência conhecida</h3>
              <p>Aves do plantel do GSB BH, com baia, lote e origem registrados.</p>
            </div>
            <div>
              <h3>Suporte ao criador</h3>
              <p>Orientação sobre manejo, nutrição e saúde das aves.</p>
            </div>
            <div>
              <h3>Entrega cuidadosa</h3>
              <p>Embalagem apropriada para ovos e transporte cuidadoso de aves.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="ini-secao" aria-labelledby="inst-titulo">
        <div className="wrap ini-inst">
          <img src="/criatorio/xingu.jpg" alt="Renato César Soares segurando o galo Xingú" width={1200} height={905} loading="lazy" decoding="async" />
          <div>
            <span className="ini-rotulo">Institucional</span>
            <h2 id="inst-titulo">Conheça quem cria</h2>
            <p>O GSB BH Criatório fica em Esmeraldas, Minas Gerais, e seleciona a Sertaneja Balão desde agosto de 2023. À frente está Renato César Soares, associado à ABRASB, com plantel de genética identificada e pódio no 3º Encontro Nacional da GSB.</p>
            <ul>
              <li><b>5,125 kg</b> Xingú na balança</li>
              <li><b>5 origens</b> genéticas identificadas</li>
              <li><b>Pódio</b> Carcará, em 2026</li>
            </ul>
            <div className="ini-acoes">
              <Link to="/sobre" className="ini-btn">Ver o institucional</Link>
              <Link to="/privacidade" className="ini-link" hash="lgpd">LGPD e Privacidade</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="ini-secao" aria-labelledby="blog-titulo">
        <div className="wrap">
          <div className="ini-cabeca">
            <div>
              <span className="ini-rotulo">Blog</span>
              <h2 id="blog-titulo">Artigos sobre a GSB</h2>
              <p>Manejo, reprodução e saúde da Galinha Sertaneja Balão.</p>
            </div>
            <Link to="/blog" className="ia-todos">Todos os artigos</Link>
          </div>
          <div className="ia-grade">
            {principal && (
              <Link to="/blog/$slug" params={{ slug: principal.slug }} className="ia-destaque">
                <div className="ia-capa">
                  <img src="/criatorio/aves-galinheiro.jpg" alt="" width={1200} height={630} loading="lazy" decoding="async" />
                  <span>Comece por aqui</span>
                </div>
                <div className="ia-txt">
                  <small>{principal.tema}{principal.min ? ` · ${principal.min} min de leitura` : ""}</small>
                  <h3>{principal.titulo}</h3>
                  <p>{principal.resumo}</p>
                  <b className="ia-ler">Ler o artigo <i aria-hidden="true">→</i></b>
                </div>
              </Link>
            )}
            <ul className="ia-lista">
              {recentes.map((p) => (
                <li key={p.slug}>
                  <Link to="/blog/$slug" params={{ slug: p.slug }}>
                    <span className="ia-mini"><img src={p.mini} alt="" width={400} height={400} loading="lazy" decoding="async" /></span>
                    <span className="ia-item">
                      <small>{p.tema} · {diaEMes(p.data)}</small>
                      <strong>{p.titulo}</strong>
                      {p.min && <em>{p.min} min de leitura</em>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <nav className="ia-temas" aria-label="Capítulos do Guia da GSB">
            <span>Leia por assunto</span>
            <Link to="/guia/alimentacao">Alimentação</Link>
            <Link to="/guia/reproducao">Reprodução</Link>
            <Link to="/guia/pintinhos">Pintinhos</Link>
            <Link to="/guia/sanidade">Saúde e vacinas</Link>
            <Link to="/guia/selecao">Seleção</Link>
          </nav>
        </div>
      </section>
      <section className="ini-secao" aria-labelledby="ciclo-titulo">
        <div className="wrap">
          <span className="ini-rotulo">Guia da GSB</span>
          <h2 id="ciclo-titulo">Do ovo à galinha adulta</h2>
          <p className="ini-sub">O que muda em cada fase da criação. Cada etapa abre o capítulo do Guia da GSB sobre o assunto.</p>
          <ol className="ini-etapas">
            <li><Link to="/guia/reproducao">
  <h3>Incubação</h3>
  <small>37,5 a 37,8 °C na chocadeira</small>
  <p>Ovos guardados de 3 a 7 dias antes de incubar, ovoscopia e cuidados até o nascimento.</p>
</Link></li>
            <li><Link to="/guia/pintinhos">
  <h3>Pintinhos</h3>
  <small>32 a 35 °C na 1ª semana</small>
  <p>A temperatura cai semana a semana. O comportamento dos pintinhos é o melhor termômetro.</p>
</Link></li>
            <li><Link to="/guia/alimentacao">
  <h3>Recria e manejo</h3>
  <small>Até 100 a 120 g de ração por dia</small>
  <p>Poleiros baixos, ninhos largos e espaço à altura de uma ave que passa dos 6 kg.</p>
</Link></li>
            <li><Link to="/guia/selecao">
  <h3>Seleção</h3>
  <small>Três rodadas de avaliação</small>
  <p>Entre 6 e 8 semanas, entre 12 e 16 semanas e na maturidade, antes de escolher os reprodutores.</p>
</Link></li>
            <li><Link to="/guia/sanidade">
  <h3>Sanidade</h3>
  <small>Quarentena mínima de 14 dias</small>
  <p>Observação diária, vacinação com orientação veterinária e cuidado com aves que chegam.</p>
</Link></li>
          </ol>
        </div>
      </section>
      <section className="ini-secao ini-fim">
        <div className="wrap">
          <div className="ini-chamada">
            <div>
              <h2>Quer reservar a próxima ninhada?</h2>
              <p>Fale direto com o criatório para reservar ovos e pintinhos ou tirar dúvidas de manejo.</p>
              <a className="ini-tel" href={`tel:+${settings.whatsapp.replace(/\D/g, "")}`}>{telefoneCurto(settings.whatsapp)}</a>
            </div>
            <a className="ini-btn" href={href("Olá! Vim pelo site e quero saber da próxima ninhada de GSB.")} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/site-layout";
import { AdSlot } from "@/components/site/ad-slot";
import { CicloCriacao } from "@/components/site/ciclo-criacao";
import { CONTAINER, CtaBand, EYEBROW, FilterChips, ProductCard, SectionHeader, btn, textLink } from "@/components/site/page-kit";
import { useHydrated } from "@/hooks/use-hydrated";
import { listPosts } from "@/lib/posts";
import { listPublishedBlogSummaries } from "@/lib/blog";
import { listCategories } from "@/lib/categories";
import { getRatingSummary } from "@/lib/ratings";
import { SITE_URL, DEFAULT_OG_IMAGE, plainText } from "@/lib/seo";
import { AUTHOR } from "@/lib/author";
import { GUIA_CHAPTERS, TEMA_CURTO, chapterForPost } from "@/lib/guia-map";
import { sobreContent } from "@/content/sobre";

// Home — visual novo (dez/2026), a partir do pacote "Site GSB BH Criatório"
// trazido pelo usuário: topo verde com o galo, catálogo com filtros, selos,
// bloco "Conheça quem cria", blog, "Do ovo à galinha adulta" e chamada final.
// O pacote era estático e falava de outro criatório; aqui ficam só o layout e
// o estilo. Todo o conteúdo continua vindo do banco e das páginas do próprio
// site (produtos, posts, responsável da página Institucional, WhatsApp das
// configurações). "Reservar"/"Avise-me" abrem o WhatsApp com a mensagem pronta.

type HomeData = {
  posts: Awaited<ReturnType<typeof listPosts>>;
  blog: Awaited<ReturnType<typeof listPublishedBlogSummaries>>;
  categories: Awaited<ReturnType<typeof listCategories>>;
  ratingsMap: Record<string, { average: number; count: number }>;
};

export const Route = createFileRoute("/")({
  loader: async (): Promise<HomeData> => {
    const [postsRes, blogRes, categoriesRes] = await Promise.allSettled([
      listPosts(),
      listPublishedBlogSummaries(),
      listCategories(),
    ]);
    const posts = postsRes.status === "fulfilled" ? postsRes.value : [];
    const ratingsRes = await Promise.allSettled(posts.map((p) => getRatingSummary({ data: { postId: p.id } })));
    const ratingsMap: HomeData["ratingsMap"] = {};
    posts.forEach((p, i) => {
      const r = ratingsRes[i];
      ratingsMap[p.id] = r.status === "fulfilled" ? r.value : { average: 0, count: 0 };
    });
    return {
      posts,
      blog: blogRes.status === "fulfilled" ? blogRes.value : [],
      categories: categoriesRes.status === "fulfilled" ? categoriesRes.value : [],
      ratingsMap,
    };
  },
  head: ({ loaderData }) => {
    const galo = loaderData?.posts.find((p) => p.slug.includes("galo"))?.images[0];
    return {
      links: galo ? [{ rel: "preload", href: galo, as: "image" }] : [],
      // JSON-LD da marca e do site: ajuda o Google a mostrar nome/logo corretos.
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify([
            { "@context": "https://schema.org", "@type": "Organization", name: "Galinha GSB", url: SITE_URL, logo: DEFAULT_OG_IMAGE },
            { "@context": "https://schema.org", "@type": "WebSite", name: "Galinha GSB", url: SITE_URL, inLanguage: "pt-BR" },
          ]),
        },
      ],
    };
  },
  component: Home,
});

/* ------------------------------------------------------------------ */
/* Conteúdo fixo                                                       */
/* ------------------------------------------------------------------ */

const SELOS = [
  { title: "Procedência conhecida", text: "Aves do plantel próprio, com seleção acompanhada ano a ano." },
  { title: "Suporte ao criador", text: "Orientação sobre manejo, nutrição e saúde das aves." },
  { title: "Entrega cuidadosa", text: "Embalagem apropriada para ovos e transporte cuidadoso de aves." },
];

/** Atalhos de tema do blog → capítulo do Guia correspondente. */
const TEMAS = [
  { label: "Alimentação", to: "/guia/alimentacao" },
  { label: "Reprodução", to: "/guia/reproducao" },
  { label: "Pintinhos", to: "/guia/pintinhos" },
  { label: "Saúde e vacinas", to: "/guia/sanidade" },
  { label: "Seleção", to: "/guia/selecao" },
];

const responsavel = sobreContent.responsible;
const SECAO = `${CONTAINER} pt-14 md:pt-20`;

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

function Home() {
  const { posts, blog, categories } = Route.useLoaderData();
  const hydrated = useHydrated();
  const [cat, setCat] = useState<string>("ALL");

  const produtos = posts.filter((p) => p.status === "PUBLISHED");
  const visiveis = cat === "ALL" ? produtos : produtos.filter((p) => p.category === cat);
  const galo = produtos.find((p) => p.slug.includes("galo")) ?? produtos[0];
  const publicados = blog.filter((p) => p.published);
  const [destaque, ...outros] = publicados.slice(0, 5);
  const catLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? "";
  const dataCurta = (iso: string) =>
    hydrated ? new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "short" }).replace(".", "") : "";
  const temaDoPost = (slug: string) => TEMA_CURTO[chapterForPost(slug)?.num ?? 0] ?? "Blog";

  return (
    <SiteLayout>
      {/* ── Topo ─────────────────────────────────────────────── */}
      <section className="overflow-hidden text-[oklch(0.97_0.012_119)] [background:radial-gradient(30%_62%_at_70%_48%,oklch(0.46_0.07_148),transparent_100%),oklch(0.28_0.05_157)]">
        <div className={`${CONTAINER} grid items-center gap-[clamp(30px,5vw,70px)] py-[clamp(40px,6vw,72px)] md:grid-cols-[1.05fr_0.95fr]`}>
          <div>
            <p className={`${EYEBROW} text-accent`}>Raça brasileira de grande porte</p>
            <h1 className="mt-3.5 font-display text-[clamp(2.625rem,5.6vw,4.125rem)] font-semibold leading-[1.04] tracking-[-0.02em]">
              Galinha GSB, a <span className="text-accent">Sertaneja Balão</span>
            </h1>
            <p className="mt-[18px] max-w-[54ch] text-[17px] leading-relaxed opacity-85">
              Portal Galinha GSB, especializado na Galinha Sertaneja Balão. Encontre notícias, conteúdos sobre criação e
              manejo, além de ovos férteis, pintinhos, galinhas e reprodutores GSB.
            </p>
            <div className="mt-[26px] flex flex-wrap items-center gap-3">
              <a href="#plantel" className={`${btn.accent} focus-visible:ring-offset-brand-green`}>
                Ver aves disponíveis
              </a>
              <Link to="/guia" className={btn.outlineOnDark}>
                Conhecer a raça
              </Link>
            </div>
          </div>

          {galo && (
            <figure className="relative m-0 aspect-square w-[min(320px,82vw)] justify-self-center md:w-[min(560px,100%)]">
              <img
                src={galo.images[0]}
                alt={`${plainText(galo.title)}, ave do plantel`}
                width={1024}
                height={1024}
                fetchPriority="high"
                className="h-full w-full object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)]"
              />
              <figcaption className="absolute bottom-[2%] left-[-10px] -rotate-6 rounded-2xl bg-accent px-3.5 py-[7px] text-accent-foreground shadow-[var(--shadow-card)] sm:bottom-auto sm:left-[2%] sm:top-[58%] sm:rounded-[22px] sm:px-5 sm:py-2.5">
                <b className="block font-display text-lg leading-[1.1] sm:text-2xl">até 8 kg</b>
                <span className="text-[11px] font-medium sm:text-[12.5px]">peso de um galo adulto</span>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* ── Catálogo ─────────────────────────────────────────── */}
      {produtos.length > 0 && (
        <section id="plantel" aria-labelledby="plantel-titulo" className={`${SECAO} scroll-mt-24`}>
          <SectionHeader
            id="plantel-titulo"
            eyebrow="Catálogo"
            title="Do nosso plantel"
            intro="Consulte a disponibilidade pelo WhatsApp. Sem ninhada no momento? Peça para ser avisado da próxima."
            action={
              <Link to="/catalogo" className={textLink}>
                Ver catálogo completo
              </Link>
            }
          />

          {categories.length > 1 && (
            <div className="mt-5">
              <FilterChips
                label="Filtrar catálogo"
                value={cat}
                onChange={setCat}
                options={[{ id: "ALL", label: "Todos" }, ...categories.map((c) => ({ id: c.id, label: c.label }))]}
              />
            </div>
          )}

          <ul className="mt-4 grid grid-cols-2 gap-3 md:gap-[18px] lg:grid-cols-4">
            {visiveis.map((p) => (
              <li key={p.id}>
                <ProductCard p={p} category={catLabel(p.category)} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12.5px] text-muted-foreground">
            Preços e disponibilidade são confirmados no atendimento pelo WhatsApp.
          </p>

          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {SELOS.map((s) => (
              <li key={s.title} className="rounded-[18px] bg-muted px-5 py-[18px]">
                <h3 className="font-display text-[17px] font-medium">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Anúncio (só aparece com slot ativo no AdSense) */}
      <section className={`${CONTAINER} mt-10 empty:hidden`}>
        <AdSlot slot="homeBanner" label="Espaço publicitário — formato banner" placeholder={null} />
      </section>

      {/* ── Institucional: quem cria ─────────────────────────── */}
      <section aria-labelledby="inst-titulo" className={SECAO}>
        <div className="grid items-center gap-[clamp(26px,5vw,60px)] rounded-[26px] border border-border bg-card p-[clamp(20px,3vw,30px)] md:grid-cols-2">
          {responsavel.photo.src && (
            <img
              src={responsavel.photo.src}
              alt={responsavel.photo.alt}
              width={responsavel.photo.width}
              height={responsavel.photo.height}
              loading="lazy"
              decoding="async"
              className="h-full max-h-[420px] w-full rounded-[18px] object-cover object-[center_25%]"
            />
          )}
          <div>
            <p className={`${EYEBROW} text-primary`}>Institucional</p>
            <h2 id="inst-titulo" className="mt-1.5 font-display text-[clamp(1.875rem,3.6vw,2.375rem)] font-medium leading-[1.08]">
              Conheça quem cria
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted-foreground">{responsavel.bio[0]}</p>
            <ul className="mt-[18px] grid grid-cols-3 gap-3 text-[13px] text-muted-foreground">
              <li>
                <b className="block font-display text-[22px] font-semibold text-brand-green dark:text-accent-warm">+10 anos</b>
                com a raça
              </li>
              <li>
                <b className="block font-display text-[22px] font-semibold text-brand-green dark:text-accent-warm">{GUIA_CHAPTERS.length} capítulos</b>
                no Guia da GSB
              </li>
              {publicados.length > 0 && (
                <li>
                  <b className="block font-display text-[22px] font-semibold text-brand-green dark:text-accent-warm">{publicados.length} artigos</b>
                  no blog
                </li>
              )}
            </ul>
            <div className="mt-[26px] flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link to="/sobre" className={btn.accent}>
                Ver o institucional
              </Link>
              <Link to={AUTHOR.path as "/"} className={textLink}>
                Artigos de {AUTHOR.name}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Blog ─────────────────────────────────────────────── */}
      {destaque && (
        <section aria-labelledby="blog-titulo" className={SECAO}>
          <SectionHeader
            id="blog-titulo"
            eyebrow="Blog"
            title="Artigos sobre a GSB"
            intro={`Manejo, reprodução e saúde da Galinha Sertaneja Balão, escritos por ${AUTHOR.name}.`}
            action={
              <Link to="/blog" className={textLink}>
                Todos os artigos
              </Link>
            }
          />

          <div className="mt-6 grid gap-5 md:grid-cols-[1.2fr_1fr]">
            <Link
              to="/blog/$slug"
              params={{ slug: destaque.slug }}
              className="group grid grid-rows-[auto_1fr] overflow-hidden rounded-[20px] border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="aspect-[2/1] overflow-hidden bg-muted">
                {destaque.coverImage && (
                  <img src={destaque.coverImage} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                )}
              </div>
              <div className="px-[22px] pb-[22px] pt-[18px]">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-primary">
                  {temaDoPost(destaque.slug)}
                  {hydrated && <span className="font-semibold text-muted-foreground"> · {dataCurta(destaque.createdAt)}</span>}
                </p>
                <h3 className="mt-1.5 font-display text-[clamp(1.375rem,2.4vw,1.75rem)] font-medium leading-[1.2] group-hover:text-primary">
                  {plainText(destaque.title)}
                </h3>
                {destaque.excerpt && <p className="mt-2 line-clamp-2 text-[14.5px] text-muted-foreground">{plainText(destaque.excerpt)}</p>}
              </div>
            </Link>

            <div>
              <ul className="border-t border-border">
                {outros.map((p) => (
                  <li key={p.id} className="border-b border-border">
                    <Link
                      to="/blog/$slug"
                      params={{ slug: p.slug }}
                      className="grid gap-[3px] px-1 py-[13px] font-display text-[16.5px] leading-[1.3] transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <small className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-primary">
                        {temaDoPost(p.slug)}
                        {hydrated && <span className="text-muted-foreground"> · {dataCurta(p.createdAt)}</span>}
                      </small>
                      {plainText(p.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav aria-label="Capítulos do Guia da GSB" className="mt-[18px] flex flex-wrap gap-2">
            {TEMAS.map((t) => (
              <Link
                key={t.to}
                to={t.to as "/"}
                className="rounded-full bg-muted px-3.5 py-[7px] text-[13.5px] font-semibold transition hover:bg-primary/10 hover:text-primary"
              >
                {t.label}
              </Link>
            ))}
          </nav>
        </section>
      )}

      {/* ── Do ovo à galinha adulta (fases ligadas ao Guia) ──── */}
      <CicloCriacao className={SECAO} />

      {/* ── Chamada final ───────────────────────────────────── */}
      <CtaBand
        text="Fale direto com o criador para reservar ovos e pintinhos ou tirar dúvidas de manejo."
        message="Olá! Vim pelo site e quero saber da próxima ninhada de GSB."
      />

      <section className={`${CONTAINER} pb-12 empty:hidden`}>
        <AdSlot slot="homeRectangle" label="Espaço publicitário" placeholder={null} />
      </section>
    </SiteLayout>
  );
}

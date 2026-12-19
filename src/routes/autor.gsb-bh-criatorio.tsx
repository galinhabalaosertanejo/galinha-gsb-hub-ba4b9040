import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/site-layout";
import { listPublishedBlogSummaries } from "@/lib/blog";
import { SITE_URL, plainText } from "@/lib/seo";
import { CRIATORIO, criatorioJsonLd } from "@/lib/criatorio";
import { AUTHOR } from "@/lib/author";
import { CtaBand } from "@/components/site/page-kit";

// Página de quem assina o conteúdo: mostra ao Google (e ao revisor do AdSense)
// o criatório responsável e a lista dos artigos. Os fatos vêm do pacote "Site GSB
// BH Criatório" — não acrescentar nada que não seja verdade.

export const Route = createFileRoute("/autor/gsb-bh-criatorio")({
  loader: async () => {
    const posts = await listPublishedBlogSummaries().catch(() => []);
    return { posts };
  },
  head: () => {
    const url = `${SITE_URL}${AUTHOR.path}`;
    const title = "GSB BH Criatório — quem assina o conteúdo | Galinha GSB";
    const desc =
      "O GSB BH Criatório, de Renato César Soares, cria a Galinha Sertaneja Balão em Esmeraldas, MG, e publica o blog e o Guia da GSB.";
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url,
      inLanguage: "pt-BR",
      mainEntity: { "@id": `${SITE_URL}/#criatorio` },
    };
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "profile" },
        { property: "og:image", content: `${SITE_URL}/criatorio/xingu.jpg` },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify([jsonLd, criatorioJsonLd(SITE_URL)]) }],
    };
  },
  component: AuthorPage,
});

const GUIA_TEMAS = [
  { to: "/guia/origem", label: "Origem e formação histórica" },
  { to: "/guia/caracteristicas", label: "Características e padrão da raça" },
  { to: "/guia/plumagem", label: "Plumagens e cores" },
  { to: "/guia/selecao", label: "Seleção de reprodutores" },
  { to: "/guia/reproducao", label: "Reprodução e incubação" },
  { to: "/guia/pintinhos", label: "Pintinhos e desenvolvimento" },
  { to: "/guia/alimentacao", label: "Manejo e alimentação" },
  { to: "/guia/sanidade", label: "Sanidade e observação diária" },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR");
}

function AuthorPage() {
  const { posts } = Route.useLoaderData();
  return (
    <SiteLayout>
      <section className="bg-primary-deep text-primary-foreground">
        <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-12 md:flex-row md:items-center md:px-8 md:py-16">
          <img
            src="/criatorio/xingu.jpg"
            alt={`${CRIATORIO.responsavel} segurando o galo Xingú`}
            width={1200}
            height={905}
            className="h-28 w-28 shrink-0 rounded-full object-cover ring-4 ring-primary-glow/30 md:h-32 md:w-32"
          />
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-warm">Quem assina o conteúdo</span>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.06] tracking-tight md:text-5xl">{AUTHOR.name}</h1>
            <p className="mt-2 max-w-2xl text-sm opacity-85 md:text-base">{AUTHOR.role} · responsável pelo blog e pelo Guia da GSB</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-5 px-4 py-10 text-base leading-relaxed text-muted-foreground md:px-8 md:py-14 md:text-lg">
        <h2 className="font-display text-2xl text-foreground">Sobre o criatório</h2>
        <p>
          O <strong className="text-foreground">{CRIATORIO.nome}</strong> fica em Esmeraldas, Minas Gerais, e seleciona a
          Galinha Sertaneja Balão desde {CRIATORIO.desde}. À frente está {CRIATORIO.responsavel}, médico e criador associado à
          ABRASB, que cuida da genética e da seleção do plantel.
        </p>
        <p>
          Baias e aves são identificadas e pesadas na balança, e as origens genéticas são registradas. Em 2026, o galo Carcará,
          produzido no criatório, subiu ao pódio na pista do 3º Encontro Nacional da GSB.
        </p>

        <h2 className="pt-4 font-display text-2xl text-foreground">Como os conteúdos são publicados</h2>
        <p>
          O criatório responde pelos artigos do blog e pelo Guia da GSB, que juntam observação de criação e a literatura
          técnica disponível. Quando uma informação é relato de criador, e não resultado de pesquisa, isso é indicado no texto.
        </p>
        <p className="rounded-2xl bg-muted p-4 text-sm md:text-base">
          O conteúdo é informativo e não substitui a orientação de um médico-veterinário ou zootecnista, principalmente em
          casos de doença, vacinação e uso de medicamentos.
        </p>

        <h2 className="pt-4 font-display text-2xl text-foreground">Temas do Guia da GSB</h2>
        <ul className="grid gap-2 text-base sm:grid-cols-2">
          {GUIA_TEMAS.map((t) => (
            <li key={t.to}>
              <Link to={t.to as any} className="text-primary hover:underline">{t.label}</Link>
            </li>
          ))}
        </ul>

        <p className="pt-2 text-base">
          Quer falar com o criatório? Veja a página de <Link to="/contato" className="text-primary hover:underline">contato</Link> ou
          conheça a <Link to="/sobre" className="text-primary hover:underline">história do criatório</Link>.
        </p>
      </section>

      {posts.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 pb-14 md:px-8">
          <h2 className="font-display text-2xl">Artigos publicados ({posts.length})</h2>
          <ul className="mt-4 divide-y divide-border rounded-2xl border border-border">
            {posts.map((p) => (
              <li key={p.id}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="flex items-baseline justify-between gap-4 px-4 py-3 transition hover:bg-muted/50"
                >
                  <span className="font-medium text-foreground">{plainText(p.title)}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{formatDate(p.createdAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <CtaBand title="Quer falar com o criatório?" text="Dúvidas sobre a raça, sobre um artigo ou sobre o plantel: fale direto com o GSB BH." message="Olá! Vim pelo site e quero falar com o GSB BH Criatório." />
    </SiteLayout>
  );
}

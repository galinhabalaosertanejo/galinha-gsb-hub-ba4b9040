import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/site-layout";
import { Institucional } from "@/components/criatorio/institucional";
import { criatorioJsonLd } from "@/lib/criatorio";
import { SITE_URL } from "@/lib/seo";

const TITULO = "Institucional | GSB BH Criatório";
const DESCRICAO =
  "Conheça o GSB BH Criatório, em Esmeraldas, MG: plantel com nome, peso e linhagem, associado à ABRASB, com ave no pódio do 3º Encontro Nacional da GSB.";
const IMAGEM = `${SITE_URL}/compartilhar/galinha-gsb-logo.jpg`;

// canonical e og:url vêm do __root.tsx (iguais para todas as páginas).
export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMAGEM },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo Galinha GSB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESCRICAO },
      { name: "twitter:image", content: IMAGEM },
    ],
    links: [{ rel: "preload", href: "/criatorio/visao-geral.jpg", as: "image" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(criatorioJsonLd(SITE_URL)) }],
  }),
  component: () => (
    <SiteLayout pacote>
      <Institucional />
    </SiteLayout>
  ),
});

import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteLayout } from "@/components/site/site-layout";
import { useEfeitos } from "@/components/criatorio/efeitos";
import { PaginaTopo } from "@/components/criatorio/pagina-topo";
import type { LegalDoc } from "@/lib/legal-content";

// Páginas legais no visual do GSB BH: topo com penas, índice fixo à esquerda e
// o texto à direita. A LGPD (/privacidade) usa a mesma moldura com conteúdo
// próprio; as demais usam os textos de src/lib/legal-content.ts.

const PAGINAS = [
  { to: "/privacidade", label: "Privacidade e LGPD" },
  { to: "/termos", label: "Termos de uso" },
  { to: "/cookies", label: "Cookies" },
  { to: "/politica-editorial", label: "Política editorial" },
  { to: "/publicidade", label: "Anúncios" },
  { to: "/afiliados", label: "Links afiliados" },
];

export function LegalMoldura({
  atual,
  titulo,
  destaque,
  intro,
  indice,
  children,
}: {
  atual: string;
  titulo: string;
  destaque?: string;
  intro: ReactNode;
  indice: { id: string; label: string }[];
  children: ReactNode;
}) {
  const ref = useEfeitos<HTMLDivElement>();
  return (
    <SiteLayout>
      <div className="gsbbh" ref={ref}>
        <PaginaTopo rotulo="Leis, privacidade e responsabilidade" titulo={titulo} destaque={destaque}>
          {intro}
        </PaginaTopo>
        <section className="secao" style={{ paddingTop: 60 }}>
          <div className="wrap">
            <nav className="filtros" style={{ marginTop: -88 }} aria-label="Páginas legais">
              {PAGINAS.map((p) => (
                <Link key={p.to} to={p.to as "/"} className="chip" aria-current={p.to === atual ? "page" : undefined}>
                  {p.label}
                </Link>
              ))}
            </nav>
            <div className="legal">
              <nav className="indice" aria-label="Índice da página">
                {indice.map((i) => (
                  <a key={i.id} href={`#${i.id}`}>{i.label}</a>
                ))}
              </nav>
              <div className="doc">{children}</div>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}

const semNumero = (s: string) => s.replace(/^\d+\.\s*/, "");

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <LegalMoldura
      atual={doc.slug}
      titulo={doc.title}
      intro={doc.description}
      indice={doc.sections.map((s, i) => ({ id: `item-${i + 1}`, label: semNumero(s.heading) }))}
    >
      <p>{doc.intro}</p>
      {doc.sections.map((s, i) => (
        <section key={s.heading} id={`item-${i + 1}`}>
          <h2>{semNumero(s.heading)}</h2>
          <p>{s.body}</p>
        </section>
      ))}
    </LegalMoldura>
  );
}

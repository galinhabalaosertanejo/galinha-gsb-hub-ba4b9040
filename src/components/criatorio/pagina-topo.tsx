import type { ReactNode } from "react";
import { Penas } from "./penas";

/** Título que entra palavra por palavra; `destaque` é o trecho em dourado. */
export function Palavras({ texto, destaque }: { texto: string; destaque?: string }) {
  const palavras = [
    ...texto.split(" ").map((t) => ({ t, Tag: "span" as const })),
    ...(destaque?.split(" ") ?? []).map((t) => ({ t, Tag: "em" as const })),
  ];
  return palavras.map(({ t, Tag }, i) => (
    <span key={i} style={{ display: "contents" }}>
      {i > 0 && " "}
      <Tag className="palavra in" style={{ animationDelay: `calc(${(0.25 + i * 0.16).toFixed(2)}s * var(--slow))` }}>{t}</Tag>
    </span>
  ));
}

/** Topo verde com penas caindo. */
export function PaginaTopo({ rotulo, titulo, children }: { rotulo: string; titulo: string; children?: ReactNode }) {
  return (
    <section className="pagina-topo">
      <Penas leve />
      <div className="wrap">
        <span className="eyebrow">{rotulo}</span>
        <h1><Palavras texto={titulo} /></h1>
        {children && <div className="lead">{children}</div>}
      </div>
    </section>
  );
}

import type { CSSProperties, ReactNode } from "react";
import { Penas } from "./penas";

// Peças comuns das páginas com o visual do GSB BH (sempre dentro de .gsbbh).

/** Título que entra palavra por palavra. É só CSS: sem JavaScript também aparece. */
export function Palavras({ texto, inicio = 0 }: { texto: string; inicio?: number }) {
  return (
    <>
      {texto.split(" ").map((p, i) => (
        <span key={i}>
          <span className="palavra in" style={{ animationDelay: `${0.25 + (inicio + i) * 0.11}s` }}>
            {p}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

/** Topo verde com penas caindo; `destaque` é o trecho em itálico do título. */
export function PaginaTopo({
  rotulo,
  titulo,
  destaque,
  children,
}: {
  rotulo: string;
  titulo: string;
  destaque?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pagina-topo">
      <Penas leve />
      <div className="wrap">
        <span className="eyebrow">{rotulo}</span>
        <h1>
          <Palavras texto={titulo} />
          {destaque && (
            <em>
              <Palavras texto={destaque} inicio={titulo.split(" ").length} />
            </em>
          )}
        </h1>
        {children && <div className="lead">{children}</div>}
      </div>
    </section>
  );
}

/** Atraso do efeito de aparecer ao rolar (usado com data-reveal). */
export const atraso = (d: number) => ({ "--d": d }) as CSSProperties;

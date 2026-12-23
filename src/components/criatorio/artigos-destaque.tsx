import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ARTIGO_PRINCIPAL, cartoesDoBlog, diaEMes } from "@/lib/criatorio-blog";

// Artigos da página inicial: o cartão grande troca sozinho a cada 3 s, do
// artigo mais recente para o mais antigo, e volta ao começo. Para quando o
// mouse ou o foco estão nos artigos, quando a aba fica escondida ou no botão
// de pausa. A lista ao lado fica parada e marca o artigo em destaque.

type Cartao = ReturnType<typeof cartoesDoBlog>[number];

const INTERVALO = 3000;
const CAPA_PRINCIPAL = "/criatorio/aves-galinheiro.jpg";
const ehPrincipal = (p: Cartao) => p.slug.startsWith(ARTIGO_PRINCIPAL);

export function ArtigosEmDestaque({ principal, recentes }: { principal: Cartao; recentes: Cartao[] }) {
  // Do mais recente para o mais antigo; empate fica na ordem da lista.
  const roda = [...recentes, principal]
    .map((p, ordem) => ({ p, ordem }))
    .sort((a, b) => b.p.data.localeCompare(a.p.data) || a.ordem - b.ordem)
    .map((x) => x.p);

  const [atual, setAtual] = useState(0);
  const [vistos, setVistos] = useState(() => new Set([0, 1]));
  const [emCima, setEmCima] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [escondida, setEscondida] = useState(false);
  const parado = emCima || pausado || escondida || roda.length < 2;

  useEffect(() => {
    const ver = () => setEscondida(document.hidden);
    document.addEventListener("visibilitychange", ver);
    return () => document.removeEventListener("visibilitychange", ver);
  }, []);

  useEffect(() => {
    if (parado) return;
    const t = window.setTimeout(() => setAtual((i) => (i + 1) % roda.length), INTERVALO);
    return () => window.clearTimeout(t);
  }, [atual, parado, roda.length]);

  // Carrega só a foto atual e a próxima.
  useEffect(() => {
    setVistos((v) => (v.has(atual) && v.has((atual + 1) % roda.length) ? v : new Set([...v, atual, (atual + 1) % roda.length])));
  }, [atual, roda.length]);

  const ativo = roda[atual] ?? principal;

  return (
    <div
      className="ia-grade"
      // Só mouse: no toque, mudar a tela no "passar por cima" faz o iPhone
      // engolir o primeiro toque, e era preciso tocar duas vezes no artigo.
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setEmCima(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setEmCima(false); }}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setEmCima(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setEmCima(false); }}
    >
      <div className="ia-roda">
        <Link to="/blog/$slug" params={{ slug: ativo.slug }} className="ia-destaque">
          <div className="ia-capa">
            {roda.map((p, i) => (
              <img
                key={p.slug}
                src={vistos.has(i) ? (ehPrincipal(p) ? CAPA_PRINCIPAL : p.foto) : undefined}
                alt=""
                width={1200}
                height={630}
                loading="lazy"
                decoding="async"
                className={i === atual ? "ia-vez" : undefined}
                data-foto={ehPrincipal(p) ? "principal" : undefined}
              />
            ))}
            <span>{ehPrincipal(ativo) ? "Comece por aqui" : atual === 0 ? "Mais recente" : diaEMes(ativo.data)}</span>
          </div>
          <div className="ia-txt">
            {roda.map((p, i) => (
              <div key={p.slug} className={i === atual ? "ia-vez" : undefined} aria-hidden={i === atual ? undefined : true}>
                <small>{p.tema}{p.min ? ` · ${p.min} min de leitura` : ""}</small>
                <h3>{p.titulo}</h3>
                <p>{p.resumo}</p>
              </div>
            ))}
            <b className="ia-ler">Ler o artigo <i aria-hidden="true">→</i></b>
          </div>
        </Link>
        {roda.length > 1 && (
          <div className="ia-controles">
            {roda.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                className={i === atual ? "ia-ponto ia-vez" : "ia-ponto"}
                aria-label={`Mostrar: ${p.titulo}`}
                aria-current={i === atual ? "true" : undefined}
                onClick={() => setAtual(i)}
              >
                {i === atual && <i key={`${atual}-${parado}`} className={parado ? "ia-parada" : undefined} />}
              </button>
            ))}
            <button
              type="button"
              className="ia-pausa"
              aria-pressed={pausado}
              aria-label={pausado ? "Continuar a troca dos artigos" : "Pausar a troca dos artigos"}
              onClick={() => setPausado((v) => !v)}
            >
              {pausado ? (
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" /></svg>
              ) : (
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" /></svg>
              )}
            </button>
          </div>
        )}
      </div>
      <ul className="ia-lista">
        {recentes.map((p) => (
          <li key={p.slug}>
            <Link to="/blog/$slug" params={{ slug: p.slug }} className={p.slug === ativo.slug ? "ia-vez" : undefined}>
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
  );
}

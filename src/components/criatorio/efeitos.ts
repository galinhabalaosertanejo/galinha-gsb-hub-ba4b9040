import { useEffect, useRef } from "react";
import { ritmo } from "@/lib/lento";
import { animar, fmt, graficos } from "./graficos";

// Movimentos da página Institucional. Tudo é ligado dentro do elemento raiz e
// desligado ao sair da página.

function ligarCiclo(ciclo: HTMLElement): () => void {
  const fases = [...ciclo.querySelectorAll<HTMLElement>(".fases li")];
  const cenas = [...ciclo.querySelectorAll<HTMLElement>(".cena")];
  const barra = ciclo.querySelector<HTMLElement>(".barra-ciclo i");
  const hudN = ciclo.querySelector("#hud-n");
  const hudV = ciclo.querySelector("#hud-val");
  const hudR = ciclo.querySelector("#hud-rot");
  const anel = ciclo.querySelector<SVGElement>("#anel");
  const N = cenas.length;
  const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const suave = (t: number) => t * t * (3 - 2 * t);
  const hud: ((l: number) => [string, string])[] = [
    (l) => [fmt(37.5 + 0.3 * suave(l), 1) + " °C", "chocadeira · dia " + Math.max(1, Math.round(18 * l))],
    (l) => ["dia " + Math.round(19 + 2 * l), "de 21 dias de incubação"],
    (l) => [fmt(35 - 3 * l) + " °C", "aquecimento na 1ª semana"],
    (l) => [Math.round(15 + 105 * suave(l)) + " g", "de ração por dia"],
    (l) => [l > 0.5 ? "6–8 kg" : "4–6 kg", l > 0.5 ? "macho adulto" : "fêmea adulta"],
  ];
  let alvo = 0;
  let atual = 0;
  let ultimo = -1;
  const medir = () => {
    const r = ciclo.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    alvo = total > 0 ? lim(-r.top / total, 0, 1) : r.top < window.innerHeight * 0.5 ? 1 : 0;
  };
  const desenhar = (p: number) => {
    const pos = p * N;
    const idx = Math.min(N - 1, Math.floor(pos));
    cenas.forEach((c, i) => {
      const d = pos - (i + 0.5);
      const op = (i === 0 && pos < 0.5) || (i === N - 1 && pos > N - 0.5) ? 1 : lim(1 - (Math.abs(d) - 0.38) / 0.24, 0, 1);
      const k = lim(pos - i + 0.3, 0, 1.6) / 1.6;
      c.style.opacity = String(op);
      c.style.transform = `scale(${1.18 - 0.16 * k}) translate3d(${(0.5 - k) * 3}%, ${(0.5 - k) * 2}%, 0)`;
      c.style.filter = `blur(${(1 - op) * 6}px) saturate(${0.85 + 0.15 * op})`;
    });
    if (idx !== ultimo) {
      fases.forEach((f, i) => f.classList.toggle("on", i === idx));
      if (hudN) hudN.textContent = String(idx + 1).padStart(2, "0");
      ultimo = idx;
    }
    const [v, r] = hud[idx](lim(pos - idx, 0, 1));
    if (hudV) hudV.textContent = v;
    if (hudR) hudR.textContent = r;
    if (anel) anel.style.strokeDashoffset = String(100 - p * 100);
    if (barra) barra.style.width = p * 100 + "%";
  };
  let rodando = false;
  const laco = () => {
    atual += (alvo - atual) * (ritmo() < 1 ? 0.045 : 0.12);
    desenhar(atual);
    if (rodando) requestAnimationFrame(laco);
  };
  window.addEventListener("scroll", medir, { passive: true });
  window.addEventListener("resize", medir);
  medir();
  desenhar(alvo);
  const obs = new IntersectionObserver((es) => {
    const visivel = es[0].isIntersecting;
    if (visivel && !rodando) requestAnimationFrame(laco);
    rodando = visivel;
  });
  obs.observe(ciclo);
  return () => {
    rodando = false;
    obs.disconnect();
    window.removeEventListener("scroll", medir);
    window.removeEventListener("resize", medir);
  };
}

function ligarEfeitos(root: HTMLElement): () => void {
  const fim = new AbortController();
  const { signal } = fim;

  // Aparecer ao rolar.
  const vistos = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        e.target.dispatchEvent(new CustomEvent("visto"));
        vistos.unobserve(e.target);
      }),
    { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
  );

  const caixas = [...root.querySelectorAll<HTMLElement>("[data-chart]")];
  caixas.forEach((box) => graficos[box.dataset.chart ?? ""]?.(box));

  root.querySelectorAll<HTMLElement>("[data-count]").forEach((alvo) => {
    const valor = parseFloat(alvo.dataset.count ?? "0");
    const casas = (alvo.dataset.count?.split(".")[1] ?? "").length;
    const suf = alvo.dataset.suf ?? "";
    alvo.textContent = fmt(0, casas) + suf;
    alvo.addEventListener("visto", () => animar(2400, (k) => { alvo.textContent = fmt(valor * k, casas) + suf; }), { signal });
  });

  const OBSERVADOS = "[data-reveal], [data-chart], [data-count], .unico-foto";
  root.querySelectorAll<HTMLElement>(OBSERVADOS).forEach((e) => vistos.observe(e));
  // Itens que entram depois (filtro e busca do Blog).
  const novos = new MutationObserver((ms) =>
    ms.forEach((m) => m.addedNodes.forEach((n) => { if (n instanceof HTMLElement && n.matches(OBSERVADOS)) vistos.observe(n); })),
  );
  novos.observe(root, { childList: true, subtree: true });

  const filtros = [...root.querySelectorAll<HTMLButtonElement>("[data-filtro]")];
  const aves = [...root.querySelectorAll<HTMLElement>("[data-grupo]")];
  filtros.forEach((b) =>
    b.addEventListener("click", () => {
      filtros.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      aves.forEach((a) => { a.hidden = b.dataset.filtro !== "todas" && a.dataset.grupo !== b.dataset.filtro; });
    }, { signal }),
  );

  // O YouTube só é carregado quando a pessoa aperta o play.
  root.querySelectorAll<HTMLButtonElement>("[data-video]").forEach((b) =>
    b.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1`;
      f.title = "Vídeo do GSB BH Criatório";
      f.allow = "autoplay; encrypted-media; picture-in-picture";
      f.allowFullscreen = true;
      const capa = document.createElement("div");
      capa.className = "video";
      capa.append(f);
      b.hidden = true;
      b.after(capa);
      f.focus();
    }, { signal, once: true }),
  );

  // Índice lateral da LGPD: acende a seção que está sendo lida.
  const indice = [...root.querySelectorAll<HTMLAnchorElement>('.indice a[href^="#"]')];
  const leitura = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) indice.forEach((a) => a.classList.toggle("on", a.hash === "#" + e.target.id));
      }),
    { rootMargin: "-40% 0px -55% 0px" },
  );
  indice.forEach((a) => {
    const secao = root.querySelector(a.hash);
    if (secao) leitura.observe(secao);
  });

  const ciclo = root.querySelector<HTMLElement>(".ciclo");
  const desligarCiclo = ciclo ? ligarCiclo(ciclo) : undefined;

  return () => {
    fim.abort();
    vistos.disconnect();
    novos.disconnect();
    leitura.disconnect();
    desligarCiclo?.();
    caixas.forEach((box) => box.replaceChildren());
  };
}

/** Liga os efeitos no elemento que recebe o ref. */
export function useEfeitos<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!ref.current) return;
    return ligarEfeitos(ref.current);
  }, []);
  return ref;
}

// Gráficos em SVG da página Institucional (pacote "Site GSB BH Criatório").
// Cada função desenha dentro da caixa e anima quando ela dispara o evento "visto".

/** Câmera lenta do pacote: acompanha --slow em styles/criatorio.css. */
export const LENTO = 1.6;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
  export function animar(dur: number, cb: (k: number) => void, ease?: (t: number) => number) {
  const e = ease || easeOut;
  const total = dur * LENTO;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { cb(1); return; }
  const t0 = performance.now();
  (function passo(t: number) {
    const k = Math.min(1, (t - t0) / total);
    cb(e(k));
    if (k < 1) requestAnimationFrame(passo);
  })(t0);
}

const NS = "http://www.w3.org/2000/svg";
function el<K extends keyof SVGElementTagNameMap>(tag: K, at: Record<string, string | number>, pai?: Element): SVGElementTagNameMap[K] {
  const n = document.createElementNS(NS, tag);
  for (const k in at) n.setAttribute(k, String(at[k]));
  if (pai) pai.appendChild(n);
  return n;
}
function txt(pai: Element, x: number, y: number, s: string | number, cls = "", anchor = "start") {
  const t = el("text", { x, y, class: cls, "text-anchor": anchor }, pai);
  t.textContent = String(s);
  return t;
}
function dica(box: HTMLElement) {
  const d = document.createElement("div");
  d.className = "tip";
  box.appendChild(d);
  return {
    on(e: PointerEvent, html: string) {
      const r = box.getBoundingClientRect();
      d.innerHTML = html;
      d.style.left = (e.clientX - r.left) + "px";
      d.style.top = (e.clientY - r.top) + "px";
      d.classList.add("on");
    },
    off() { d.classList.remove("on"); }
  };
}
const largura = (box: HTMLElement) => Math.round(Math.max(320, Math.min(560, box.clientWidth || 520)));
export const fmt = (v: number, c = 0) => v.toLocaleString("pt-BR", { minimumFractionDigits: c, maximumFractionDigits: c });

export const graficos: Record<string, (box: HTMLElement) => void> = {
  pesos(box) {
    const dados: [string, number, string][] = [["Xingú", 5.125, "18 meses"], ["Diamantina", 4.88, "9 meses"], ["Reprodutora Piritiba", 4.345, "8 meses"], ["Pérola", 4.34, "18 meses"], ["Filho do Xingú", 4.22, "9 meses"], ["Filha do Xingú", 3.955, "9 meses"]];
    const W = largura(box), L = W < 420 ? 128 : 150, R = 62, row = 44, T = 6, H = T + dados.length * row + 28, max = 6;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Pesagens: " + dados.map(d => `${d[0]} ${fmt(d[1], 3)} kg`).join("; ") }, box);
    const tip = dica(box);
    const sx = (v: number) => L + (v / max) * (W - L - R);
    [0, 2, 4, 6].forEach(v => {
      el("line", { x1: sx(v), x2: sx(v), y1: T, y2: T + dados.length * row, class: "eixo" }, svg);
      txt(svg, sx(v), T + dados.length * row + 20, v + " kg", "", "middle");
    });
    const itens = dados.map((d, i) => {
      const y = T + i * row + 9, h = row - 18;
      txt(svg, L - 12, y + h / 2 + 4, d[0], "rot", "end");
      const barra = el("rect", { x: sx(0), y, width: 0, height: h, rx: h / 2, fill: i === 0 ? "#b8892a" : "#2c7448" }, svg);
      const v = txt(svg, sx(0), y + h / 2 + 4, "", "val");
      const alvo = el("rect", { x: 0, y: y - 9, width: W, height: row, fill: "transparent" }, svg);
      alvo.addEventListener("pointermove", e => tip.on(e, `<b>${d[0]}</b><br>${fmt(d[1], 3)} kg aos ${d[2]}`));
      alvo.addEventListener("pointerleave", tip.off);
      return { d, barra, v };
    });
    box.addEventListener("visto", () => itens.forEach((it, i) => setTimeout(() => animar(2200, k => {
      const x = sx(it.d[1] * k);
      it.barra.setAttribute("width", String(Math.max(0, x - sx(0))));
      it.v.setAttribute("x", String(x + 8));
      it.v.textContent = fmt(it.d[1] * k, 3) + " kg";
    }), i * 180)));
  },
  racao(box) {
    const dados: [string, number, number][] = [["1ª semana", 15, 15], ["2ª–3ª sem.", 22, 26], ["4ª–6ª sem.", 30, 38], ["7ª–12ª sem.", 50, 50], ["Adulta", 100, 120]];
    const W = largura(box), H = 280, L = 44, B = 240, T = 20, max = 130;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Consumo diário de ração por idade: de 15 g na primeira semana a 100–120 g na fase adulta" }, box);
    const tip = dica(box);
    [0, 30, 60, 90, 120].forEach(v => {
      const y = B - (v / max) * (B - T);
      el("line", { x1: L, x2: W, y1: y, y2: y, class: "eixo" }, svg);
      txt(svg, L - 8, y + 4, v + " g", "", "end");
    });
    const bw = (W - L) / dados.length;
    const defs = el("defs", {}, svg);
    const gr = el("linearGradient", { id: "gRacao", x1: 0, x2: 0, y1: 0, y2: 1 }, defs);
    el("stop", { offset: 0, "stop-color": "#2c7448" }, gr);
    el("stop", { offset: 1, "stop-color": "#17402a" }, gr);
    const barras = dados.map((d, i) => {
      const x = L + i * bw + bw * 0.2, w = bw * 0.6;
      const base = el("rect", { x, y: B, width: w, height: 0, rx: 8, fill: "url(#gRacao)" }, svg);
      const faixa = el("rect", { x, y: B, width: w, height: 0, rx: 8, fill: "#e2b33a", opacity: 0.85 }, svg);
      const v = txt(svg, x + w / 2, B - 8, "", "val", "middle");
      txt(svg, x + w / 2, B + 22, d[0], "rot", "middle");
      const alvo = el("rect", { x: L + i * bw, y: T, width: bw, height: B - T, fill: "transparent" }, svg);
      alvo.addEventListener("pointermove", e => tip.on(e, `<b>${d[0]}</b><br>${d[1] === d[2] ? "~" + d[1] : d[1] + "–" + d[2]} g por ave/dia`));
      alvo.addEventListener("pointerleave", tip.off);
      return { d, base, faixa, v };
    });
    box.addEventListener("visto", () => barras.forEach((b, i) => setTimeout(() => animar(2200, k => {
      const h1 = (b.d[1] / max) * (B - T) * k, h2 = (b.d[2] / max) * (B - T) * k;
      b.base.setAttribute("y", String(B - h1)); b.base.setAttribute("height", String(h1));
      b.faixa.setAttribute("y", String(B - h2)); b.faixa.setAttribute("height", String(Math.max(0, h2 - h1 + (b.d[2] > b.d[1] ? 8 : 0))));
      b.faixa.setAttribute("opacity", String(b.d[2] > b.d[1] ? 0.9 : 0));
      b.v.setAttribute("y", String(B - h2 - 10));
      b.v.textContent = b.d[1] === b.d[2] ? Math.round(b.d[1] * k) + " g" : Math.round(b.d[1] * k) + "–" + Math.round(b.d[2] * k) + " g";
    }), i * 260)));
  },
  racas(box) {
    const dados: { r: string; s: string; min: number; max?: number; cor: string; tipo: string; nota: string }[] = [
      { r: "GSB", s: "macho", min: 6, max: 8, cor: "#1f5a36", tipo: "faixa", nota: "6 a 8 kg" },
      { r: "GSB", s: "fêmea", min: 4, max: 6, cor: "#2c7448", tipo: "faixa", nota: "4 a 6 kg" },
      { r: "Índio Gigante", s: "macho", min: 4.5, cor: "#6b3a17", tipo: "minimo", nota: "mínimo de 4,5 kg no padrão" },
      { r: "Índio Gigante", s: "fêmea", min: 3, cor: "#8d5a32", tipo: "minimo", nota: "mínimo de 3 kg no padrão" },
      { r: "Brahma", s: "macho", min: 5.4, cor: "#b8892a", tipo: "padrao", nota: "cerca de 5,4 kg (12 lb)" },
      { r: "Brahma", s: "fêmea", min: 4.5, cor: "#d4a640", tipo: "padrao", nota: "cerca de 4,5 kg (10 lb)" }
    ];
    const W = largura(box), L = W < 420 ? 118 : 136, R = W < 420 ? 56 : 30, row = 38, T = 10, H = T + dados.length * row + 34, max = 9;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Peso adulto: GSB macho 6 a 8 kg e fêmea 4 a 6 kg; Índio Gigante mínimo 4,5 e 3 kg; Brahma cerca de 5,4 e 4,5 kg" }, box);
    const tip = dica(box);
    const sx = (v: number) => L + (v / max) * (W - L - R);
    for (let v = 0; v <= max; v += 1) {
      el("line", { x1: sx(v), x2: sx(v), y1: T, y2: T + dados.length * row, class: "eixo" }, svg);
      if (v % 2 === 0) txt(svg, sx(v), T + dados.length * row + 20, v + " kg", "", "middle");
    }
    const itens = dados.map((d, i) => {
      const y = T + i * row + 8, h = row - 16;
      txt(svg, L - 12, y + h / 2 + 4, `${d.r} · ${d.s}`, "rot", "end");
      const barra = el("rect", { x: sx(0), y, width: 0, height: h, rx: h / 2, fill: d.cor, opacity: d.tipo === "faixa" ? 0.28 : 1 }, svg);
      let faixa: SVGRectElement | null = null, seta: SVGPathElement | null = null;
      if (d.tipo === "faixa") faixa = el("rect", { x: sx(d.min), y, width: 0, height: h, rx: h / 2, fill: d.cor }, svg);
      if (d.tipo === "minimo") seta = el("path", { d: "", fill: "none", stroke: d.cor, "stroke-width": 2, "stroke-dasharray": "4 4", opacity: 0 }, svg);
      const v = txt(svg, sx(0), y + h / 2 + 4, "", "val");
      const alvo = el("rect", { x: 0, y: y - 6, width: W, height: row, fill: "transparent" }, svg);
      alvo.addEventListener("pointermove", e => tip.on(e, `<b>${d.r} (${d.s})</b><br>${d.nota}`));
      alvo.addEventListener("pointerleave", tip.off);
      return { d, barra, faixa, seta, v, y, h };
    });
    box.addEventListener("visto", () => itens.forEach((it, i) => setTimeout(() => animar(2400, k => {
      const d = it.d;
      const fim = d.max ?? d.min;
      it.barra.setAttribute("width", String(Math.max(0, (sx(d.max ?? d.min) - sx(0)) * k)));
      if (it.faixa) {
        const x0 = sx(d.min), x1 = sx(d.min + ((d.max ?? d.min) - d.min) * k);
        it.faixa.setAttribute("width", String(Math.max(0, x1 - x0)));
      }
      if (it.seta) {
        const x = sx(d.min);
        it.seta.setAttribute("d", `M${x} ${it.y + it.h / 2} H${x + 46 * k} m-7 -6 l7 6 l-7 6`);
        it.seta.setAttribute("opacity", String(k));
      }
      const xv = sx(fim * k) + (it.seta ? 54 : 10);
      it.v.setAttribute("x", String(xv));
      it.v.textContent = d.tipo === "faixa" ? `${fmt(d.min * k, 0)}–${fmt((d.max ?? d.min) * k, 0)} kg` : (d.tipo === "minimo" ? "≥ " : "") + fmt(d.min * k, 1) + " kg";
    }), i * 220)));
  },
  postura(box) {
    const W = largura(box), r = Math.min(160, W / 2 - 46), cx = W / 2, cy = r + 50, H = cy + 92, min = 0, max = 320;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Postura anual da raça: de 160 a 260 ovos por fêmea; ponto médio da faixa: 210 ovos" }, box);
    const ang = (v: number) => Math.PI + (v - min) / (max - min) * Math.PI;
    const pt = (v: number, rr: number) => [cx + Math.cos(ang(v)) * rr, cy + Math.sin(ang(v)) * rr];
    const arco = (a: number, b: number, rr: number) => { const p = pt(a, rr), q = pt(b, rr); return `M${p[0]} ${p[1]} A${rr} ${rr} 0 ${b - a > (max - min) / 2 ? 1 : 0} 1 ${q[0]} ${q[1]}`; };
    el("path", { d: arco(0, 320, r), style: "stroke:var(--creme-2)", "stroke-width": 26, fill: "none", "stroke-linecap": "round" }, svg);
    const faixa = el("path", { d: arco(160, 260, r), stroke: "#2c7448", "stroke-width": 26, fill: "none", "stroke-linecap": "round" }, svg);
    const comp = faixa.getTotalLength();
    faixa.setAttribute("stroke-dasharray", String(comp));
    faixa.setAttribute("stroke-dashoffset", String(comp));
    [0, 100, 200, 300].forEach(v => {
      const a = pt(v, r - 26), b = pt(v, r - 38), c = pt(v, r - 56);
      el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: "stroke:var(--tinta-3)", "stroke-width": 1.5 }, svg);
      txt(svg, c[0], c[1] + 4, v, "", "middle");
    });
    const p160 = pt(160, r + 28), p260 = pt(260, r + 30);
    txt(svg, p160[0], p160[1], "160", "rot", "middle");
    txt(svg, p260[0] + 8, p260[1], "260", "rot", "middle");
    const ponteiro = el("g", {}, svg);
    el("path", { d: `M${cx - 7} ${cy} L${cx} ${cy - r + 34} L${cx + 7} ${cy} Z`, fill: "#d9431e" }, ponteiro);
    el("circle", { cx, cy, r: 14, fill: "#1d1a14" }, svg);
    el("circle", { cx, cy, r: 5, fill: "#e2b33a" }, svg);
    const num = txt(svg, cx, cy + 58, "0", "", "middle");
    num.setAttribute("style", "font-family:Fraunces,serif;font-size:40px;font-weight:600;fill:var(--tinta)");
    txt(svg, cx, cy + 82, "ovos por fêmea ao ano (ponto médio da faixa)", "", "middle");
    ponteiro.setAttribute("transform", `rotate(-90 ${cx} ${cy})`);
    box.addEventListener("visto", () => {
      animar(2600, k => faixa.setAttribute("stroke-dashoffset", String(comp * (1 - k))));
      setTimeout(() => animar(3200, k => {
        const v = 210 * k;
        ponteiro.setAttribute("transform", `rotate(${-90 + (v / max) * 180} ${cx} ${cy})`);
        num.textContent = String(Math.round(v));
      }, t => 1 - Math.pow(1 - t, 4) * Math.cos(t * 7)), 500);
    });
  },
  custo(box) {
    const dados: [string, number, number][] = [["Galinheiro (até 10 aves)", 300, 1200], ["Primeiras aves ou ovos", 150, 800], ["Cercamento / tela", 100, 400], ["Comedouros e bebedouros", 50, 150], ["Ninhos", 30, 100]];
    const W = largura(box), L = W < 420 ? 150 : 176, R = W < 420 ? 62 : 64, row = 40, T = 10, H = T + dados.length * row + 70, max = 1300;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Investimento inicial estimado de R$ 630 a R$ 2.650 para um galinheiro de até 10 aves" }, box);
    const tip = dica(box);
    const sx = (v: number) => L + (v / max) * (W - L - R);
    [0, 400, 800, 1200].forEach(v => {
      el("line", { x1: sx(v), x2: sx(v), y1: T, y2: T + dados.length * row, class: "eixo" }, svg);
      txt(svg, sx(v), T + dados.length * row + 18, "R$ " + fmt(v), "", "middle");
    });
    const itens = dados.map((d, i) => {
      const y = T + i * row + row / 2;
      txt(svg, L - 12, y + 4, d[0], "rot", "end");
      const l = el("line", { x1: sx(d[1]), x2: sx(d[1]), y1: y, y2: y, stroke: "#e2b33a", "stroke-width": 8, "stroke-linecap": "round" }, svg);
      const a = el("circle", { cx: sx(d[1]), cy: y, r: 0, fill: "#2c7448" }, svg);
      const b = el("circle", { cx: sx(d[1]), cy: y, r: 0, fill: "#d9431e" }, svg);
      const v = txt(svg, sx(d[1]), y + 4, "", "val");
      const alvo = el("rect", { x: 0, y: y - row / 2, width: W, height: row, fill: "transparent" }, svg);
      alvo.addEventListener("pointermove", e => tip.on(e, `<b>${d[0]}</b><br>R$ ${fmt(d[1])} a R$ ${fmt(d[2])}`));
      alvo.addEventListener("pointerleave", tip.off);
      return { d, l, a, b, v };
    });
    const tot = txt(svg, L, H - 14, "", "");
    tot.setAttribute("style", "font-family:Fraunces,serif;font-size:" + (W < 420 ? 17 : 22) + "px;font-weight:600;fill:var(--destaque)");
    tot.setAttribute("x", String(W < 420 ? 6 : L));
    box.addEventListener("visto", () => {
      itens.forEach((it, i) => setTimeout(() => animar(2200, k => {
        const x2 = sx(it.d[1] + (it.d[2] - it.d[1]) * k);
        it.l.setAttribute("x2", String(x2));
        it.a.setAttribute("r", String(7 * Math.min(1, k * 3)));
        it.b.setAttribute("cx", String(x2));
        it.b.setAttribute("r", String(7 * k));
        it.v.setAttribute("x", String(x2 + 12));
        it.v.textContent = "R$ " + fmt(it.d[1] + (it.d[2] - it.d[1]) * k);
      }), i * 220));
      animar(3000, k => { tot.textContent = `Total inicial: R$ ${fmt(630 * k)} a R$ ${fmt(2650 * k)}`; });
    });
  }
};

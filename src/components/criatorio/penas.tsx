import { useEffect, useRef } from "react";
import { ritmo } from "@/lib/lento";

// Penas e poeira dourada caindo no topo das páginas (pacote "Site GSB BH Criatório").
// Só desenha enquanto está na tela; com "reduzir movimento" ligado fica parado.

function iniciarPenas(canvas: HTMLCanvasElement, opts: { qtd?: number; poeira?: number } = {}): () => void {
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const o = Object.assign({ qtd: 26, poeira: 70, cores: ["#f7f0e1", "#c98a4b", "#6b3a17", "#2a2118", "#e9d7b0"] }, opts);
  const ctx = canvas.getContext("2d")!;
  let W = 0, H = 0, dpr = 1, mx = 0, my = 0;
  const sprites = o.cores.map(c => sprite(c));
  function sprite(cor: string) {
    const c = document.createElement("canvas");
    const L = 120;
    c.width = 60; c.height = L + 10;
    const g = c.getContext("2d")!;
    g.translate(30, 5);
    const grad = g.createLinearGradient(-22, 0, 22, 0);
    grad.addColorStop(0, shade(cor, -18));
    grad.addColorStop(0.5, cor);
    grad.addColorStop(1, shade(cor, -30));
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(22, 18, 24, 62, 6, L - 8);
    g.lineTo(0, L);
    g.lineTo(-6, L - 10);
    g.bezierCurveTo(-24, 66, -20, 20, 0, 0);
    g.fill();
    g.globalCompositeOperation = "destination-out";
    g.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) {
      const y = 22 + i * 10 + Math.random() * 4;
      const lado = Math.random() > 0.5 ? 1 : -1;
      g.beginPath();
      g.moveTo(lado * (12 + Math.random() * 10), y - 2);
      g.lineTo(lado * 1.5, y + 6);
      g.stroke();
    }
    g.globalCompositeOperation = "source-over";
    g.strokeStyle = shade(cor, 30);
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(0, 2);
    g.quadraticCurveTo(3, L * 0.5, 0, L + 2);
    g.stroke();
    return c;
  }
  function shade(hex: string, p: number) {
    const n = parseInt(hex.slice(1), 16);
    const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + (p / 100) * 255)));
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  }
  const itens: ReturnType<typeof nova>[] = [];
  const poeira: { x: number; y: number; r: number; v: number; f: number }[] = [];
  function nova(i: number, topo: boolean) {
    const z = 0.35 + Math.random() * 0.9;
    return {
      s: sprites[i % sprites.length], z,
      x: Math.random() * W, y: topo ? -140 - Math.random() * H : Math.random() * H,
      vy: (16 + Math.random() * 22) * z, fase: Math.random() * 6.28, amp: 30 + Math.random() * 60,
      giro: (Math.random() - 0.5) * 0.9, rot: Math.random() * 6.28, freq: 0.4 + Math.random() * 0.5
    };
  }
  function tamanho() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  tamanho();
  window.addEventListener("resize", tamanho);
  const qtd = W < 700 ? Math.round(o.qtd * 0.55) : o.qtd;
  for (let i = 0; i < qtd; i++) itens.push(nova(i, false));
  for (let i = 0; i < o.poeira; i++) poeira.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, v: 4 + Math.random() * 10, f: Math.random() * 6.28 });
  const mover = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5;
    my = (e.clientY - r.top) / r.height - 0.5;
  };
  const pai = canvas.parentElement;
  pai?.addEventListener("pointermove", mover);
  let ativo = false, pedido = 0;
  const visivel = new IntersectionObserver(es => {
    const agora = es[0].isIntersecting;
    if (agora && !ativo) pedido = requestAnimationFrame(quadro);
    ativo = agora;
  });
  visivel.observe(canvas);
  let tAnt = performance.now(), tempo = 0;
  function quadro(t: number) {
    if (!ativo) return;
    const dt = Math.min(0.05, (t - tAnt) / 1000) * (reduz ? 0 : ritmo());
    tAnt = t;
    tempo += dt;
    ctx.clearRect(0, 0, W, H);
    const luz = ctx.createRadialGradient(W * 0.78, H * 0.05, 0, W * 0.78, H * 0.05, H * 0.9);
    luz.addColorStop(0, `rgba(255,214,140,${0.22 + 0.05 * Math.sin(tempo * 0.6)})`);
    luz.addColorStop(1, "rgba(255,214,140,0)");
    ctx.fillStyle = luz;
    ctx.fillRect(0, 0, W, H);
    poeira.forEach(p => {
      p.y -= (p.v * dt) / H;
      p.f += dt * 0.8;
      if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
      const x = p.x * W + Math.sin(p.f) * 12 + mx * 20;
      const y = p.y * H + my * 12;
      ctx.fillStyle = `rgba(255,236,190,${0.25 + 0.35 * Math.abs(Math.sin(p.f))})`;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, 6.283);
      ctx.fill();
    });
    itens.sort((a, b) => a.z - b.z).forEach((p, i) => {
      p.y += p.vy * dt;
      p.fase += dt * p.freq;
      p.rot += p.giro * dt;
      if (p.y > H + 140) Object.assign(p, nova(i, true), { y: -140 });
      const x = p.x + Math.sin(p.fase) * p.amp + mx * 60 * p.z;
      const y = p.y + my * 30 * p.z;
      const ang = Math.sin(p.fase * 1.3) * 0.6 + p.rot;
      ctx.save();
      ctx.globalAlpha = 0.35 + p.z * 0.55;
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.scale(p.z * 0.75 * (0.8 + 0.2 * Math.cos(p.fase * 2)), p.z * 0.75);
      ctx.drawImage(p.s, -30, -65);
      ctx.restore();
    });
    if (!reduz) pedido = requestAnimationFrame(quadro);
  }
  return () => {
    ativo = false;
    cancelAnimationFrame(pedido);
    visivel.disconnect();
    window.removeEventListener("resize", tamanho);
    pai?.removeEventListener("pointermove", mover);
  };
}

export function Penas({ leve = false }: { leve?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return iniciarPenas(ref.current, leve ? { qtd: 12, poeira: 40 } : {});
  }, [leve]);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}

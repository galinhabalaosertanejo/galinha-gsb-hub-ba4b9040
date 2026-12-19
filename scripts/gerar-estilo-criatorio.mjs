// Gera src/styles/criatorio.css a partir do site.css do pacote "Site GSB BH
// Criatório", prendendo cada regra à classe .gsbbh para não afetar o painel
// nem as páginas que não vêm do pacote.
// Uso: node scripts/gerar-estilo-criatorio.mjs "<caminho do site.css>"
import fs from "node:fs";
import postcss from "postcss";

const E = ".gsbbh";
const raiz = postcss.parse(fs.readFileSync(process.argv[2], "utf8"));
const animacoes = new Set();
raiz.walkAtRules("keyframes", (r) => animacoes.add(r.params));

function prender(sel) {
  // :where() não soma peso: a ordem de prioridade fica igual à do pacote.
  let s = sel.trim().replace(/:root\[data-tema=["']?escuro["']?\]/g, "§");
  let antes = "";
  if (s.startsWith("§")) { antes = ":root.dark "; s = s.slice(1).trim(); if (!s) return `:root.dark ${E}`; }
  if (s === ":root" || s === "body") return antes + E;
  const corpo = s.match(/^body(\.[\w-]+)\s+(.*)$/);
  if (corpo) return `body${corpo[1]} :where(${E}) ${corpo[2]}`;
  if (s.startsWith(".trocando")) return s.replace(/^\.trocando/, `.trocando :where(${E})`);
  return `${antes}:where(${E}) ${s}`;
}

raiz.walkRules((r) => {
  if (r.parent.type === "atrule" && r.parent.name === "keyframes") return;
  if (r.selector === "html") { r.remove(); return; } // ver criatorio-ajustes.css
  r.selectors = r.selectors.map(prender);
});
raiz.walkDecls((d) => {
  // --slow fica na raiz da página: o botão "Câmera lenta" muda o valor lá.
  if (d.prop === "--slow") d.remove();
  if (/^animation(-name)?$/.test(d.prop))
    d.value = d.value.replace(/[\w-]+/g, (p) => (animacoes.has(p) ? `gsbbh-${p}` : p));
  if (d.value.includes("url(")) d.value = d.value.replace(/url\((["']?)(?:\.\.\/)+img\/(?:gsbbh\/)?/g, "url($1/criatorio/");
});
raiz.walkAtRules("keyframes", (r) => { r.params = `gsbbh-${r.params}`; });
// O corpo da página vira um bloco: "clip" não quebra os elementos fixos.
raiz.walkRules(E, (r) => r.walkDecls("overflow-x", (d) => { d.value = "clip"; }));

const topo = `/* GERADO por scripts/gerar-estilo-criatorio.mjs a partir do pacote do GSB BH.
   Não edite aqui: ajustes próprios ficam em criatorio-ajustes.css. */
`;
fs.writeFileSync("src/styles/criatorio.css", topo + raiz.toString().replace(/\r\n/g, "\n"));

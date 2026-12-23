// Avisa o contador do site (/api/clique-whatsapp) que alguém clicou para ir ao
// WhatsApp. Roda no navegador; não usa cookie e não depende do aviso de cookies.
// Só manda a página, o lugar do botão e a frase pronta do site (ex.: "gostaria
// de comprar ovos férteis") — nunca um texto digitado pela pessoa.

export type LocalDoBotao = "botao-flutuante" | "cabecalho" | "rodape" | "pagina";

const FRASE_DO_SITE = /^Olá, vim pelo site /;

export function ehLinkWhatsapp(href: string) {
  return /^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(href);
}

export function localDoBotao(el: Element): LocalDoBotao {
  if (el.closest(".zap-flutuante")) return "botao-flutuante";
  if (el.closest("header")) return "cabecalho";
  if (el.closest("footer")) return "rodape";
  return "pagina";
}

export function avisarCliqueWhatsapp(href: string, local: LocalDoBotao, mensagem?: string) {
  try {
    if (typeof window === "undefined" || window.location.pathname.startsWith("/admin")) return;
    let texto = mensagem ?? "";
    if (mensagem === undefined) {
      try {
        texto = new URL(href).searchParams.get("text") ?? "";
      } catch {
        texto = "";
      }
      if (!FRASE_DO_SITE.test(texto)) texto = "";
    }
    const corpo = JSON.stringify({ pagina: window.location.pathname, local, mensagem: texto.slice(0, 600) });
    const blob = new Blob([corpo], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/clique-whatsapp", blob)) {
      void fetch("/api/clique-whatsapp", { method: "POST", body: corpo, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {});
    }
  } catch {
    /* o contador nunca pode atrapalhar o clique */
  }
}

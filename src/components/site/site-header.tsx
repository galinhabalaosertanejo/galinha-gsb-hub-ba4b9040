import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useHydrated } from "@/hooks/use-hydrated";
import { useTheme } from "@/hooks/use-theme";
import { alternarLento, iniciarLento, useLento } from "@/lib/lento";
import { FRASE_GERAL } from "@/lib/compra";
import { useWhatsapp } from "./page-kit";

// Trazido do pacote "Site GSB BH Criatório" com os mesmos textos e classes
// (estilo em styles/criatorio.css).
// A aba fica acesa em todas as páginas da sua área.

const ABAS = [
  { to: "/", label: "Início", area: [] },
  { to: "/sobre", label: "Institucional", area: ["/sobre", "/contato"] },
  { to: "/blog", label: "Blog", area: ["/blog", "/guia", "/autor"] },
  { to: "/catalogo", label: "Loja", area: ["/catalogo", "/carrinho"] },
  {
    to: "/privacidade",
    label: "LGPD",
    area: ["/privacidade", "/termos", "/cookies", "/politica-editorial", "/publicidade", "/afiliados"],
  },
];

function abaAtual(pathname: string): string | undefined {
  if (pathname === "/") return "/";
  return ABAS.find((a) => a.area.some((p) => pathname === p || pathname.startsWith(`${p}/`)))?.to;
}

export function SiteHeader() {
  const { href } = useWhatsapp();
  const { theme, toggle } = useTheme();
  const escuro = useHydrated() && theme === "dark";
  const lento = useLento();
  const [menu, setMenu] = useState(false);
  const atual = abaAtual(useRouterState({ select: (st) => st.location.pathname }));

  useEffect(iniciarLento, []);
  useEffect(() => {
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", fechar);
    return () => document.removeEventListener("keydown", fechar);
  }, []);

  const trocarTema = () => {
    const raiz = document.documentElement;
    raiz.classList.add("trocando");
    toggle();
    setTimeout(() => raiz.classList.remove("trocando"), 700);
  };

  return (
    <header className={menu ? "topo verde menu" : "topo verde"}>
      <div className="wrap">
        <Link to="/" className="marca" aria-label="Galinha GSB, página inicial">
          <img src="/criatorio/logo.webp" alt="" width={48} height={48} />
          <span><b>Galinha GSB</b><small>Sertanejo Balão</small></span>
        </Link>
        <nav className="abas" id="menu-principal" aria-label="Seções do site">
          {ABAS.map((a) => (
            <Link key={a.to} to={a.to as "/"} activeProps={{}} aria-current={a.to === atual ? "page" : undefined} onClick={() => setMenu(false)}>
              {a.label}
            </Link>
          ))}
        </nav>
        <button className="lento" type="button" aria-pressed={lento} onClick={alternarLento} title="Liga ou desliga a câmera lenta das animações"><i /><span>Câmera lenta</span></button>
        <button className="tema" type="button" aria-pressed={escuro} aria-label="Modo escuro" title={escuro ? "Voltar ao modo claro" : "Ativar o modo escuro"} onClick={trocarTema}><svg className="sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg><svg className="lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg><span>Modo escuro</span></button>
        <a className="zap-topo" href={href(FRASE_GERAL)} target="_blank" rel="noopener noreferrer"><svg><use href="#i-zap" /></svg><span>WhatsApp</span></a>
        <button className="menu-btn" type="button" aria-label="Abrir menu" aria-expanded={menu} aria-controls="menu-principal" onClick={() => setMenu(!menu)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
      </div>
    </header>
  );
}

import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Sun, User, X } from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";
import { useTheme } from "@/hooks/use-theme";
import { SearchBox } from "./search-box";

// Cabeçalho do visual novo (dez/2026): faixa verde com a marca, cinco abas
// (Início, Institucional, Blog, Loja, LGPD) e modo escuro. A aba fica acesa
// em todas as páginas da sua área — Blog cobre também o Guia e a página do
// autor; LGPD cobre todas as páginas legais. Sem contato no topo (pedido do
// usuário): o WhatsApp fica no botão flutuante e no rodapé.

type Aba = { id: string; to: string; label: string; area: string[] };

const ABAS: Aba[] = [
  { id: "inicio", to: "/", label: "Início", area: [] },
  { id: "institucional", to: "/sobre", label: "Institucional", area: ["/sobre", "/contato"] },
  { id: "blog", to: "/blog", label: "Blog", area: ["/blog", "/guia", "/autor"] },
  { id: "loja", to: "/catalogo", label: "Loja", area: ["/catalogo", "/carrinho"] },
  {
    id: "lgpd",
    to: "/privacidade",
    label: "LGPD",
    area: ["/privacidade", "/termos", "/cookies", "/politica-editorial", "/publicidade", "/afiliados"],
  },
];

function abaAtual(pathname: string): string | null {
  if (pathname === "/") return "inicio";
  const aba = ABAS.find((a) => a.area.some((p) => pathname === p || pathname.startsWith(`${p}/`)));
  return aba?.id ?? null;
}

const pilula =
  "inline-flex h-10 items-center gap-2 rounded-full bg-white/12 px-3 text-[13px] font-semibold ring-1 ring-inset ring-white/25 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm";

export function SiteHeader() {
  const hydrated = useHydrated();
  const { theme, toggle: toggleTheme } = useTheme();
  const escuro = hydrated && theme === "dark";
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const atual = abaAtual(pathname);
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-brand-green text-brand-green-foreground shadow-[0_4px_20px_-6px_oklch(0.24_0.05_157/0.45)]">
      <div className="relative mx-auto flex h-[72px] w-[min(1200px,100%-32px)] items-center gap-2.5 sm:w-[min(1200px,100%-40px)] md:gap-4">
        <Link to="/" aria-label="Galinha GSB, página inicial" className="mr-auto flex shrink-0 items-center gap-3">
          <img src="/logo.png" alt="" width={48} height={48} className="h-12 w-12 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.25)]" />
          <span className="leading-none">
            <b className="block whitespace-nowrap font-display text-[21px] font-semibold">Galinha GSB</b>
            <small className="mt-1 hidden text-[11.5px] uppercase tracking-[0.12em] opacity-75 sm:block">Sertanejo Balão</small>
          </span>
        </Link>

        <div className="hidden xl:block xl:w-60">
          <SearchBox />
        </div>

        <nav aria-label="Seções do site" className="hidden items-center gap-1 lg:flex">
          {ABAS.map((a) => (
            <Link
              key={a.id}
              to={a.to as "/"}
              aria-current={atual === a.id ? "page" : undefined}
              className={`rounded-full px-[13px] py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm ${
                atual === a.id ? "bg-white/14 text-white" : "hover:bg-white/10"
              }`}
            >
              {a.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          aria-pressed={escuro}
          aria-label={escuro ? "Ativar modo claro" : "Ativar modo escuro"}
          title={escuro ? "Modo claro" : "Modo escuro"}
          className={`${pilula} px-[11px] 2xl:px-3.5`}
        >
          {escuro ? <Sun className="h-[17px] w-[17px]" /> : <Moon className="h-[17px] w-[17px]" />}
          <span className="hidden 2xl:inline">{escuro ? "Modo claro" : "Modo escuro"}</span>
        </button>

        <Link to="/conta/login" aria-label="Entrar na sua conta" title="Entrar" className="hidden h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-white/10 sm:grid">
          <User className="h-5 w-5" />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-celular"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <X className="h-[26px] w-[26px]" /> : <Menu className="h-[26px] w-[26px]" />}
        </button>

        {menuOpen && (
          <nav
            id="menu-celular"
            aria-label="Menu principal"
            className="absolute inset-x-0 top-[72px] mt-1 flex flex-col gap-0.5 rounded-[20px] bg-card p-2.5 text-card-foreground shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)] lg:hidden"
          >
            {ABAS.map((a) => (
              <Link
                key={a.id}
                to={a.to as "/"}
                aria-current={atual === a.id ? "page" : undefined}
                className={`rounded-full px-4 py-3.5 text-[15px] font-semibold ${
                  atual === a.id ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                }`}
              >
                {a.label}
              </Link>
            ))}
            <div className="mt-1 grid grid-cols-2 gap-1 border-t border-border pt-2 text-sm">
              <Link to="/guia" className="rounded-full px-4 py-2.5 font-semibold text-muted-foreground hover:bg-muted">
                Guia da GSB
              </Link>
              <Link to="/conta/login" className="rounded-full px-4 py-2.5 font-semibold text-muted-foreground hover:bg-muted sm:hidden">
                Entrar
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

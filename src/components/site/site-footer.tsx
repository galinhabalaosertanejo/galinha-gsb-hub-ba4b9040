import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { whatsappHref } from "@/lib/mock-store";
import { useSettingsQuery, EMPTY_SETTINGS } from "@/lib/hooks/use-settings";
import { CookieBanner } from "@/components/site/cookie-banner";
import { AUTHOR } from "@/lib/author";
import { CRIATORIO } from "@/lib/criatorio";

// Rodapé do visual novo (dez/2026): verde bem fechado, marca à esquerda e três
// colunas — Site, Legal e Contato — com títulos em mostarda. A linha de baixo
// traz o aviso de afiliados/cookies de terceiros exigido pelo AdSense.

const linkCls = "transition-colors hover:text-white";

function Coluna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mb-3.5 font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-accent-warm">{titulo}</h4>
      <ul className="grid gap-[9px]">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  const { data: settings } = useSettingsQuery();
  const s = settings ?? EMPTY_SETTINGS;
  const instagram = s.instagram?.replace(/^@/, "");
  return (
    <footer className="mt-12 bg-footer pb-8 pt-16 text-[14.5px] text-[oklch(0.95_0.02_86/0.75)] md:pt-[70px]">
      <CookieBanner />
      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-40px)]">
        <div className="grid gap-[34px] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="" width={48} height={48} loading="lazy" className="h-12 w-12 object-contain" />
              <span className="leading-none">
                <b className="block font-display text-[21px] font-semibold text-white">Galinha GSB</b>
                <small className="mt-1 block text-[11.5px] uppercase tracking-[0.12em] opacity-75">Sertanejo Balão</small>
              </span>
            </Link>
            <p className="mt-4 max-w-[36ch]">
              Criação e seleção da Galinha Sertaneja Balão em Esmeraldas, Minas Gerais, desde {CRIATORIO.desde}.
            </p>
            <p className="mt-3 max-w-[36ch] text-[13px] opacity-80">
              Site mantido pelo {CRIATORIO.nome}, responsável pelo conteúdo, pelo funcionamento e pelas vendas aqui anunciadas.
            </p>
          </div>
          <Coluna titulo="Site">
            <li><Link to="/" className={linkCls}>Início</Link></li>
            <li><Link to="/sobre" className={linkCls}>Institucional</Link></li>
            <li><Link to="/blog" className={linkCls}>Blog</Link></li>
            <li><Link to="/guia" className={linkCls}>Guia da GSB</Link></li>
            <li><Link to="/catalogo" className={linkCls}>Loja</Link></li>
            <li><Link to={AUTHOR.path} className={linkCls}>Quem assina o conteúdo</Link></li>
          </Coluna>
          <Coluna titulo="Legal">
            <li><Link to="/privacidade" className={linkCls}>Privacidade e LGPD</Link></li>
            <li><Link to="/termos" className={linkCls}>Termos de uso</Link></li>
            <li><Link to="/cookies" className={linkCls}>Cookies</Link></li>
            <li><Link to="/politica-editorial" className={linkCls}>Política editorial</Link></li>
            <li><Link to="/publicidade" className={linkCls}>Anúncios e Google AdSense</Link></li>
            <li><Link to="/afiliados" className={linkCls}>Links afiliados</Link></li>
          </Coluna>
          <Coluna titulo="Contato">
            {s.whatsapp && (
              <li>
                <a href={whatsappHref(s)} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  WhatsApp {s.whatsapp}
                </a>
              </li>
            )}
            <li className="flex flex-wrap gap-x-3 gap-y-1">
              {instagram && (
                <a href={`https://www.instagram.com/${instagram}/`} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  Instagram
                </a>
              )}
              <a href={CRIATORIO.tiktok} target="_blank" rel="noopener noreferrer" className={linkCls}>
                TikTok
              </a>
              {s.youtube && (
                <a href={s.youtube} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  YouTube
                </a>
              )}
            </li>
            {s.email && (
              <li>
                <a href={`mailto:${s.email}`} className={`break-all ${linkCls}`}>{s.email}</a>
              </li>
            )}
            {s.address && <li>{s.address}</li>}
            <li><Link to="/contato" className={linkCls}>Página de contato</Link></li>
          </Coluna>
        </div>

        <div className="mt-[50px] flex flex-wrap justify-between gap-x-[30px] gap-y-3 border-t border-white/10 pt-[22px] text-[13px] sm:pr-[76px]">
          <span>© {new Date().getFullYear()} {CRIATORIO.nome} · Galinha GSB</span>
          <span>Aves domésticas (Gallus gallus domesticus). Não comercializamos fauna silvestre.</span>
          <p className="w-full text-[11.5px] leading-relaxed opacity-70">
            Este site pode conter links de afiliados, podendo gerar comissão em caso de compra. Fornecedores
            terceirizados, incluindo o Google, utilizam cookies para veicular anúncios com base em visitas anteriores do
            usuário a este e/ou a outros sites.
          </p>
        </div>
      </div>
    </footer>
  );
}

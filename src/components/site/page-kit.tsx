import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useSettingsQuery, EMPTY_SETTINGS } from "@/lib/hooks/use-settings";
import { whatsappHref, type SiteSettings } from "@/lib/mock-store";
import { plainText } from "@/lib/seo";
import { formatBRL } from "@/lib/format";
import { ehFotoDoPlantel } from "@/lib/criatorio";

// Kit visual compartilhado. Visual novo (dez/2026, pacote "Site GSB BH
// Criatório"): fundo creme, cartões papel, títulos em Fraunces de peso médio,
// botões em pílula mostarda e topo verde com brilhos. Todas as páginas usam
// estas peças, então mudar aqui muda o site inteiro.

export const CONTAINER = "mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-40px)]";
export const EYEBROW = "text-xs font-bold uppercase tracking-[0.16em]";

export function useWhatsapp() {
  const { data: s = EMPTY_SETTINGS } = useSettingsQuery();
  const settings = s as SiteSettings;
  return { settings, href: (text?: string) => whatsappHref(settings, text) };
}

/** Topo verde-escuro das páginas internas. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  aside,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  /** Botões ou links abaixo do texto. */
  children?: ReactNode;
  /** Coluna à direita (imagem, cartão etc.). */
  aside?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-deep text-primary-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(60%_120%_at_90%_0%,oklch(0.789_0.143_86.5/0.28),transparent_60%),radial-gradient(50%_90%_at_0%_100%,oklch(0.501_0.101_153.7/0.6),transparent_70%)]"
      />
      <div className={`relative ${CONTAINER} grid items-center gap-8 py-14 md:py-20 ${aside ? "md:grid-cols-[1.2fr_1fr]" : ""}`}>
        <div className="max-w-3xl">
          {eyebrow && <p className={`${EYEBROW} flex items-center gap-2.5 text-accent-warm before:h-0.5 before:w-[26px] before:rounded before:bg-accent before:content-['']`}>{eyebrow}</p>}
          <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.02em]">{title}</h1>
          {intro && <div className="mt-[18px] max-w-[62ch] text-[clamp(1rem,2vw,1.2rem)] leading-relaxed text-primary-foreground/80">{intro}</div>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

/** Botões no padrão da home. */
export const btn = {
  accent:
    "inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  outlineOnDark:
    "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold ring-[1.5px] ring-inset ring-primary-foreground/35 transition duration-300 hover:-translate-y-0.5 hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm",
  outline:
    "inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-card px-6 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
};

/** Cartão padrão (fundo papel, borda fina, cantos de 20px). */
export const CARD = "rounded-[20px] border border-border bg-card";

/** Cabeçalho de seção: etiqueta + título + texto + link à direita. */
export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  action,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-[30px] gap-y-3">
      <div className="max-w-[62ch]">
        {eyebrow && <p className={`${EYEBROW} text-primary`}>{eyebrow}</p>}
        <h2 id={id} className="mt-1.5 font-display text-[clamp(1.875rem,3.6vw,2.375rem)] font-medium leading-[1.08]">
          {title}
        </h2>
        {intro && <p className="mt-2 text-[15.5px] leading-relaxed text-muted-foreground">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export const textLink = "text-sm font-semibold text-primary underline-offset-4 hover:underline";

/** Filtros em pílula. */
export function FilterChips({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="-mx-4 flex gap-2.5 overflow-x-auto px-4 py-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`min-h-10 shrink-0 whitespace-nowrap rounded-full px-[18px] text-sm font-semibold shadow-[0_8px_24px_-14px_rgba(0,0,0,0.4)] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            value === o.id ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

type ProductLike = {
  id: string;
  slug: string;
  title: string;
  images: string[];
  price?: number | null;
  status: string;
  inStock?: boolean;
};

/** Cartão de produto da home: selo de estado, foto recortada, preço e ação pelo WhatsApp. */
export function ProductCard({ p, category }: { p: ProductLike; category?: string }) {
  const { href } = useWhatsapp();
  const esgotado = p.status === "SOLD" || p.inStock === false;
  const nome = plainText(p.title);
  const acao = href(esgotado ? `Olá! Gostaria de ser avisado quando houver reposição de: ${nome}` : `Olá! Gostaria de reservar: ${nome}`);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card transition duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
      <Link to="/catalogo/$slug" params={{ slug: p.slug }} className="group relative block overflow-hidden bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span
          className={`absolute left-2.5 top-2.5 z-10 rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.06em] ${
            esgotado ? "bg-foreground/70 text-background" : "bg-brand-green text-white"
          }`}
        >
          {esgotado ? "Esgotado" : "Sob consulta"}
        </span>
        <img
          src={p.images[0]}
          alt={nome}
          loading="lazy"
          decoding="async"
          className={`aspect-square w-full ${ehFotoDoPlantel(p.images[0]) ? "object-cover" : "object-contain p-4"} transition duration-500 group-hover:scale-[1.04] ${esgotado ? "opacity-70" : ""}`}
        />
      </Link>
      <div className="flex flex-1 flex-col gap-1 px-4 pb-4 pt-3.5">
        {category && <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-primary">{category}</p>}
        <h3 className="font-display text-lg font-medium leading-snug">
          <Link to="/catalogo/$slug" params={{ slug: p.slug }} className="hover:text-primary">
            {nome}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          {p.price ? <span className="font-display text-[19px] font-semibold tabular-nums">{formatBRL(p.price)}</span> : <span />}
          <a
            href={acao}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-8 items-center rounded-full px-3 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              esgotado ? "bg-muted hover:brightness-95" : "bg-accent text-accent-foreground hover:brightness-105"
            }`}
          >
            {esgotado ? "Avise-me" : "Reservar"}
          </a>
        </div>
      </div>
    </article>
  );
}

/** Chamada final para falar com o criatório. */
export function CtaBand({
  title = "Quer reservar a próxima ninhada?",
  text = "Fale direto com o criatório para reservar ovos e pintinhos ou tirar dúvidas de manejo.",
  message = "Olá! Vim pelo site e gostaria de conversar sobre a Sertaneja Balão.",
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  const { settings, href } = useWhatsapp();
  return (
    <section className={`${CONTAINER} py-14 md:py-20`}>
      <div className="flex flex-col gap-x-10 gap-y-5 rounded-[26px] bg-brand-green p-7 text-brand-green-foreground md:flex-row md:items-center md:justify-between md:p-11">
        <div>
          <h2 className="font-display text-[clamp(1.875rem,3.6vw,2.375rem)] font-medium leading-[1.08]">{title}</h2>
          <p className="mt-2 text-[15.5px] opacity-85">{text}</p>
          {settings.whatsapp && <p className="mt-2 font-display text-xl text-accent">{settings.whatsapp}</p>}
        </div>
        <a href={href(message)} target="_blank" rel="noopener noreferrer" className={`${btn.accent} shrink-0 focus-visible:ring-accent-warm`}>
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}

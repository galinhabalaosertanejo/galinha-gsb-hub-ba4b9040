import type { ReactNode } from "react";
import { useEfeitos } from "@/components/criatorio/efeitos";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { WhatsappFlutuante } from "./whatsapp-flutuante";

const ZAP =
  "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.8c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2z";

/** Sem JavaScript nada fica escondido à espera da animação. */
const SEM_JS =
  "[data-reveal],.palavra{opacity:1!important;filter:none!important;transform:none!important}.ciclo{height:auto!important}.ciclo-palco{position:static!important;height:auto!important;padding:60px 0!important}.fases li{opacity:1!important;transform:none!important}.cena:first-of-type{opacity:1!important}";

function Topo() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="i-zap" viewBox="0 0 24 24"><path fill="currentColor" d={ZAP} /></symbol>
      </svg>
      <noscript><style>{SEM_JS}</style></noscript>
      <SiteHeader />
    </>
  );
}

function Pe() {
  return (
    <>
      <SiteFooter />
      <WhatsappFlutuante />
    </>
  );
}

function Pacote({ children }: { children: ReactNode }) {
  const ref = useEfeitos<HTMLDivElement>();
  return (
    <div className="gsbbh" ref={ref}>
      <Topo />
      <main id="conteudo">{children}</main>
      <Pe />
    </div>
  );
}

/**
 * Moldura do site. `pacote` é para as páginas trazidas do pacote do GSB BH: a
 * página inteira usa o estilo dele. Nas demais (artigo, guia, conta...), só o
 * cabeçalho e o rodapé usam.
 */
export function SiteLayout({ children, pacote }: { children: ReactNode; pacote?: boolean }) {
  if (pacote) return <Pacote>{children}</Pacote>;
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="gsbbh"><Topo /></div>
      <main id="conteudo" className="flex-1 pt-[72px]">{children}</main>
      <div className="gsbbh"><Pe /></div>
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { CONSENT_KEY as KEY, updateConsent } from "@/lib/analytics";

const REABRIR = "gsb:rever-cookies";

/** Reabre o aviso para a pessoa mudar a escolha (botão da página LGPD). */
export const reverCookies = () => window.dispatchEvent(new Event(REABRIR));

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      /* armazenamento indisponível */
    }
    const abrir = () => setShow(true);
    window.addEventListener(REABRIR, abrir);
    return () => window.removeEventListener(REABRIR, abrir);
  }, []);

  // Marca no <html> que o aviso está aberto: o botão flutuante do WhatsApp
  // sobe para não cobrir os botões do aviso no celular.
  useEffect(() => {
    const r = document.documentElement;
    if (show) r.dataset.cookie = "aberto";
    else delete r.dataset.cookie;
    return () => {
      delete r.dataset.cookie;
    };
  }, [show]);

  if (!show) return null;

  // Aceitar → data ISO (compatível com o valor antigo); Recusar → "denied".
  // A escolha atualiza o Consent Mode do Google (Analytics e AdSense) na hora.
  const choose = (accepted: boolean) => {
    try {
      localStorage.setItem(KEY, accepted ? new Date().toISOString() : "denied");
    } catch {
      /* ignora */
    }
    updateConsent(accepted);
    setShow(false);
  };

  // Cartão no canto inferior direito (visual de dez/2026).
  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-50 ml-auto grid max-w-[560px] gap-3.5 rounded-[22px] bg-card p-[22px] text-left text-card-foreground shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] ring-1 ring-border"
    >
      <h4 className="flex items-center gap-2 font-display text-[19px] font-semibold">
        <Cookie className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        Sua privacidade, do seu jeito
      </h4>
      <p className="text-sm text-muted-foreground">
        Usamos cookies essenciais para o site funcionar e, com a sua permissão, cookies de métricas (Google Analytics)
        e de publicidade (Google AdSense). Saiba mais no{" "}
        <Link to="/cookies" className="font-semibold text-primary underline-offset-2 hover:underline">Aviso de Cookies</Link> e na{" "}
        <Link to="/privacidade" className="font-semibold text-primary underline-offset-2 hover:underline">Política de Privacidade</Link>.
      </p>
      <div className="flex flex-wrap gap-2.5">
        <button type="button" onClick={() => choose(true)} className="rounded-full bg-accent px-[18px] py-[11px] text-sm font-semibold text-accent-foreground shadow-[0_10px_30px_-12px_oklch(0.763_0.139_77/0.8)] transition hover:-translate-y-0.5">
          Aceitar todos
        </button>
        <button type="button" onClick={() => choose(false)} className="rounded-full bg-muted px-[18px] py-[11px] text-sm font-semibold text-foreground transition hover:brightness-95">
          Só essenciais
        </button>
      </div>
    </div>
  );
}

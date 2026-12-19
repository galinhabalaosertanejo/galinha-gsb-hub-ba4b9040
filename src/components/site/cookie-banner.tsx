import { Link } from "@tanstack/react-router";
import { useEffect, useState, type MouseEvent } from "react";
import { CONSENT_KEY, gravarConsentimento, type Consentimento } from "@/lib/analytics";

// Aviso de cookies do pacote "Site GSB BH Criatório", ligado ao consentimento
// do Google (Analytics e AdSense) em lib/analytics.ts.

const REABRIR = "gsb:rever-cookies";

/** Reabre o aviso para a pessoa mudar a escolha. */
export function reverCookies(e?: MouseEvent) {
  e?.preventDefault();
  window.dispatchEvent(new Event(REABRIR));
}

export function CookieBanner() {
  const [aberto, setAberto] = useState(false);
  const [detalhes, setDetalhes] = useState(false);
  const [metricas, setMetricas] = useState(false);
  const [publicidade, setPublicidade] = useState(false);

  useEffect(() => {
    let espera: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!localStorage.getItem(CONSENT_KEY)) espera = setTimeout(() => setAberto(true), 1600);
    } catch {
      /* armazenamento indisponível */
    }
    const abrir = () => {
      setAberto(true);
      setDetalhes(true);
    };
    window.addEventListener(REABRIR, abrir);
    return () => {
      clearTimeout(espera);
      window.removeEventListener(REABRIR, abrir);
    };
  }, []);

  // O botão do WhatsApp sobe enquanto o aviso está aberto.
  useEffect(() => {
    document.body.classList.toggle("cookie-aberto", aberto);
    return () => document.body.classList.remove("cookie-aberto");
  }, [aberto]);

  const fechar = (c: Consentimento) => {
    gravarConsentimento(c);
    setMetricas(c.metricas);
    setPublicidade(c.publicidade);
    setAberto(false);
  };

  return (
    <div
      className={`cookies${aberto ? " on" : ""}${detalhes ? " abrir" : ""}`}
      role="dialog"
      aria-label="Aviso de cookies"
      aria-live="polite"
      inert={!aberto}
    >
      <h4>Sua privacidade, do seu jeito</h4>
      <p>
        Usamos cookies essenciais para o site funcionar e, com a sua permissão, cookies de métricas e de publicidade
        (Google AdSense). Saiba mais na <Link to="/privacidade" hash="cookies">política de cookies</Link>.
      </p>
      <div className="prefs">
        <label><input type="checkbox" checked disabled readOnly /> Essenciais: necessários para o funcionamento</label>
        <label>
          <input type="checkbox" id="ck-met" checked={metricas} onChange={(e) => setMetricas(e.target.checked)} /> Métricas: contagem anônima de visitas
        </label>
        <label>
          <input type="checkbox" id="ck-pub" checked={publicidade} onChange={(e) => setPublicidade(e.target.checked)} /> Publicidade: anúncios do Google AdSense
        </label>
        <button className="btn mata" type="button" onClick={() => fechar({ metricas, publicidade })}>Salvar escolhas</button>
      </div>
      <div className="linha">
        <button className="btn" type="button" onClick={() => fechar({ metricas: true, publicidade: true })}>Aceitar todos</button>
        <button className="btn claro" type="button" onClick={() => fechar({ metricas: false, publicidade: false })}>Só essenciais</button>
        <button className="btn claro" type="button" onClick={() => setDetalhes(!detalhes)}>Personalizar</button>
      </div>
    </div>
  );
}

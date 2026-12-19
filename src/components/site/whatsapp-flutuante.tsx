import { trackEvent } from "@/lib/analytics";
import { FRASE_GERAL } from "@/lib/compra";
import { useWhatsapp } from "./page-kit";

/** Botão redondo do WhatsApp no canto da tela (sobe com o aviso de cookies aberto). */
export function WhatsappFlutuante() {
  const { href } = useWhatsapp();
  return (
    <a
      className="zap-flutuante"
      href={href(FRASE_GERAL)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      onClick={() => trackEvent("contact_click", { method: "whatsapp", link_location: "botao_flutuante" })}
    >
      <svg><use href="#i-zap" /></svg>
    </a>
  );
}

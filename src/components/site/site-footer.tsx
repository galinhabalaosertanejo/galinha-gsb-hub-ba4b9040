import { Link } from "@tanstack/react-router";
import { CookieBanner, reverCookies } from "@/components/site/cookie-banner";
import { useWhatsapp } from "@/components/site/page-kit";
import { FRASE_GERAL } from "@/lib/compra";
import { CRIATORIO, telefoneCurto } from "@/lib/criatorio";

// Trazido do pacote "Site GSB BH Criatório" com os mesmos textos e classes
// (estilo em styles/criatorio.css).

export function SiteFooter() {
  const { settings, href } = useWhatsapp();
  const telefone = telefoneCurto(settings.whatsapp);
  return (
    <>
    <footer className="rodape">
      <div className="wrap">
        <div className="grade">
          <div>
            <Link to="/" className="marca">
              <img src="/criatorio/logo.webp" alt="" width={48} height={48} loading="lazy" />
              <span><b>Galinha GSB</b><small>Sertanejo Balão</small></span>
            </Link>
            <p style={{ marginTop: "16px", maxWidth: "36ch" }}>Criação e seleção da Galinha Sertaneja Balão em Esmeraldas, Minas Gerais, desde agosto de 2023.</p>
            <p style={{ marginTop: "10px", maxWidth: "36ch" }}>Site mantido pelo GSB BH Criatório, responsável pelo conteúdo, pelo funcionamento e pelas vendas aqui anunciadas.</p>
          </div>
          <div>
            <h4>Site</h4>
            <ul>
              <li><Link to="/">Início</Link></li>
              <li><Link to="/sobre">Institucional</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><a href="/guia-completo-galinha-gsb-sertaneja-balao.pdf" target="_blank" rel="noopener">Guia da Galinha GSB em PDF<span style={{ display: "block", fontSize: "13px", opacity: 0.8 }}>Grátis e aberto a todos: clique para ler</span></a></li>
              <li><Link to="/catalogo">Loja</Link></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link to="/privacidade" hash="responsavel">Quem responde pelo site</Link></li>
              <li><Link to="/privacidade" hash="lgpd">Privacidade e LGPD</Link></li>
              <li><Link to="/privacidade" hash="cookies">Cookies</Link></li>
              <li><Link to="/privacidade" hash="bem-estar">Bem-estar animal</Link></li>
              <li><Link to="/privacidade" hash="ibama">IBAMA e sanidade</Link></li>
              <li><a href="#" onClick={reverCookies}>Preferências de cookies</a></li>
            </ul>
          </div>
          <div>
            <h4>Contato</h4>
            <ul>
              <li><a href={href(FRASE_GERAL)} target="_blank" rel="noopener noreferrer">{telefone}</a></li>
              <li><a href={CRIATORIO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> · <a href={CRIATORIO.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a></li>
              <li>Alameda da Fazendinha, 122, B7 · Condomínio Nossa Fazenda · Esmeraldas, MG · CEP 32809-234</li>
            </ul>
          </div>
        </div>
        <div className="base">
          <span>© <span>{new Date().getFullYear()}</span> GSB BH Criatório · <span className="pendente">CPF/CNPJ do responsável a completar</span></span>
          <span>Aves domésticas (Gallus gallus domesticus). Não comercializamos fauna silvestre.</span>
        </div>
      </div>
    </footer>
    <CookieBanner />
    </>
  );
}

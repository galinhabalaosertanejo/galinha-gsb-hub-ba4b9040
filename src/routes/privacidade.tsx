import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { SiteLayout } from "@/components/site/site-layout";
import { reverCookies } from "@/components/site/cookie-banner";
import { useWhatsapp } from "@/components/site/page-kit";
import { Palavras } from "@/components/criatorio/pagina-topo";
import { Penas } from "@/components/criatorio/penas";

// Trazido do pacote "Site GSB BH Criatório" com os mesmos textos e classes
// (estilo em styles/criatorio.css).
// Os campos com a classe "pendente" precisam ser preenchidos pelo criatório.

const TITULO = "LGPD e Privacidade | GSB BH Criatório";
const DESCRICAO =
  "Responsável pelo site, privacidade e LGPD, cookies, bem-estar animal, preservação da raça, IBAMA e defesa sanitária no GSB BH Criatório.";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacidade,
});

function Privacidade() {
  const { href } = useWhatsapp();
  return (
    <SiteLayout pacote>
      <section className="pagina-topo">
        <Penas leve />
        <div className="wrap">
          <span className="eyebrow">Leis, privacidade e responsabilidade</span>
          <h1><Palavras texto="Criação dentro da lei," destaque="em linguagem simples." /></h1>
          <p className="lead">Como tratamos seus dados pessoais (LGPD), como cuidamos das aves (bem-estar e preservação) e o que diz a legislação ambiental e sanitária sobre a criação da GSB.</p>
        </div>
      </section>
      <section className="secao" style={{ paddingTop: "60px" }}>
        <div className="wrap legal">
          <nav className="indice" aria-label="Índice da página">
            <a href="#responsavel">Quem responde pelo site</a>
            <a href="#lgpd">Privacidade e LGPD</a>
            <a href="#direitos">Seus direitos</a>
            <a href="#cookies">Cookies</a>
            <a href="#bem-estar">Bem-estar animal</a>
            <a href="#preservacao">Preservação da raça</a>
            <a href="#ibama">IBAMA e fauna silvestre</a>
            <a href="#sanidade">Defesa sanitária</a>
            <a href="#contato-legal">Contato do encarregado</a>
          </nav>
          <div className="doc">
            <p className="nota">Texto-modelo para apresentação. Antes de publicar, validar com assessoria jurídica e completar os campos destacados (razão social, CPF/CNPJ, e-mail do encarregado e cadastro no serviço veterinário estadual).</p>
            <section id="responsavel">
              <span className="eyebrow">Decreto nº 7.962/2013</span>
              <h2>Quem responde pelo site</h2>
              <p>Este site é mantido pelo <b>GSB BH Criatório</b>, <span className="pendente">razão social a completar</span>, <span className="pendente">CPF/CNPJ a completar</span>, Alameda da Fazendinha, 122, B7, Condomínio Nossa Fazenda, Esmeraldas, MG, CEP 32809-234. O criatório, sob a responsabilidade de Renato César Soares, responde pelo conteúdo, pelo funcionamento do site e pelas vendas aqui anunciadas.</p>
              <p>Os ovos, os pintinhos e as aves anunciados saem do plantel do GSB BH Criatório.</p>
            </section>
            <section id="lgpd">
              <span className="eyebrow">Lei nº 13.709/2018</span>
              <h2>Privacidade e LGPD</h2>
              <p>O controlador dos dados é o <b>GSB BH Criatório</b>, <span className="pendente">razão social e CPF/CNPJ a completar</span>, Alameda da Fazendinha, 122, B7, Condomínio Nossa Fazenda, Esmeraldas, MG, CEP 32809-234. Tratamos apenas os dados necessários para responder contatos, organizar reservas e manter o site funcionando com segurança.</p>
              <h3>Quais dados, para quê e com qual base legal</h3>
              <div className="base-legal">
                <div>
                  <b>Nome, telefone e mensagem</b>
                  <span>Responder dúvidas e organizar a reserva enviada pelo WhatsApp.</span>
                  <small>Art. 7º, V: procedimentos preliminares de contrato</small>
                </div>
                <div>
                  <b>E-mail (opcional)</b>
                  <span>Retorno quando você preferir esse canal.</span>
                  <small>Art. 7º, I: consentimento</small>
                </div>
                <div>
                  <b>Cookies de publicidade e métricas</b>
                  <span>Exibir anúncios do Google AdSense e contar visitas, só com sua autorização.</span>
                  <small>Art. 7º, I: consentimento</small>
                </div>
                <div>
                  <b>Registros técnicos de acesso</b>
                  <span>Segurança do site e prevenção de fraude.</span>
                  <small>Art. 7º, IX: legítimo interesse · Marco Civil, art. 15</small>
                </div>
                <div>
                  <b>Contagem de cliques no WhatsApp</b>
                  <span>Saber quantas vezes os botões do WhatsApp são usados e em quais páginas. Sem cookies e sem guardar IP, nome ou telefone: só um código embaralhado que muda todo dia.</span>
                  <small>Art. 7º, IX: legítimo interesse</small>
                </div>
                <div>
                  <b>Dados de venda</b>
                  <span>Emissão de documentos fiscais e sanitários exigidos por lei.</span>
                  <small>Art. 7º, II: obrigação legal</small>
                </div>
                <div>
                  <b>Crianças e adolescentes</b>
                  <span>Compras e reservas são feitas somente por maiores de 18 anos.</span>
                  <small>Art. 14</small>
                </div>
              </div>
              <h3>Com quem compartilhamos</h3>
              <ul>
                <li><b>WhatsApp (Meta)</b>: quando você clica em reservar ou falar com o criatório, a conversa acontece no aplicativo, sob a política dele.</li>
                <li><b>Google (AdSense e métricas)</b>: somente se você autorizar no aviso de cookies.</li>
                <li><b>Provedor de hospedagem</b>: armazena registros técnicos de acesso.</li>
                <li><b>Prestadores de serviço</b>: quem ajuda a operar o site e o atendimento em nome do criatório, sob contrato e seguindo as instruções dele (LGPD, art. 39).</li>
              </ul>
              <p>Alguns desses serviços processam dados fora do Brasil. A transferência internacional segue o art. 33 da LGPD, com cláusulas contratuais dos próprios fornecedores. Não vendemos dados pessoais.</p>
              <h3>Guarda e segurança</h3>
              <p>Mensagens de reserva ficam no WhatsApp do criatório pelo tempo necessário para concluir o atendimento. Registros de acesso são guardados por 6 meses, como exige o Marco Civil da Internet (Lei nº 12.965/2014, art. 15). Adotamos medidas técnicas e administrativas de segurança (LGPD, art. 46) e comunicamos incidentes relevantes à ANPD e aos titulares (art. 48).</p>
            </section>
            <section id="direitos">
              <span className="eyebrow">LGPD, art. 18</span>
              <h2>Seus direitos</h2>
              <ul>
                <li>Confirmar se tratamos seus dados e acessá-los.</li>
                <li>Corrigir dados incompletos, inexatos ou desatualizados.</li>
                <li>Pedir anonimização, bloqueio ou eliminação de dados desnecessários.</li>
                <li>Pedir a portabilidade dos dados a outro fornecedor.</li>
                <li>Saber com quem compartilhamos seus dados.</li>
                <li>Revogar o consentimento a qualquer momento, inclusive o de cookies.</li>
              </ul>
              <p>Respondemos em até 15 dias. Se não ficar satisfeito, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD) em gov.br/anpd.</p>
            </section>
            <section id="cookies">
              <span className="eyebrow">Consentimento</span>
              <h2>Cookies</h2>
              <table className="tabela">
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Para que serve</th>
                    <th>Precisa de autorização?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Essenciais</td>
                    <td>Lembrar suas escolhas de cookies e da câmera lenta.</td>
                    <td>Não</td>
                  </tr>
                  <tr>
                    <td>Métricas</td>
                    <td>Contar visitas e páginas mais lidas, de forma agregada.</td>
                    <td>Sim</td>
                  </tr>
                  <tr>
                    <td>Publicidade</td>
                    <td>Anúncios do Google AdSense, que podem usar cookies próprios.</td>
                    <td>Sim</td>
                  </tr>
                </tbody>
              </table>
              <p><a href="#" onClick={reverCookies} className="btn mata" style={{ marginTop: "6px" }}>Rever minhas escolhas</a></p>
            </section>
            <section id="bem-estar">
              <span className="eyebrow">CF, art. 225 · Lei nº 9.605/1998</span>
              <h2>Bem-estar animal</h2>
              <p>A Constituição Federal (art. 225, §1º, VII) proíbe práticas que submetam animais à crueldade, e a Lei de Crimes Ambientais (Lei nº 9.605/1998, art. 32) considera crime praticar abuso ou maus-tratos contra animais domésticos ou domesticados, com pena de detenção de três meses a um ano e multa. No plano administrativo, a infração está no Decreto nº 6.514/2008 (art. 29), e a Resolução CFMV nº 1.236/2018 define o que são maus-tratos.</p>
              <h3>O que isso significa no plantel</h3>
              <ul>
                <li>Baias amplas, com acesso à terra e ao verde, compatíveis com uma ave de grande porte.</li>
                <li>Água limpa, alimentação adequada a cada fase, sombra e abrigo contra chuva e predadores.</li>
                <li>Vacinação e atendimento com orientação de médico-veterinário.</li>
                <li>Transporte com ventilação, espaço e o menor tempo possível de viagem.</li>
                <li>Nenhuma ave é vendida doente nem para briga ou rinha, que são proibidas por lei.</li>
              </ul>
            </section>
            <section id="preservacao">
              <span className="eyebrow">Recurso genético brasileiro</span>
              <h2>Preservação da raça</h2>
              <p>A Sertaneja Balão é uma raça formada no sertão da Bahia, em Baixa Grande, adaptada ao clima e ao manejo do Nordeste. Conservar essa genética é parte do trabalho do criador.</p>
              <ul>
                <li>Seleção com foco em rusticidade, postura e padrão morfológico, e não só no tamanho.</li>
                <li>Identificação de baias e aves para planejar os cruzamentos e evitar cruzamentos aleatórios.</li>
                <li>Registro das linhagens e do histórico de cada lote.</li>
                <li>Nada de cruzamentos com outras raças vendidos como GSB pura.</li>
              </ul>
            </section>
            <section id="ibama">
              <span className="eyebrow">Lei nº 5.197/1967 · Lei nº 9.605/1998</span>
              <h2>IBAMA e fauna silvestre</h2>
              <p>O IBAMA autoriza e fiscaliza a criação e o comércio de <b>fauna silvestre</b>. A galinha (<i>Gallus gallus domesticus</i>) é espécie <b>doméstica</b>, listada como tal pelo próprio IBAMA (Portaria nº 93/1998), por isso a criação da GSB não depende de autorização do órgão.</p>
              <h3>Nosso compromisso com a fauna nativa</h3>
              <ul>
                <li>Não capturamos, criamos nem comercializamos animais silvestres.</li>
                <li>Protegemos o galinheiro com tela, cercamento e recolhimento noturno, sem matar predadores nativos como gambás, gaviões e corujas. Matar animal silvestre sem autorização é crime (Lei nº 9.605/1998, art. 29).</li>
                <li>Não usamos venenos ou armadilhas que atinjam animais silvestres.</li>
              </ul>
            </section>
            <section id="sanidade">
              <span className="eyebrow">MAPA · Serviço veterinário estadual</span>
              <h2>Defesa sanitária</h2>
              <p>A saúde das aves segue o Programa Nacional de Sanidade Avícola (PNSA), do Ministério da Agricultura e Pecuária, executado nos estados pelo serviço veterinário oficial. Em Minas Gerais, esse papel é do Instituto Mineiro de Agropecuária (IMA).</p>
              <ul>
                <li>Plantel cadastrado no serviço veterinário estadual: <span className="pendente">número de cadastro a completar</span>.</li>
                <li>Trânsito de aves e ovos férteis com Guia de Trânsito Animal (GTA) sempre que exigida.</li>
                <li>Isolamento de aves doentes ou recém-chegadas em espaços reservados.</li>
                <li>Suspeita de doenças de notificação obrigatória, como influenza aviária e doença de Newcastle, é comunicada imediatamente ao serviço veterinário oficial.</li>
              </ul>
            </section>
            <section id="contato-legal">
              <span className="eyebrow">Encarregado de dados (art. 41)</span>
              <h2>Contato do encarregado</h2>
              <p>Para exercer seus direitos ou tirar dúvidas sobre privacidade, bem-estar ou documentação sanitária, fale com o <b>GSB BH Criatório</b> pelo e-mail <span className="pendente">e-mail do encarregado a completar</span> ou pelo WhatsApp <a href={href()} target="_blank" rel="noopener noreferrer">(31) 98881-8555</a>.</p>
              <p style={{ fontSize: "14px", color: "var(--tinta-3)" } as CSSProperties}>Última atualização: novembro de 2026.</p>
            </section>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalMoldura } from "@/components/site/legal-page";
import { reverCookies } from "@/components/site/cookie-banner";
import { useWhatsapp } from "@/components/site/page-kit";
import { CRIATORIO } from "@/lib/criatorio";

// LGPD — textos do pacote "Site GSB BH Criatório", ajustados ao que este site
// faz de verdade (contas, comentários, carrinho no navegador). Os campos que o
// pacote deixou "a completar" (razão social, CPF/CNPJ e cadastro no serviço
// veterinário) não aparecem aqui: incluir quando o criatório informar.

const TITULO = "LGPD e Privacidade | GSB BH Criatório — Galinha GSB";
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

const INDICE = [
  { id: "responsavel", label: "Quem responde pelo site" },
  { id: "lgpd", label: "Privacidade e LGPD" },
  { id: "direitos", label: "Seus direitos" },
  { id: "cookies", label: "Cookies" },
  { id: "bem-estar", label: "Bem-estar animal" },
  { id: "preservacao", label: "Preservação da raça" },
  { id: "ibama", label: "IBAMA e fauna silvestre" },
  { id: "sanidade", label: "Defesa sanitária" },
  { id: "contato-legal", label: "Contato sobre dados" },
];

const BASES = [
  { d: "Nome, telefone e mensagem", p: "Responder dúvidas e organizar a reserva enviada pelo WhatsApp.", b: "Art. 7º, V: procedimentos preliminares de contrato" },
  { d: "E-mail (opcional)", p: "Retorno quando você preferir esse canal.", b: "Art. 7º, I: consentimento" },
  { d: "Conta, comentários e avaliações", p: "Manter sua conta e publicar o que você escrever no site.", b: "Art. 7º, V: execução do serviço que você pediu" },
  { d: "Cookies de publicidade e métricas", p: "Exibir anúncios do Google AdSense e contar visitas, só com sua autorização.", b: "Art. 7º, I: consentimento" },
  { d: "Registros técnicos de acesso", p: "Segurança do site e prevenção de fraude.", b: "Art. 7º, IX: legítimo interesse" },
  { d: "Dados de venda", p: "Emissão de documentos fiscais e sanitários exigidos por lei.", b: "Art. 7º, II: obrigação legal" },
  { d: "Crianças e adolescentes", p: "Compras e reservas são feitas somente por maiores de 18 anos.", b: "Art. 14" },
];

function Privacidade() {
  const { settings, href } = useWhatsapp();
  return (
    <LegalMoldura
      atual="/privacidade"
      titulo="Criação dentro da lei,"
      destaque="em linguagem simples."
      intro="Como tratamos seus dados pessoais (LGPD), como cuidamos das aves (bem-estar e preservação) e o que diz a legislação ambiental e sanitária sobre a criação da GSB."
      indice={INDICE}
    >
      <section id="responsavel">
        <span className="eyebrow">Decreto nº 7.962/2013</span>
        <h2>Quem responde pelo site</h2>
        <p>
          Este site é mantido pelo <b>{CRIATORIO.nome}</b>, {CRIATORIO.endereco}. O criatório, sob a responsabilidade de{" "}
          {CRIATORIO.responsavel}, responde pelo conteúdo, pelo funcionamento do site e pelas vendas aqui anunciadas.
        </p>
        <p>Os ovos, os pintinhos e as aves anunciados saem do plantel do GSB BH Criatório.</p>
      </section>

      <section id="lgpd">
        <span className="eyebrow">Lei nº 13.709/2018</span>
        <h2>Privacidade e LGPD</h2>
        <p>
          O controlador dos dados é o <b>{CRIATORIO.nome}</b>. Tratamos apenas os dados necessários para responder contatos,
          organizar reservas e manter o site funcionando com segurança.
        </p>
        <h3>Quais dados, para quê e com qual base legal</h3>
        <div className="base-legal">
          {BASES.map((x) => (
            <div key={x.d}><b>{x.d}</b><span>{x.p}</span><small>{x.b}</small></div>
          ))}
        </div>
        <h3>Com quem compartilhamos</h3>
        <ul>
          <li><b>WhatsApp (Meta)</b>: quando você clica em reservar ou falar com o criatório, a conversa acontece no aplicativo, sob a política dele.</li>
          <li><b>Google (AdSense e métricas)</b>: cookies somente se você autorizar no aviso de cookies.</li>
          <li><b>Hospedagem e banco de dados</b>: guardam o conteúdo do site, as contas e os registros técnicos de acesso.</li>
          <li><b>Prestadores de serviço</b>: quem ajuda a operar o site e o atendimento em nome do criatório, seguindo as instruções dele (LGPD, art. 39).</li>
        </ul>
        <p>Alguns desses serviços processam dados fora do Brasil, conforme o art. 33 da LGPD. Não vendemos dados pessoais.</p>
        <h3>Guarda e segurança</h3>
        <p>
          Mensagens de reserva ficam no WhatsApp do criatório pelo tempo necessário para concluir o atendimento. Comentários e
          avaliações ficam no site enquanto a página existir ou até você pedir a exclusão. A lista de reserva, os favoritos e o tema
          claro ou escuro ficam só no seu navegador. Adotamos medidas técnicas e administrativas de segurança (LGPD, art. 46) e
          comunicamos incidentes relevantes à ANPD e aos titulares (art. 48).
        </p>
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
        <p>
          Respondemos em até 15 dias. Se não ficar satisfeito, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD)
          em gov.br/anpd.
        </p>
      </section>

      <section id="cookies">
        <span className="eyebrow">Consentimento</span>
        <h2>Cookies</h2>
        <table className="tabela">
          <thead><tr><th>Tipo</th><th>Para que serve</th><th>Precisa de autorização?</th></tr></thead>
          <tbody>
            <tr><td>Essenciais</td><td>Lembrar sua lista de reserva, favoritos, tema, login e a escolha de cookies.</td><td>Não</td></tr>
            <tr><td>Métricas</td><td>Contar visitas e páginas mais lidas, de forma agregada.</td><td>Sim</td></tr>
            <tr><td>Publicidade</td><td>Anúncios do Google AdSense, que podem usar cookies próprios.</td><td>Sim</td></tr>
          </tbody>
        </table>
        <p>
          Enquanto você não escolher, ou se recusar, as ferramentas do Google funcionam sem gravar cookies no seu navegador. Veja os
          detalhes no <Link to="/cookies" style={{ textDecoration: "underline" }}>Aviso de Cookies</Link>.
        </p>
        <p>
          <button type="button" className="btn mata" onClick={reverCookies}>Rever minhas escolhas</button>
        </p>
      </section>

      <section id="bem-estar">
        <span className="eyebrow">CF, art. 225 · Lei nº 9.605/1998</span>
        <h2>Bem-estar animal</h2>
        <p>
          A Constituição Federal (art. 225, §1º, VII) proíbe práticas que submetam animais à crueldade, e a Lei de Crimes Ambientais
          (Lei nº 9.605/1998, art. 32) considera crime praticar abuso ou maus-tratos contra animais domésticos ou domesticados, com
          pena de detenção de três meses a um ano e multa. No plano administrativo, a infração está no Decreto nº 6.514/2008 (art.
          29), e a Resolução CFMV nº 1.236/2018 define o que são maus-tratos.
        </p>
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
        <p>
          A Sertaneja Balão é uma raça formada no sertão da Bahia, em Baixa Grande, adaptada ao clima e ao manejo do Nordeste.
          Conservar essa genética é parte do trabalho do criador.
        </p>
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
        <p>
          O IBAMA autoriza e fiscaliza a criação e o comércio de <b>fauna silvestre</b>. A galinha (<i>Gallus gallus domesticus</i>) é
          espécie <b>doméstica</b>, listada como tal pelo próprio IBAMA (Portaria nº 93/1998), por isso a criação da GSB não depende
          de autorização do órgão.
        </p>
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
        <p>
          A saúde das aves segue o Programa Nacional de Sanidade Avícola (PNSA), do Ministério da Agricultura e Pecuária, executado nos
          estados pelo serviço veterinário oficial. Em Minas Gerais, esse papel é do Instituto Mineiro de Agropecuária (IMA).
        </p>
        <ul>
          <li>Trânsito de aves e ovos férteis com Guia de Trânsito Animal (GTA) sempre que exigida.</li>
          <li>Isolamento de aves doentes ou recém-chegadas em espaços reservados.</li>
          <li>Suspeita de doenças de notificação obrigatória, como influenza aviária e doença de Newcastle, é comunicada imediatamente ao serviço veterinário oficial.</li>
        </ul>
      </section>

      <section id="contato-legal">
        <span className="eyebrow">LGPD, art. 41</span>
        <h2>Contato sobre dados</h2>
        <p>
          Para exercer seus direitos ou tirar dúvidas sobre privacidade, bem-estar ou documentação sanitária, fale com o{" "}
          <b>{CRIATORIO.nome}</b>
          {settings.email && (
            <>
              {" "}pelo e-mail <a href={`mailto:${settings.email}`} style={{ textDecoration: "underline" }}>{settings.email}</a> ou
            </>
          )}{" "}
          pelo WhatsApp{" "}
          <a href={href("Olá! Tenho uma dúvida sobre privacidade e meus dados.")} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
            {settings.whatsapp}
          </a>
          .
        </p>
        <p style={{ fontSize: 14, color: "var(--tinta-3)" }}>Última atualização: dezembro de 2026.</p>
      </section>
    </LegalMoldura>
  );
}

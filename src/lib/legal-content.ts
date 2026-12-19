/** Textos das páginas legais — específicos ao site Galinha GSB. */
export interface LegalDoc {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
}

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  termos: {
    slug: "/termos",
    title: "Termos de Uso",
    description: "Condições de uso do site Galinha GSB — portal sobre a raça Sertanejo Balão.",
    intro:
      "Ao acessar e utilizar o site Galinha GSB (galinhagsb.com.br), você concorda com as condições descritas abaixo. Caso não concorde com algum item, pedimos que não utilize o site.",
    sections: [
      {
        heading: "1. O que é este site",
        body: "O Galinha GSB é um portal informativo sobre a raça Sertanejo Balão (GSB) e um espaço de venda direta de ovos férteis, pintinhos, galinhas e reprodutores do plantel do GSB BH Criatório, de Renato César Soares, em Esmeraldas, MG. O conteúdo inclui artigos sobre manejo, nutrição, genética e história da raça, além de um catálogo de animais disponíveis para aquisição.",
      },
      {
        heading: "2. Natureza dos produtos",
        body: "Ovos férteis são produtos biológicos. A taxa de eclosão varia conforme as condições de incubação, transporte e manejo realizados pelo comprador. Não garantimos índices mínimos de eclosão após a entrega dos ovos. Aves vivas estão sujeitas à variabilidade natural da criação. Qualquer condição específica deve ser tratada diretamente no contato antes da compra.",
      },
      {
        heading: "3. Como funcionam as negociações",
        body: "As negociações são conduzidas diretamente via WhatsApp (+55 31 98881-8555) ou pelo formulário de contato do site. Preços, disponibilidade e condições de envio são definidos no momento do contato e podem mudar sem aviso prévio. O fechamento de uma compra só ocorre após confirmação expressa de ambas as partes pelo canal de comunicação.",
      },
      {
        heading: "4. Responsabilidades do usuário",
        body: "Você se compromete a usar o site de forma lícita: não tentar burlar mecanismos de segurança, não publicar comentários ou avaliações ofensivas, e não reproduzir textos, fotos ou vídeos do site sem autorização prévia do responsável.",
      },
      {
        heading: "5. Conteúdo de terceiros e links afiliados",
        body: "O site pode exibir anúncios do Google AdSense e links de afiliados para produtos de terceiros. O Galinha GSB não se responsabiliza por práticas, preços, prazos ou políticas desses parceiros. As recomendações de produtos refletem a experiência do criador com a raça GSB e não são influenciadas pelo recebimento de comissões.",
      },
      {
        heading: "6. Propriedade intelectual",
        body: "Textos, fotografias, vídeos e demais conteúdos publicados no site são de autoria própria, salvo quando indicado de outra forma. É proibida a reprodução total ou parcial sem autorização por escrito do GSB BH Criatório.",
      },
      {
        heading: "7. Alterações",
        body: "Estes termos podem ser atualizados sempre que necessário. A versão vigente é a publicada nesta página, com data de última atualização indicada no rodapé.",
      },
    ],
  },

  cookies: {
    slug: "/cookies",
    title: "Aviso de Cookies e LGPD",
    description: "Quais cookies o site Galinha GSB utiliza, para que servem e como você pode gerenciá-los.",
    intro:
      "O site Galinha GSB utiliza cookies — pequenos arquivos de texto armazenados no seu navegador — para que o site funcione corretamente, para lembrar suas preferências e para mensurar audiência e anúncios. Esta página explica cada tipo de cookie usado e como você pode controlá-los.",
    sections: [
      {
        heading: "1. Cookies essenciais",
        body: "São necessários para o funcionamento básico do site e não podem ser desativados sem comprometer a experiência. Exemplos: manter os itens no carrinho de compras entre visitas, salvar sua lista de favoritos, manter a sessão ativa quando você faz login e lembrar sua preferência de tema claro ou escuro. Esses dados ficam armazenados no seu navegador (localStorage/sessionStorage) e não são transmitidos a servidores externos.",
      },
      {
        heading: "2. Cookies de análise de audiência",
        body: "Usamos ferramentas de análise para entender como os visitantes navegam pelo site — quais páginas são mais acessadas, de onde vêm os usuários e quanto tempo permanecem em cada seção. Esses dados são processados de forma agregada e anonimizada, sem identificar visitantes individualmente. A ferramenta pode incluir o Google Analytics.",
      },
      {
        heading: "3. Cookies de publicidade (Google AdSense e DoubleClick)",
        body: "O site poderá exibir anúncios por meio do Google AdSense. O Google utiliza o cookie DART (também chamado de cookie DoubleClick) para veicular anúncios personalizados com base nas suas visitas a este e a outros sites. Esse cookie não coleta informações pessoalmente identificáveis — age com base no histórico de navegação para exibir anúncios mais relevantes ao seu perfil.",
      },
      {
        heading: "4. Como gerenciar seus cookies",
        body: "Você pode bloquear ou apagar cookies a qualquer momento nas configurações do seu navegador. Para desativar especificamente a publicidade personalizada do Google, acesse adssettings.google.com. Para opt-out de cookies de redes de publicidade de terceiros, acesse aboutads.info/choices. Lembre-se: desativar cookies essenciais pode impedir o funcionamento do carrinho, dos favoritos e do login.",
      },
      {
        heading: "5. Consentimento e seus direitos (LGPD)",
        body: "Na sua primeira visita, o aviso de cookies permite aceitar ou recusar os cookies de análise (Google Analytics) e de publicidade (Google AdSense). Enquanto você não escolher, ou se recusar, essas ferramentas funcionam sem gravar cookies no seu navegador, apenas com sinais anônimos. Você pode mudar de ideia a qualquer momento apagando os cookies e os dados do site no seu navegador — o aviso aparecerá novamente. Para dúvidas ou solicitações relacionadas a dados pessoais, entre em contato pelo e-mail galinhabalaosertanejo@gmail.com.",
      },
    ],
  },

  afiliados: {
    slug: "/afiliados",
    title: "Divulgação de Links Afiliados",
    description: "Como o site Galinha GSB usa links afiliados e como isso afeta (ou não) nossas recomendações.",
    intro:
      "O site Galinha GSB pode conter links de afiliados para produtos e serviços de terceiros. Esta página explica como funcionam esses links e garante que nossas recomendações são independentes de qualquer relação comercial.",
    sections: [
      {
        heading: "1. O que são links afiliados",
        body: "Links afiliados são endereços rastreáveis que, quando você clica e realiza uma compra no site parceiro, podem gerar uma pequena comissão para o Galinha GSB. Esse valor é pago pelo parceiro e não acrescenta nenhum custo ao preço que você pagaria sem o link.",
      },
      {
        heading: "2. O que recomendamos e por quê",
        body: "As recomendações publicadas no Galinha GSB — sejam rações, incubadoras, equipamentos de manejo ou insumos para criação de aves — refletem a experiência prática do GSB BH Criatório com a criação da raça GSB. A existência ou não de comissão não determina se um produto aparece no site: só recomendamos o que usamos ou avaliamos como útil para criadores da raça.",
      },
      {
        heading: "3. Transparência editorial",
        body: "Quando um artigo ou indicação inclui links afiliados, isso é informado no próprio conteúdo. Nossa opinião sobre um produto não muda pelo fato de recebermos comissão — se algo não nos agrada, não aparece como recomendação, independentemente de acordos comerciais.",
      },
      {
        heading: "4. Responsabilidade pela compra",
        body: "A compra é realizada diretamente no site do parceiro, sob os termos, prazos, políticas de devolução e garantias dele. O Galinha GSB não participa da transação e não se responsabiliza por cobranças, entregas, qualidade do produto ou atendimento pós-venda do parceiro.",
      },
    ],
  },

  "politica-editorial": {
    slug: "/politica-editorial",
    title: "Política Editorial",
    description:
      "Como o Galinha GSB produz, revisa e corrige os artigos e o Guia sobre a raça Sertanejo Balão — quem escreve, fontes, números, imagens e publicidade.",
    intro:
      "Esta política explica como são produzidos os conteúdos do Galinha GSB (galinhagsb.com.br): os artigos do blog, o Guia da GSB e os textos do catálogo. Ela vale para tudo o que publicamos e existe para que você saiba de onde vem cada informação e como pedir uma correção.",
    sections: [
      {
        heading: "1. Quem escreve",
        body: "Os conteúdos são publicados pelo GSB BH Criatório, de Renato César Soares, responsável pelo plantel e pelo site. Cada artigo é assinado pelo criatório, e a página do autor (galinhagsb.com.br/autor/gsb-bh-criatorio) reúne todos os textos publicados.",
      },
      {
        heading: "2. Como os conteúdos são produzidos",
        body: "Os textos partem da experiência prática com o próprio plantel e são complementados por materiais técnicos de avicultura sempre que o tema exige. Procuramos priorizar informações verificáveis e deixar claro quando algo é observação de criador, e não resultado de pesquisa. Relatos de experiência são apresentados como relatos — não como recomendação técnica universal.",
      },
      {
        heading: "3. Números, estimativas e fontes",
        body: "Índices como produção de ovos, fertilidade, eclosão, peso e custos variam muito de um plantel para outro. Quando um texto trouxer números, eles devem vir com contexto: se são estimativas, médias citadas por criadores, dados de uma fonte técnica ou medições feitas no plantel. Estamos revisando os artigos mais antigos para que cumpram esta regra.",
      },
      {
        heading: "4. Saúde animal e orientação profissional",
        body: "O conteúdo do site é informativo e não substitui a avaliação de um médico-veterinário ou zootecnista. Em casos de doença, vacinação, uso de medicamentos ou qualquer sinal de alerta no plantel, procure um profissional. Os textos sobre sanidade indicam isso sempre que o assunto exige.",
      },
      {
        heading: "5. Revisão e atualização",
        body: "Os artigos são revisados quando surgem informações relevantes ou mais atuais. Mudanças importantes de conteúdo — como a troca de um número ou de uma recomendação — passam a constar no próprio texto atualizado.",
      },
      {
        heading: "6. Como pedir uma correção",
        body: "Encontrou um erro, uma informação desatualizada ou algo que precisa de fonte? Avise pela página de contato (galinhagsb.com.br/contato) ou pelo e-mail galinhabalaosertanejo@gmail.com, indicando o endereço da página e o trecho. Os pedidos são analisados e, quando procedentes, o conteúdo é corrigido.",
      },
      {
        heading: "7. Imagens",
        body: "Fotos apresentadas como registro do plantel devem ser reais. Algumas imagens do site são ilustrativas — produzidas com ferramentas digitais, inclusive de inteligência artificial — e servem apenas para ilustrar o tema do texto; elas não são apresentadas como fotografias das aves do criatório.",
      },
      {
        heading: "8. Publicidade, links afiliados e conteúdo comercial",
        body: "O site se mantém com anúncios do Google AdSense, com links afiliados e com a venda de ovos férteis e aves do próprio plantel. Anunciantes não escolhem nem revisam os conteúdos. Links afiliados e conteúdos comerciais são identificados como tal — veja as páginas de Publicidade e de Divulgação de Links Afiliados. O catálogo apresenta apenas animais do próprio plantel.",
      },
      {
        heading: "9. Alterações nesta política",
        body: "Esta política pode ser atualizada para refletir mudanças na forma de produzir os conteúdos. A versão em vigor é sempre a publicada nesta página. Última atualização: 19 de dezembro de 2026.",
      },
    ],
  },
  publicidade: {
    slug: "/publicidade",
    title: "Anúncios e Google AdSense",
    description: "Como o Google AdSense funciona no site Galinha GSB e como você pode controlar os anúncios que vê.",
    intro:
      "O site Galinha GSB (galinhagsb.com.br) poderá utilizar o Google AdSense para exibir anúncios. Esta página explica como o AdSense funciona, quais dados ele coleta e como você pode gerenciar ou desativar a publicidade personalizada.",
    sections: [
      {
        heading: "1. Como o Google AdSense funciona",
        body: "O Google AdSense é uma rede de publicidade que exibe anúncios relevantes para cada visitante com base no seu histórico de navegação e em informações de contexto da página. Os anúncios são selecionados automaticamente pelo Google — o Galinha GSB não escolhe quais marcas ou produtos aparecem.",
      },
      {
        heading: "2. O cookie DART e publicidade personalizada",
        body: "Para personalizar os anúncios, o Google utiliza o cookie DART (também chamado de cookie DoubleClick). Esse cookie registra visitas a sites que usam serviços do Google e usa esse histórico para exibir anúncios alinhados com os interesses do usuário. O cookie não coleta nome, e-mail ou outros dados pessoais identificáveis.",
      },
      {
        heading: "3. Como desativar a publicidade personalizada",
        body: "Se preferir não receber anúncios personalizados, você pode ajustar suas preferências em adssettings.google.com. Também é possível desativar cookies de redes de publicidade de terceiros em aboutads.info/choices. Desativar a personalização não elimina os anúncios — eles continuam aparecendo, porém de forma genérica.",
      },
      {
        heading: "4. Política de privacidade do Google",
        body: "O Google tem política de privacidade própria que rege o uso de dados pelo AdSense, Analytics e demais serviços. Você pode consultá-la em policies.google.com/privacy. O Galinha GSB não tem acesso aos dados individuais coletados pelo Google sobre os visitantes do site.",
      },
      {
        heading: "5. Conteúdo dos anúncios",
        body: "Não temos controle editorial sobre os anúncios exibidos pela rede do Google. Se você visualizar um anúncio inadequado ou enganoso, pode reportá-lo diretamente ao Google pelo ícone de informações (i) que aparece em cada anúncio.",
      },
    ],
  },
};

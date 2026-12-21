// Dados do responsável pelo site: GSB BH Criatório, de Renato César Soares.
// WhatsApp, Instagram, e-mail e endereço exibidos no topo, rodapé e contato vêm
// do painel (Configurações); aqui fica o que não existe lá.
export const CRIATORIO = {
  nome: "GSB BH Criatório",
  responsavel: "Renato César Soares",
  desde: "agosto de 2023",
  endereco: "Alameda da Fazendinha, 122, B7, Condomínio Nossa Fazenda, Esmeraldas, MG, CEP 32809-234",
  telefone: "(31) 98881-8555",
  telefoneE164: "+5531988818555",
  instagram: "https://www.instagram.com/gsb_bh_criatorio/",
  tiktok: "https://www.tiktok.com/@gsb.bh.criatorio",
} as const;

/** Dados estruturados (schema.org) do criatório e do responsável. */
export function criatorioJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#criatorio`,
        name: CRIATORIO.nome,
        description: "Criatório de Galinha Sertaneja Balão (GSB) em Esmeraldas, Minas Gerais",
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        image: `${siteUrl}/criatorio/visao-geral.jpg`,
        foundingDate: "2023-08",
        telephone: CRIATORIO.telefoneE164,
        founder: { "@id": `${siteUrl}/#renato` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Alameda da Fazendinha, 122, B7, Condomínio Nossa Fazenda",
          addressLocality: "Esmeraldas",
          addressRegion: "MG",
          postalCode: "32809-234",
          addressCountry: "BR",
        },
        sameAs: [CRIATORIO.instagram, CRIATORIO.tiktok],
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#renato`,
        name: CRIATORIO.responsavel,
        jobTitle: "Médico e criador de Galinha Sertaneja Balão",
        memberOf: { "@type": "Organization", name: "ABRASB" },
      },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Troca dos dados antigos que ainda estão gravados no banco            */
/* ------------------------------------------------------------------ */
//
// Contatos, fotos dos anúncios e autor dos artigos ficam no banco e foram
// cadastrados com os dados do responsável anterior. As funções abaixo trocam
// SOMENTE esses valores antigos, na leitura. Qualquer valor novo salvo no
// painel passa direto, então o painel continua mandando no site.

type Contatos = { whatsapp: string; whatsappLink: string; instagram: string; youtube: string; address: string };

const digitos = (s: string) => s.replace(/\D/g, "");
const WHATS_ANTIGO = "5531986250673";

export function contatosAtuais<T extends Contatos>(s: T): T {
  const novo = { ...s };
  if (digitos(s.whatsapp) === WHATS_ANTIGO) novo.whatsapp = "+55 31 98881-8555";
  if (digitos(s.whatsappLink).startsWith(WHATS_ANTIGO)) novo.whatsappLink = "https://wa.me/5531988818555";
  if (/galinhasertanejabalao/i.test(s.instagram)) novo.instagram = "@gsb_bh_criatorio";
  if (/@galinhasertanejobalao/i.test(s.youtube)) novo.youtube = "";
  if (/Rua dos Vicentinos, 175/i.test(s.address)) novo.address = CRIATORIO.endereco;
  return novo;
}

/** "+55 31 98881-8555" → "(31) 98881-8555", como no pacote. */
export function telefoneCurto(s: string): string {
  const m = digitos(s).match(/^(?:55)?(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : s;
}

type ItemPlantel = {
  /** Título do anúncio no painel e o nome mostrado na Loja. */
  titulo: string;
  nome: string;
  /** Filtro da página inicial. */
  grupo: string;
  alt: string;
  antiga: string; 
  foto: string;
  unidade: string;
  /** O preço do painel já inclui o envio. */
  freteIncluso?: boolean;
  texto: string;
  obs: string;
};

/** Fotos e textos do plantel do GSB BH, por anúncio (slug). */
export const PLANTEL: Record<string, ItemPlantel> = {
  "ovos-ferteis-duzia": {
    titulo: "Ovos Férteis Dúzia",
    nome: "Ovos férteis GSB",
    grupo: "ovos",
    alt: "Ovos férteis de galinha",
    antiga: "1787062197909-ovos_gsb",
    foto: "/produtos/ovos.webp",
    unidade: "dúzia",
    freteIncluso: true,
    texto: "Dúzia de ovos férteis do plantel do GSB BH, em embalagem para transporte.",
    obs: "Produto biológico: a taxa de eclosão varia com transporte, armazenamento, temperatura, umidade e manejo da chocadeira.",
  },
  "pintinho-gsb": {
    titulo: "Pintinho GSB",
    nome: "Pintinho GSB",
    grupo: "pintinhos",
    alt: "Pintinhos GSB",
    antiga: "1787062284888-pintinho_gsb",
    foto: "/produtos/pintinho.webp",
    unidade: "unidade",
    texto: "Pintinhos nascidos no GSB BH, com orientação de aquecimento: 32 a 35 °C na primeira semana, caindo semana a semana.",
    obs: "Retirada ou envio combinados com o criatório, respeitando a documentação sanitária exigida para o trânsito.",
  },
  "galo-gsb": {
    titulo: "Galo GSB",
    nome: "Galo GSB reprodutor",
    grupo: "reprodutores",
    alt: "Galo GSB de plumagem avermelhada",
    antiga: "1787062262224-galo_gsb",
    foto: "/produtos/galo.webp",
    unidade: "unidade",
    texto: "Macho selecionado no plantel do GSB BH, com lote e origem registrados.",
    obs: "Machos adultos da raça chegam a 6 a 8 kg; o desenvolvimento continua até 1 a 2 anos.",
  },
  "galinha-gsb": {
    titulo: "Galinha GSB",
    nome: "Galinha GSB",
    grupo: "galinhas",
    alt: "Galinha GSB de plumagem pintada",
    antiga: "1787061108613-galinha_gsb",
    foto: "/produtos/galinha.webp",
    unidade: "unidade",
    texto: "Fêmea do plantel do GSB BH para formação ou reforço de matrizes, com lote e origem registrados.",
    obs: "Fêmeas adultas ficam na faixa de 4 a 6 kg e põem de 160 a 260 ovos por ano em boas condições.",
  },
};

/** Ordem da Loja: a do pacote; anúncios novos vão para o fim. */
export function ordemDoPlantel(slug: string): number {
  const i = Object.keys(PLANTEL).indexOf(slug);
  return i < 0 ? Infinity : i;
}

/** Fotos do plantel que já foram a imagem principal dos produtos e ficaram
 *  gravadas no banco — também trocadas pela imagem atual de cada produto. */
const FOTOS_ANTERIORES: Record<string, string> = {
  "/criatorio/h-ovos.jpg": "ovos-ferteis-duzia",
  "/criatorio/ninhada-2023.jpg": "pintinho-gsb",
  "/criatorio/frango-agp.jpg": "galo-gsb",
  "/criatorio/franga-mestre.jpg": "galinha-gsb",
};

/** Troca a imagem gravada no anúncio (ilustração antiga ou foto anterior) pela imagem atual do produto. */
export function fotoAtual(url: string): string {
  const caminho = url.replace(/^https?:\/\/[^/]+/, "").split("?")[0];
  const anterior = FOTOS_ANTERIORES[caminho];
  if (anterior && PLANTEL[anterior]) return PLANTEL[anterior].foto;
  return Object.values(PLANTEL).find((p) => url.includes(p.antiga))?.foto ?? url;
}

/** Fotos do plantel preenchem o quadro; imagens recortadas aparecem inteiras. */
export const ehFotoDoPlantel = (url?: string) => !!url?.startsWith("/criatorio/");

const AUTOR_ANTIGO = /leonardo\s+reis/i;

export function autorAtual<T extends { name: string; avatar: string | null }>(autor: T): T {
  if (!AUTOR_ANTIGO.test(autor.name)) return autor;
  const novo = { ...autor, name: CRIATORIO.nome, avatar: "/logo.png" };
  if ("bio" in novo) Object.assign(novo, { bio: null });
  return novo;
}

/** Assinaturas e blocos "Sobre o autor" escritos dentro do texto dos artigos. */
export function textoAtual(html: string): string {
  if (!AUTOR_ANTIGO.test(html)) return html;
  return html
    .replace(
      /<strong>Leonardo Reis<\/strong> é criador de Galinha Sertaneja Balão[^.<]*\./g,
      `O <strong>${CRIATORIO.nome}</strong>, de ${CRIATORIO.responsavel}, cria e seleciona a Galinha Sertaneja Balão em Esmeraldas, Minas Gerais, desde ${CRIATORIO.desde}.`,
    )
    .replace(/<h1>Sobre o autor<\/h1>(?=<p>O <strong>GSB BH)/g, "<h1>Sobre o criatório</h1>")
    .replace(/Autor:(<\/strong>)? Leonardo Reis( — criador de Galinha Sertaneja Balão)?/g, `Responsável:$1 ${CRIATORIO.nome}`)
    .replace(/Leonardo Reis/g, CRIATORIO.nome);
}

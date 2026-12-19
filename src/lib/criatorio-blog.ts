import { chapterForPost, TEMA_CURTO } from "./guia-map";
import { plainText, truncate } from "./seo";

// Cartões do Blog como no pacote "Site GSB BH Criatório": foto, tema, tempo de
// leitura, data e ordem de cada artigo. Título e resumo vêm do painel. Artigo
// que não está na lista aparece primeiro, com a capa do painel.

type Cartao = { /** Início do arquivo da capa antiga no painel. */ capa: string; foto: string; tema: string; min: number; data: string };

const ARTIGOS: Record<string, Cartao> = {
  "como-saber-se-a-galinha-gsb-e-macho-ou-femea-guia-de-sexagem-dos-pintinhos-a-fase-adulta": { capa: "1792512487038", foto: "/criatorio/pintada.webp", tema: "Seleção", min: 31, data: "2026-09-29" },
  "como-proteger-a-galinha-gsb-de-predadores-guia-para-deixar-o-galinheiro-mais-seguro": { capa: "1790275212645", foto: "/criatorio/galinheiro.webp", tema: "Manejo", min: 34, data: "2026-09-24" },
  "como-chocar-ovos-ferteis-de-galinha-gsb-guia-completo-de-incubacao-e-ovoscopia": { capa: "1790171677126", foto: "/criatorio/chocadeira.webp", tema: "Reprodução", min: 28, data: "2026-09-23" },
  "como-receber-pintinhos-e-ovos-ferteis-com-seguranca-guia-de-transporte": { capa: "1789663955492", foto: "/criatorio/casal.webp", tema: "Reprodução", min: 24, data: "2026-09-17" },
  "posso-criar-galinha-gsb-no-quintal-de-casa-legislacao-e-regras-urbanas": { capa: "1789480497733", foto: "/criatorio/galinhas-lote.webp", tema: "Manejo", min: 19, data: "2026-09-15" },
  "calendario-de-vacinacao-para-pintinhos-e-galinhas-gsb": { capa: "1789339646041", foto: "/criatorio/branca.webp", tema: "Saúde", min: 14, data: "2026-09-13" },
  "quanto-custa-criar-galinha-gsb-guia-de-custos-mensais-e-retorno": { capa: "1788900692458", foto: "/criatorio/plantel-grupo.webp", tema: "Manejo", min: 12, data: "2026-09-08" },
  "quantos-ovos-a-galinha-gsb-poe-por-ano-producao-media-e-como-aumentar": { capa: "1788709496651", foto: "/criatorio/balanca-galinha.webp", tema: "Reprodução", min: 14, data: "2026-09-06" },
  "galinheiro-ideal-para-galinha-gsb-espaco-poleiro-e-ninho-na-medida-certa": { capa: "1788354174243", foto: "/criatorio/trio.webp", tema: "Manejo", min: 27, data: "2026-09-02" },
  "saude-da-galinha-gsb-doencas-mais-comuns-e-como-preveni-las": { capa: "1788276272921", foto: "/criatorio/frango.webp", tema: "Saúde", min: 22, data: "2026-09-01" },
  "como-e-o-crescimento-da-galinha-gsb-mes-a-mes": { capa: "1787839824633", foto: "/criatorio/pintinhos.webp", tema: "Pintinhos", min: 19, data: "2026-08-27" },
  "perguntas-frequentes-sobre-a-galinha-gsb": { capa: "1787662641807", foto: "/criatorio/trio.webp", tema: "Guia rápido", min: 18, data: "2026-08-25" },
  "caracteristicas-da-galinha-gsb-o-padrao-completo-da-raca-parte-por-parte": { capa: "1787410880291", foto: "/criatorio/galo-quintal.webp", tema: "Características", min: 20, data: "2026-08-22" },
  "galinha-sertaneja-balao-e-mansa-descubra-o-temperamento-da-gsb": { capa: "1787165852770", foto: "/criatorio/galinha-close.webp", tema: "Características", min: 17, data: "2026-08-19" },
  "sertaneja-balao-x-indio-gigante-x-brahma-qual-e-realmente-a-maior-galinha-do-brasil": { capa: "1787068827124", foto: "/criatorio/balanca-galo.webp", tema: "Características", min: 18, data: "2026-08-18" },
  "de-onde-veio-a-galinha-gsb-a-historia-por-tras-da-raca-gigante-de-baixa-grande-na-bahia": { capa: "1787014361067", foto: "/criatorio/plantel-grupo.webp", tema: "Origem", min: 20, data: "2026-08-18" },
  "cores-e-padroes-da-galinha-gsb-conheca-as-variacoes-mais-raras-e-valorizadas": { capa: "1787012740811", foto: "/criatorio/pintada-2.webp", tema: "Plumagem", min: 21, data: "2026-08-18" },
  "alimentacao-da-galinha-gsb-o-que-dar-para-ela-crescer-forte-e-saudavel": { capa: "1787013919604", foto: "/criatorio/galinheiro.webp", tema: "Manejo", min: 22, data: "2026-08-18" },
  "nao-compre-ovos-de-galinha-gsb-no-mercado-livre-sem-ler-isto-antes": { capa: "1787066969729", foto: "/criatorio/galo-pintado.webp", tema: "Seleção", min: 22, data: "2026-08-16" },
  "galinha-gsb-o-que-e-origem-e-por-que-ela-esta-conquistando-o-brasil-2": { capa: "1792764046371", foto: "/criatorio/casal.webp", tema: "Origem", min: 22, data: "2026-08-16" },
  "como-criar-galinha-gsb-do-zero-guia-completo-para-iniciantes": { capa: "1790169464420", foto: "/criatorio/balanca-franga.webp", tema: "Pintinhos", min: 30, data: "2026-08-16" },
};
const ORDEM = Object.keys(ARTIGOS);

/** Artigo grande da página inicial (início do endereço). */
export const ARTIGO_PRINCIPAL = "galinha-gsb-o-que-e-origem";

/** Troca só a capa antiga; capa nova salva no painel continua valendo. */
export function capaAtual(slug: string, url: string): string {
  const a = ARTIGOS[slug];
  return a && url.includes(`/${a.capa}-`) ? a.foto : url;
}

const FOTOS = new Set(Object.values(ARTIGOS).map((a) => a.foto));
/** Versão leve (400 px) das fotos da lista acima, em public/criatorio/mini. Capa do painel fica como está. */
const miniatura = (foto: string) => (FOTOS.has(foto) ? foto.replace("/criatorio/", "/criatorio/mini/") : foto);

type Resumo = { slug: string; title: string; excerpt: string | null; coverImage: string | null; createdAt: string };

export function cartoesDoBlog(posts: Resumo[]) {
  const ordem = (p: Resumo) => ORDEM.indexOf(p.slug);
  return [...posts]
    .sort((a, b) => ordem(a) - ordem(b) || b.createdAt.localeCompare(a.createdAt))
    .map((p) => {
      const a = ARTIGOS[p.slug] as Cartao | undefined;
      return {
        slug: p.slug,
        titulo: plainText(p.title),
        resumo: truncate(plainText(p.excerpt)),
        foto: p.coverImage || "/logo.png",
        mini: miniatura(p.coverImage || "/logo.png"),
        tema: a?.tema ?? TEMA_CURTO[chapterForPost(p.slug)?.num ?? 0] ?? "Blog",
        min: a?.min,
        data: a?.data ?? p.createdAt.slice(0, 10),
      };
    });
}

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const partes = (iso: string) => {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return { ano, dia, mes: MESES[mes - 1] };
};
/** "29 set 2026" */
export const dataCurta = (iso: string) => {
  const { dia, mes, ano } = partes(iso);
  return `${dia} ${mes} ${ano}`;
};
/** "29 de set" */
export const diaEMes = (iso: string) => {
  const { dia, mes } = partes(iso);
  return `${dia} de ${mes}`;
};

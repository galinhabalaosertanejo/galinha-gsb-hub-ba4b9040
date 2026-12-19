import { PLANTEL } from "./criatorio";
import { plainText } from "./seo";

// Frases que já vão prontas quando a pessoa clica para comprar e o WhatsApp
// abre. Produto conhecido usa o texto daqui; anúncio novo (ou com o título
// trocado no painel) usa o próprio título.

const SITE = "galinhagsb.com";

type Item = { slug: string; title: string };

/** Como dizer o produto na frase: sozinho (`um`) ou contando (`conta`). */
const FALA: Record<string, { um: string; conta: (n: number) => string }> = {
  "ovos-ferteis-duzia": { um: "ovos férteis", conta: (n) => `${n} ${n > 1 ? "dúzias" : "dúzia"} de ovos férteis` },
  "pintinho-gsb": { um: "pintinhos", conta: (n) => `${n} ${n > 1 ? "pintinhos" : "pintinho"}` },
  "galo-gsb": { um: "um galo GSB reprodutor", conta: (n) => (n > 1 ? `${n} galos GSB reprodutores` : "1 galo GSB reprodutor") },
  "galinha-gsb": { um: "uma galinha GSB", conta: (n) => `${n} ${n > 1 ? "galinhas" : "galinha"} GSB` },
};

function fala({ slug, title }: Item, n = 1, contar = n > 1): string {
  const titulo = plainText(title);
  const f = titulo === PLANTEL[slug]?.titulo ? FALA[slug] : undefined;
  if (f) return contar ? f.conta(n) : f.um;
  return n > 1 ? `${n} unidades de ${titulo}` : titulo;
}

const juntar = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} e ${xs[xs.length - 1]}`);

/** "Olá, vim pelo site galinhagsb.com e gostaria de comprar ovos férteis." */
export function fraseCompra(...itens: { item: Item; qtd: number }[]): string {
  // Com mais de um produto, diz a quantidade de todos.
  const partes = itens.map(({ item, qtd }) => fala(item, qtd, qtd > 1 || itens.length > 1));
  return `Olá, vim pelo site ${SITE} e gostaria de comprar ${juntar(partes)}.`;
}

/** Produto esgotado: pede aviso em vez de compra. */
export const fraseAviso = (item: Item) => `Olá, vim pelo site ${SITE} e gostaria de saber quando vai ter ${fala(item)} novamente.`;

export const fraseDuvida = (item: Item) => `Olá, vim pelo site ${SITE} e tenho uma dúvida sobre ${fala(item)}.`;

/** Botões gerais (topo, rodapé e o redondo do canto). */
export const FRASE_GERAL = `Olá, vim pelo site ${SITE} e gostaria de mais informações.`;

/** Começo da mensagem do carrinho. */
export const ABERTURA_PEDIDO = `Olá, vim pelo site ${SITE} e gostaria de comprar:`;

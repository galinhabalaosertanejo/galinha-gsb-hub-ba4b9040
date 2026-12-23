import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { SiteLayout } from "@/components/site/site-layout";
import { useWhatsapp } from "@/components/site/page-kit";
import { Palavras } from "@/components/criatorio/pagina-topo";
import { Penas } from "@/components/criatorio/penas";
import { listPosts } from "@/lib/posts";
import { listCategories } from "@/lib/categories";
import { PLANTEL, ordemDoPlantel, ehFotoDoPlantel } from "@/lib/criatorio";
import { fraseAviso, fraseCompra } from "@/lib/compra";
import { trackEvent } from "@/lib/analytics";
import { plainText, truncate } from "@/lib/seo";

// Loja: um cartão por produto, com compra direta pelo WhatsApp (frase pronta em
// lib/compra.ts) e, embaixo, um pedido com vários produtos. Estilo em
// styles/loja.css. Preço, situação e anúncios novos vêm do painel; os textos e
// fotos das aves do plantel, de lib/criatorio.ts.

type CatalogSearch = { q?: string; cat?: string };

const TITULO = "Loja do GSB BH Criatório | Ovos férteis, pintinhos e reprodutores";
const DESCRICAO =
  "Ovos férteis, pintinhos, galinhas e galos GSB do plantel do GSB BH Criatório, em Esmeraldas, MG, com reserva pelo WhatsApp.";
const IMAGEM = "https://galinhagsb.com.br/compartilhar/galinha-gsb-logo.jpg";

export const Route = createFileRoute("/catalogo/")({
  validateSearch: (search: Record<string, unknown>): CatalogSearch => ({
    q: typeof search.q === "string" ? search.q : undefined,
    cat: typeof search.cat === "string" ? search.cat : undefined,
  }),
  head: ({ match }) => {
    const hasFilter = !!(match?.search?.cat || match?.search?.q);
    return {
      meta: [
        { title: TITULO },
        { name: "description", content: DESCRICAO },
        { property: "og:title", content: TITULO },
        { property: "og:description", content: DESCRICAO },
        { property: "og:image", content: IMAGEM },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "Logo Galinha GSB" },
        { name: "twitter:image", content: IMAGEM },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: TITULO },
        { name: "twitter:description", content: DESCRICAO },
        ...(hasFilter ? [{ name: "robots", content: "noindex,follow" }] : []),
      ],
      // canonical (sempre /catalogo, sem filtros) vem do __root.tsx
    };
  },
  loader: async () => {
    const [postsRes, categoriesRes] = await Promise.allSettled([listPosts(), listCategories()]);
    return {
      posts: postsRes.status === "fulfilled" ? postsRes.value : [],
      categories: categoriesRes.status === "fulfilled" ? categoriesRes.value : [],
    };
  },
  component: Loja,
});

const reais = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: Number.isInteger(v) ? 0 : 2 });

const MAX = 50;

/** Botões de menos e mais, com a quantidade no meio. */
function Quantidade({ nome, valor, min, mudar }: { nome: string; valor: number; min: number; mudar: (v: number) => void }) {
  return (
    <div className="lj-qtd" role="group" aria-label={`Quantidade de ${nome}`}>
      <button type="button" aria-label={`Diminuir ${nome}`} disabled={valor <= min} onClick={() => mudar(valor - 1)}>−</button>
      <output aria-live="polite">{valor}</output>
      <button type="button" aria-label={`Aumentar ${nome}`} disabled={valor >= MAX} onClick={() => mudar(valor + 1)}>+</button>
    </div>
  );
}

const Zap = () => <svg aria-hidden="true"><use href="#i-zap" /></svg>;

const clicou = (local: string, item?: string) => trackEvent("contact_click", { method: "whatsapp", link_location: local, item });

function Loja() {
  const { posts, categories } = Route.useLoaderData();
  const { href } = useWhatsapp();
  // Quantidade de cada cartão (começa em 1) e do pedido com vários produtos (começa em 0).
  const [qtd, setQtd] = useState<Record<string, number>>({});
  const [pedido, setPedido] = useState<Record<string, number>>({});

  const produtos = posts
    .filter((p) => p.status !== "DRAFT")
    .sort((a, b) => ordemDoPlantel(a.slug) - ordemDoPlantel(b.slug))
    .map((p) => {
      const ave = PLANTEL[p.slug];
      const titulo = plainText(p.title);
      return {
        id: p.id,
        slug: p.slug,
        title: p.title,
        nome: ave && titulo === ave.titulo ? ave.nome : titulo,
        alt: ave?.alt ?? titulo,
        categoria: categories.find((c) => c.id === p.category)?.label ?? "",
        preco: p.price ?? 0,
        foto: p.images[0],
        unidade: ave?.unidade ?? "unidade",
        frete: !!ave?.freteIncluso,
        texto: ave?.texto ?? truncate(plainText(p.description), 140),
        obs: ave?.obs,
        esgotado: p.status === "SOLD" || p.inStock === false,
      };
    });
  const disponiveis = produtos.filter((p) => !p.esgotado);
  const itens = disponiveis.filter((p) => pedido[p.id]);
  const total = itens.reduce((s, p) => s + pedido[p.id] * p.preco, 0);
  const frasePedido = fraseCompra(...itens.map((item) => ({ item, qtd: pedido[item.id] })));

  return (
    <SiteLayout pacote>
      <section className="pagina-topo lj-topo">
        <Penas leve />
        <div className="wrap">
          <div>
            <span className="eyebrow">Loja do plantel</span>
            <h1><Palavras texto="Escolha e compre" destaque="direto do criatório." /></h1>
          </div>
          <ol className="lj-passos">
            <li><b>1</b><span>Escolha o produto e a quantidade</span></li>
            <li><b>2</b><span>Toque em Comprar no WhatsApp</span></li>
            <li><b>3</b><span>Envie a mensagem pronta e combine a entrega</span></li>
          </ol>
        </div>
      </section>

      <section className="secao lj-vitrine">
        <div className="wrap">
          <div className="lj-grade">
            {produtos.map((p, i) => {
              const n = qtd[p.id] ?? 1;
              return (
                <article key={p.id} id={p.slug} className={p.esgotado ? "lj-item esgotado" : "lj-item"} data-reveal style={{ "--d": i } as CSSProperties}>
                  <Link to="/catalogo/$slug" params={{ slug: p.slug }} className={ehFotoDoPlantel(p.foto) ? "lj-foto" : "lj-foto recorte"} aria-label={`Ver detalhes de ${p.nome}`}>
                    <img src={p.foto} alt={p.alt} width={600} height={600} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                    {p.esgotado && <span className="lj-selo">Esgotado</span>}
                  </Link>
                  <div className="lj-info">
                    <small>{p.categoria}</small>
                    <h2>{p.nome}</h2>
                    <p className="lj-preco">{p.preco ? reais(p.preco) : "Sob consulta"} <span>por {p.unidade}</span></p>
                    {p.frete && <p className="lj-frete">Frete incluso</p>}
                    <p className="lj-texto">{p.texto}</p>
                  </div>
                  <div className="lj-acao">
                    {p.esgotado ? (
                      <a className="btn lj-avise" href={href(fraseAviso(p))} target="_blank" rel="noopener noreferrer" onClick={() => clicou("loja_avise", p.slug)}>
                        Avise-me quando voltar
                      </a>
                    ) : (
                      <>
                        <div className="lj-linha">
                          <Quantidade nome={p.nome} valor={n} min={1} mudar={(v) => setQtd({ ...qtd, [p.id]: v })} />
                          {p.preco > 0 && n > 1 && <span className="lj-sub">{reais(n * p.preco)}</span>}
                        </div>
                        <a className="btn lj-comprar" href={href(fraseCompra({ item: p, qtd: n }))} target="_blank" rel="noopener noreferrer" aria-label={`Comprar ${p.nome} no WhatsApp`} onClick={() => clicou("loja_comprar", p.slug)}>
                          <Zap />Comprar no WhatsApp
                        </a>
                      </>
                    )}
                    {p.obs && (
                      <details>
                        <summary>Saiba antes de comprar</summary>
                        <p>{p.obs}</p>
                      </details>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {disponiveis.length > 1 && (
            <section className="lj-pedido" aria-labelledby="t-pedido" data-reveal>
              <div>
                <h2 id="t-pedido">Quer levar mais de um?</h2>
                <p>Marque as quantidades e mande tudo em uma mensagem só.</p>
              </div>
              <ul>
                {disponiveis.map((p) => (
                  <li key={p.id} className={pedido[p.id] ? "on" : undefined}>
                    <img src={p.foto} alt="" width={56} height={56} loading="lazy" className={ehFotoDoPlantel(p.foto) ? undefined : "recorte"} />
                    <span><b>{p.nome}</b><small>{p.preco ? `${reais(p.preco)} por ${p.unidade}${p.frete ? ", frete incluso" : ""}` : "Sob consulta"}</small></span>
                    <Quantidade nome={`${p.nome} no pedido`} valor={pedido[p.id] ?? 0} min={0} mudar={(v) => setPedido({ ...pedido, [p.id]: v })} />
                  </li>
                ))}
              </ul>
              <div className="lj-fecha">
                <p>Total estimado <b aria-live="polite">{reais(total)}</b></p>
                {itens.length ? (
                  <a className="btn lj-comprar" href={href(frasePedido)} target="_blank" rel="noopener noreferrer" onClick={() => clicou("loja_pedido")}>
                    <Zap />Comprar tudo no WhatsApp
                  </a>
                ) : (
                  <button className="btn lj-comprar" type="button" disabled><Zap />Comprar tudo no WhatsApp</button>
                )}
              </div>
            </section>
          )}
          <p className="lj-aviso">Preços e disponibilidade são confirmados na conversa, e a compra só vale depois da confirmação do criatório. As imagens dos produtos são ilustrativas. Nada do que você escolhe aqui fica salvo neste site.</p>
        </div>
      </section>
      <section className="secao papel">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>Antes de comprar</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>Transparência em cada etapa.</h2>
          </div>
          <div className="garantias" style={{ marginTop: 0 }}>
            <div data-reveal style={{ "--d": 1 } as CSSProperties}>
              <b>Procedência conhecida</b>
              <span>Aves do plantel do GSB BH, com baia, lote e origem registrados.</span>
            </div>
            <div data-reveal style={{ "--d": 2 } as CSSProperties}>
              <b>Embalagem adequada</b>
              <span>Ovos em embalagem para transporte e aves com conforto, ventilação e água.</span>
            </div>
            <div data-reveal style={{ "--d": 3 } as CSSProperties}>
              <b>Documentação sanitária</b>
              <span>Trânsito de aves e ovos férteis com a GTA quando exigida pelo serviço veterinário estadual.</span>
            </div>
            <div data-reveal style={{ "--d": 4 } as CSSProperties}>
              <b>Suporte depois da entrega</b>
              <span>Orientação sobre aquecimento, alimentação e saúde com o próprio criatório.</span>
            </div>
          </div>
        </div>
      </section>
      <section className="secao">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>Dúvidas frequentes</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>Perguntas sobre a reserva.</h2>
          </div>
          <div className="faq">
            <details data-reveal>
              <summary>Os ovos férteis têm garantia de nascimento?</summary>
              <p>Não existe garantia de 100% de eclosão. Por ser um produto biológico, a taxa varia com o transporte, o armazenamento, a temperatura, a umidade, a chocadeira e o manejo depois do recebimento. O criatório orienta cada etapa para você ter o melhor resultado.</p>
            </details>
            <details data-reveal style={{ "--d": 1 } as CSSProperties}>
              <summary>Vocês enviam aves vivas?</summary>
              <p>Envio e retirada são combinados caso a caso, sempre com transporte que respeite o bem-estar das aves e com a documentação sanitária exigida para o trânsito entre municípios e estados.</p>
            </details>
            <details data-reveal style={{ "--d": 2 } as CSSProperties}>
              <summary>Preciso de autorização do IBAMA para criar GSB?</summary>
              <p>Não. A galinha é espécie doméstica, fora da competência de autorização do IBAMA, que cuida da fauna silvestre. A criação segue as normas de defesa sanitária animal do MAPA e do órgão estadual, e as regras do seu município para criação em área urbana.</p>
            </details>
            <details data-reveal style={{ "--d": 3 } as CSSProperties}>
              <summary>Como funciona o pagamento?</summary>
              <p>As condições são combinadas diretamente com o criatório na confirmação da reserva. Este site não processa pagamentos nem guarda dados de cartão.</p>
            </details>
            <details data-reveal style={{ "--d": 4 } as CSSProperties}>
              <summary>E se o item estiver esgotado?</summary>
              <p>Peça pelo WhatsApp para entrar na lista de aviso. Quando houver nova ninhada, o criatório entra em contato.</p>
            </details>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

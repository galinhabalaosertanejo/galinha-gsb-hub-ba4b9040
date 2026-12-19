import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties, type MouseEvent } from "react";
import { SiteLayout } from "@/components/site/site-layout";
import { useWhatsapp } from "@/components/site/page-kit";
import { Palavras } from "@/components/criatorio/pagina-topo";
import { Penas } from "@/components/criatorio/penas";
import { listPosts } from "@/lib/posts";
import { listCategories } from "@/lib/categories";
import { PLANTEL, ordemDoPlantel } from "@/lib/criatorio";
import { trackEvent } from "@/lib/analytics";
import { plainText, truncate } from "@/lib/seo";

// Trazido do pacote "Site GSB BH Criatório" com os mesmos textos e classes
// (estilo em styles/criatorio.css).
// Preço, situação e anúncios novos vêm do painel; os textos
// e fotos das aves do plantel, de src/lib/criatorio.ts.

type CatalogSearch = { q?: string; cat?: string };

const TITULO = "Loja do GSB BH Criatório | Ovos férteis, pintinhos e reprodutores";
const DESCRICAO =
  "Ovos férteis, pintinhos, galinhas e galos GSB do plantel do GSB BH Criatório, em Esmeraldas, MG, com reserva pelo WhatsApp.";
const IMAGEM = "https://galinhagsb.com.br/criatorio/visao-geral.jpg";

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

function Loja() {
  const { posts, categories } = Route.useLoaderData();
  const { href } = useWhatsapp();
  const [qtd, setQtd] = useState<Record<string, number>>({});
  const [entrega, setEntrega] = useState("Retirada no criatório, em Esmeraldas, MG");
  const [cidade, setCidade] = useState("");

  const produtos = posts
    .filter((p) => p.status !== "DRAFT")
    .sort((a, b) => ordemDoPlantel(a.slug) - ordemDoPlantel(b.slug))
    .map((p) => {
      const ave = PLANTEL[p.slug];
      const titulo = plainText(p.title);
      return {
        id: p.id,
        nome: ave && titulo === ave.titulo ? ave.nome : titulo,
        categoria: categories.find((c) => c.id === p.category)?.label ?? "",
        preco: p.price ?? 0,
        foto: p.images[0],
        unidade: ave?.unidade ?? "unidade",
        texto: ave?.texto ?? truncate(plainText(p.description), 140),
        obs: ave?.obs,
        esgotado: p.status === "SOLD" || p.inStock === false,
      };
    });
  const mudar = (id: string, n: number) => setQtd((q) => ({ ...q, [id]: Math.max(0, Math.min(50, (q[id] ?? 0) + n)) }));

  const itens = produtos.filter((p) => qtd[p.id]);
  const total = itens.reduce((s, p) => s + qtd[p.id] * p.preco, 0);
  const mensagem = [
    "Olá! Quero reservar pelo site do GSB BH Criatório:",
    ...itens.map((p) => `• ${qtd[p.id]} × ${p.nome} (${reais(p.preco)} por ${p.unidade})`),
    `Total estimado: ${reais(total)}`,
    `Recebimento: ${entrega}`,
    ...(cidade.trim() ? [`Cidade: ${cidade.trim()}`] : []),
  ].join("\n");
  const enviar = (e: MouseEvent) => {
    if (!itens.length) return e.preventDefault();
    trackEvent("contact_click", { method: "whatsapp", link_location: "lista_de_reserva" });
  };

  return (
    <SiteLayout pacote>
      <section className="pagina-topo">
        <Penas leve />
        <div className="wrap">
          <span className="eyebrow">Loja do plantel</span>
          <h1><Palavras texto="Genética GSB" destaque="direto do criatório." /></h1>
          <p className="lead">Ovos férteis, pintinhos, galinhas e reprodutores do plantel do GSB BH. Monte sua lista de reserva e confirme no WhatsApp com o criatório: disponibilidade, envio ou retirada e documentação.</p>
        </div>
      </section>
      <section className="secao" style={{ paddingTop: "60px" }}>
        <div className="wrap loja">
          <div className="produtos" id="produtos">
            {produtos.map((p, i) => (
              <article key={p.id} className="produto" data-reveal style={{ "--d": i } as CSSProperties}>
                <div className="foto">
                  <span className="disp">{p.esgotado ? "Esgotado" : "Sob consulta"}</span>
                  <img src={p.foto} alt={p.nome} loading="lazy" />
                </div>
                <div className="txt">
                  <span className="cat" style={{ justifySelf: "start" }}>{p.categoria}</span>
                  <h3>{p.nome}</h3>
                  <div className="preco">{p.preco ? reais(p.preco) : "Sob consulta"} <small>por {p.unidade}</small></div>
                  <p>{p.texto}</p>
                  {p.obs && <p className="obs">{p.obs}</p>}
                  <div className="qtd" role="group" aria-label={`Quantidade de ${p.nome}`}>
                    <button type="button" aria-label="Diminuir" onClick={() => mudar(p.id, -1)}>−</button>
                    <output aria-live="polite">{qtd[p.id] ?? 0}</output>
                    <button type="button" aria-label="Aumentar" onClick={() => mudar(p.id, 1)}>+</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="reserva" aria-labelledby="t-reserva">
            <h3 id="t-reserva">Sua lista de reserva</h3>
            <ul id="itens">
              {itens.map((p) => (
                <li key={p.id}><span>{qtd[p.id]} × {p.nome}</span><b>{reais(qtd[p.id] * p.preco)}</b></li>
              ))}
              {!itens.length && <li><span>Nenhum item ainda</span></li>}
            </ul>
            <div className="total">
              <span>Total estimado</span>
              <b id="total">{reais(total)}</b>
            </div>
            <label>Como prefere receber? <select id="entrega" value={entrega} onChange={(e) => setEntrega(e.target.value)}>
  <option>Retirada no criatório, em Esmeraldas, MG</option>
  <option>Envio combinado com o criatório</option>
</select></label>
            <label>Sua cidade e estado <input id="cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} type="text" placeholder="Ex.: Belo Horizonte, MG" autoComplete="address-level2" /></label>
            <a className="btn zap" id="enviar" href={href(mensagem)} target="_blank" rel="noopener" aria-disabled={!itens.length} onClick={enviar}>Reservar pelo WhatsApp</a>
            <p className="aviso">Preços e disponibilidade são confirmados na conversa, e a reserva só vale depois da confirmação do criatório. As fotos são do plantel do GSB BH e têm caráter ilustrativo. Ao enviar, você abre uma conversa no WhatsApp com os dados acima; nada fica salvo neste site (LGPD, art. 7º, V).</p>
          </aside>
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

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/site-layout";
import { useWhatsapp } from "@/components/site/page-kit";
import { useEfeitos } from "@/components/criatorio/efeitos";
import { PaginaTopo, atraso } from "@/components/criatorio/pagina-topo";
import { useHydrated } from "@/hooks/use-hydrated";
import { listPosts } from "@/lib/posts";
import { listCategories } from "@/lib/categories";
import { PLANTEL, ehFotoDoPlantel } from "@/lib/criatorio";
import { formatBRL } from "@/lib/format";
import { plainText, truncate } from "@/lib/seo";
import { cartTotal, useShop } from "@/lib/shop-store";

// Loja — visual do pacote "Site GSB BH Criatório": cartões grandes com
// quantidade e a lista de reserva ao lado. A lista é o mesmo carrinho do site
// (useShop), então vale também em /carrinho; o envio abre o WhatsApp.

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

const GARANTIAS = [
  { t: "Procedência conhecida", d: "Aves do plantel do GSB BH, com baia, lote e origem registrados." },
  { t: "Embalagem adequada", d: "Ovos em embalagem para transporte e aves com conforto, ventilação e água." },
  { t: "Documentação sanitária", d: "Trânsito de aves e ovos férteis com a GTA quando exigida pelo serviço veterinário estadual." },
  { t: "Suporte depois da entrega", d: "Orientação sobre aquecimento, alimentação e saúde com o próprio criatório." },
];

const DUVIDAS = [
  {
    p: "Os ovos férteis têm garantia de nascimento?",
    r: "Não existe garantia de 100% de eclosão. Por ser um produto biológico, a taxa varia com o transporte, o armazenamento, a temperatura, a umidade, a chocadeira e o manejo depois do recebimento. O criatório orienta cada etapa para você ter o melhor resultado.",
  },
  {
    p: "Vocês enviam aves vivas?",
    r: "Envio e retirada são combinados caso a caso, sempre com transporte que respeite o bem-estar das aves e com a documentação sanitária exigida para o trânsito entre municípios e estados.",
  },
  {
    p: "Preciso de autorização do IBAMA para criar GSB?",
    r: "Não. A galinha é espécie doméstica, fora da competência de autorização do IBAMA, que cuida da fauna silvestre. A criação segue as normas de defesa sanitária animal do MAPA e do órgão estadual, e as regras do seu município para criação em área urbana.",
  },
  {
    p: "Como funciona o pagamento?",
    r: "As condições são combinadas diretamente com o criatório na confirmação da reserva. Este site não processa pagamentos nem guarda dados de cartão.",
  },
  {
    p: "E se o item estiver esgotado?",
    r: "Peça pelo WhatsApp para entrar na lista de aviso. Quando houver nova ninhada, o criatório entra em contato.",
  },
];

const ENTREGAS = ["Retirada no criatório, em Esmeraldas, MG", "Envio combinado com o criatório"];
const MAXIMO = 50;

type Produto = Awaited<ReturnType<typeof listPosts>>[number];

function CartaoProduto({ p, categoria, quantidade }: { p: Produto; categoria: string; quantidade: number }) {
  const { href } = useWhatsapp();
  const addToCart = useShop((s) => s.addToCart);
  const updateQuantity = useShop((s) => s.updateQuantity);
  const nome = plainText(p.title);
  const esgotado = !p.inStock || p.status === "SOLD";
  const ficha = PLANTEL[p.slug];
  const mudar = (q: number) => {
    if (q > MAXIMO) return;
    if (quantidade === 0 && q > 0) addToCart({ ...p, title: nome }, q);
    else updateQuantity(p.id, q);
  };
  return (
    <article className="produto">
      <Link to="/catalogo/$slug" params={{ slug: p.slug }} className="foto" aria-label={`Ver ${nome}`}>
        <span className="disp" style={esgotado ? { background: "rgba(29, 26, 20, 0.8)" } : undefined}>
          {esgotado ? "Esgotado" : "Sob consulta"}
        </span>
        <img src={p.images[0]} alt="" loading="lazy" decoding="async" style={ehFotoDoPlantel(p.images[0]) ? undefined : { objectFit: "contain", padding: 16 }} />
      </Link>
      <div className="txt">
        {categoria && <span className="cat" style={{ justifySelf: "start" }}>{categoria}</span>}
        <h3>
          <Link to="/catalogo/$slug" params={{ slug: p.slug }}>{nome}</Link>
        </h3>
        {p.price ? (
          <div className="preco">
            {formatBRL(p.price)} {ficha && <small>por {ficha.unidade}</small>}
          </div>
        ) : null}
        <p>{ficha?.texto ?? truncate(plainText(p.description), 150)}</p>
        {ficha && <p className="obs">{ficha.obs}</p>}
        {esgotado ? (
          <a className="btn mata" style={{ justifySelf: "start" }} href={href(`Olá! Gostaria de ser avisado quando houver reposição de: ${nome}`)} target="_blank" rel="noopener noreferrer">
            Avise-me
          </a>
        ) : (
          <div className="qtd" role="group" aria-label={`Quantidade de ${nome}`}>
            <button type="button" aria-label="Diminuir" disabled={quantidade === 0} onClick={() => mudar(quantidade - 1)}>−</button>
            <output aria-live="polite">{quantidade}</output>
            <button type="button" aria-label="Aumentar" disabled={quantidade >= MAXIMO} onClick={() => mudar(quantidade + 1)}>+</button>
          </div>
        )}
      </div>
    </article>
  );
}

function ListaReserva() {
  const hydrated = useHydrated();
  const salvo = useShop((s) => s.cart);
  const itens = hydrated ? salvo : [];
  const { href } = useWhatsapp();
  const [entrega, setEntrega] = useState(ENTREGAS[0]);
  const [cidade, setCidade] = useState("");
  const total = cartTotal(itens);
  const vazio = itens.length === 0;
  const mensagem = [
    "Olá! Quero reservar pelo site do GSB BH Criatório:",
    ...itens.map((i) => `• ${i.quantity} × ${plainText(i.title)} (${formatBRL(i.price)} cada)`),
    `Total estimado: ${formatBRL(total)}`,
    `Recebimento: ${entrega}`,
    ...(cidade.trim() ? [`Cidade: ${cidade.trim()}`] : []),
  ].join("\n");
  return (
    <aside className="reserva" aria-labelledby="t-reserva">
      <h3 id="t-reserva">Sua lista de reserva</h3>
      <ul>
        {vazio && <li><span>Nenhum item ainda</span></li>}
        {itens.map((i) => (
          <li key={i.postId}>
            <span>{i.quantity} × {plainText(i.title)}</span>
            <b>{formatBRL(i.price * i.quantity)}</b>
          </li>
        ))}
      </ul>
      <div className="total"><span>Total estimado</span><b>{formatBRL(total)}</b></div>
      <label>
        Como prefere receber?
        <select value={entrega} onChange={(e) => setEntrega(e.target.value)}>
          {ENTREGAS.map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label>
        Sua cidade e estado
        <input type="text" value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder="Ex.: Belo Horizonte, MG" autoComplete="address-level2" />
      </label>
      {vazio ? (
        <button type="button" className="btn zap" aria-disabled="true" disabled>Reservar pelo WhatsApp</button>
      ) : (
        <a className="btn zap" href={href(mensagem)} target="_blank" rel="noopener noreferrer">Reservar pelo WhatsApp</a>
      )}
      <p className="aviso">
        Preços e disponibilidade são confirmados na conversa, e a reserva só vale depois da confirmação do criatório. As fotos são
        do plantel do GSB BH e têm caráter ilustrativo. A lista fica guardada só no seu navegador; ao enviar, você abre uma
        conversa no WhatsApp com os dados acima.
      </p>
    </aside>
  );
}

function Loja() {
  const { posts: todos, categories } = Route.useLoaderData();
  const { q, cat: catParam } = Route.useSearch();
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart);
  const ref = useEfeitos<HTMLDivElement>();
  const cat = catParam ?? "ALL";
  const mudarBusca = (patch: CatalogSearch) =>
    navigate({ to: "/catalogo", search: { q, cat: catParam, ...patch }, resetScroll: false });
  const rotulo = (id: string) => categories.find((c) => c.id === id)?.label ?? "";
  const termo = (q ?? "").trim().toLowerCase();
  const produtos = todos.filter(
    (p) =>
      p.status !== "DRAFT" &&
      (cat === "ALL" || p.category === cat) &&
      (!termo || `${p.title} ${p.description} ${rotulo(p.category)}`.toLowerCase().includes(termo)),
  );
  const quantidade = (id: string) => (hydrated ? (cart.find((i) => i.postId === id)?.quantity ?? 0) : 0);

  return (
    <SiteLayout>
      <div className="gsbbh" ref={ref}>
        <PaginaTopo rotulo="Loja do plantel" titulo="Genética GSB" destaque="direto do criatório.">
          Ovos férteis, pintinhos, galinhas e reprodutores do plantel do GSB BH. Monte sua lista de reserva e confirme no WhatsApp
          com o criatório: disponibilidade, envio ou retirada e documentação.
        </PaginaTopo>

        <section className="secao" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="filtros" role="group" aria-label="Filtrar por categoria">
              {[{ id: "ALL", label: "Todos" }, ...categories].map((c) => (
                <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => mudarBusca({ cat: c.id === "ALL" ? undefined : c.id })}>
                  {c.label}
                </button>
              ))}
            </div>
            {q && (
              <p style={{ marginBottom: 24 }}>
                Resultados para <b>“{q}”</b> ·{" "}
                <button type="button" onClick={() => mudarBusca({ q: undefined })} style={{ textDecoration: "underline", fontWeight: 600 }}>
                  limpar busca
                </button>
              </p>
            )}
            <div className="loja">
              <div className="produtos">
                {produtos.map((p) => (
                  <CartaoProduto key={p.id} p={p} categoria={rotulo(p.category)} quantidade={quantidade(p.id)} />
                ))}
                {produtos.length === 0 && (
                  <p className="vazio">{q ? "Nenhum item encontrado para essa busca." : "Nenhum item nesta categoria no momento."}</p>
                )}
              </div>
              <ListaReserva />
            </div>
          </div>
        </section>

        <section className="secao papel">
          <div className="wrap">
            <div className="cabeca">
              <span className="eyebrow" data-reveal>Antes de comprar</span>
              <h2 data-reveal style={atraso(1)}>Transparência em cada etapa.</h2>
            </div>
            <div className="garantias" style={{ marginTop: 0 }}>
              {GARANTIAS.map((g, i) => (
                <div key={g.t} data-reveal style={atraso(i + 1)}><b>{g.t}</b><span>{g.d}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="secao">
          <div className="wrap">
            <div className="cabeca">
              <span className="eyebrow" data-reveal>Dúvidas frequentes</span>
              <h2 data-reveal style={atraso(1)}>Perguntas sobre a reserva.</h2>
            </div>
            <div className="faq">
              {DUVIDAS.map((d, i) => (
                <details key={d.p} data-reveal style={atraso(i)}>
                  <summary>{d.p}</summary>
                  <p>{d.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}

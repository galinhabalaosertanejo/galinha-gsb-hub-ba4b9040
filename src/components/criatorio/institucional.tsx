import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { useWhatsapp } from "@/components/site/page-kit";
import { CRIATORIO } from "@/lib/criatorio";
import { Palavras } from "./pagina-topo";
import { Penas } from "./penas";

// Trazido do pacote "Site GSB BH Criatório" com os mesmos textos e classes
// (estilo em styles/criatorio.css).
// Os movimentos (gráficos, ciclo, filtro das aves e vídeo) estão em ./efeitos.

export function Institucional() {
  const { href } = useWhatsapp();
  return (
    <>
      <section className="hero">
        <div className="hero-foto" role="img" aria-label="Vista geral do GSB BH Criatório, com gramado, árvores e galinheiros" />
        <Penas />
        <div className="wrap hero-conteudo">
          <span className="eyebrow" style={{ color: "#f2cf6b" }}>Galinha Sertaneja Balão · Esmeraldas, MG</span>
          <h1><Palavras texto="Cada ave tem nome," destaque="linhagem e história." /></h1>
          <p className="lead">O GSB BH Criatório seleciona a Sertaneja Balão desde agosto de 2023, em sistema caipira, com baias identificadas, pesagem na balança e trabalho em família.</p>
          <div className="hero-acoes">
            <a className="btn" href="#plantel">Conhecer o plantel</a>
            <a className="btn ghost" href="#contato">Falar com o criatório</a>
          </div>
          <div className="hero-numeros">
            <div>
              <b>Ago/2023</b>
              <span>início do criatório</span>
            </div>
            <div>
              <b data-count="5.125" data-suf=" kg">5,125 kg</b>
              <span>Xingú na balança</span>
            </div>
            <div>
              <b data-count="5" data-suf=" origens">5 origens</b>
              <span>genéticas identificadas</span>
            </div>
            <div>
              <b>Pódio</b>
              <span>3º Encontro Nacional, 2026</span>
            </div>
          </div>
        </div>
        <span className="rolar" aria-hidden="true">role devagar</span>
      </section>
      <nav className="atalhos" aria-label="Nesta página">
        <div className="wrap">
          <a href="#criatorio">O criatório</a>
          <a href="#trajetoria">Trajetória</a>
          <a href="#plantel">Plantel</a>
          <a href="#pesos">Pesos</a>
          <a href="#linhagens">Linhagens</a>
          <a href="#manejo">Manejo</a>
          <a href="#contato">Contato</a>
        </div>
      </nav>
      <section className="secao" id="criatorio">
        <div className="wrap unico">
          <div className="unico-foto">
            <img src="/criatorio/xingu.jpg" alt="Renato César Soares segurando o galo Xingú" width={1200} height={905} loading="lazy" decoding="async" />
            <div className="selo">
              <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg></span>
              <span><b>Renato César Soares</b><span>Fundador do criatório · Associado à ABRASB</span></span>
            </div>
          </div>
          <div>
            <span className="eyebrow" data-reveal>O criatório</span>
            <h2 className="servico-titulo" data-reveal style={{ "--d": 1, marginTop: "16px" } as CSSProperties}>Da infância no campo ao criatório em <em>Esmeraldas.</em></h2>
            <p className="lead" data-reveal style={{ "--d": 2, marginTop: "18px" } as CSSProperties}>Renato César Soares é médico, formado em 2004, e cresceu entre os animais e os sítios da família, no interior de Minas Gerais. Quando pôde, voltou ao campo, comprou um pedaço de terra e começou a criar galinhas para ter ovos frescos em casa.</p>
            <blockquote className="curta" data-reveal style={{ "--d": 2 } as CSSProperties}>Cada GSB daqui carrega uma história.</blockquote>
            <ol className="etapas">
              <li data-reveal style={{ "--d": 2 } as CSSProperties}>
                <div>
                  <h3>O encontro com a raça</h3>
                  <p>Em 2023, conheceu a GSB, estudou a raça, buscou criadores e linhagens e se associou à ABRASB.</p>
                </div>
              </li>
              <li data-reveal style={{ "--d": 3 } as CSSProperties}>
                <div>
                  <h3>A visita às origens</h3>
                  <p>Em novembro de 2024, levou o pai para conhecer criatórios e participar do 2º Encontro Nacional da GSB.</p>
                </div>
              </li>
              <li data-reveal style={{ "--d": 4 } as CSSProperties}>
                <div>
                  <h3>Criação em família</h3>
                  <p>O pai, homem do campo, é o braço direito na rotina do criatório. Renato cuida da genética e da seleção do plantel.</p>
                </div>
              </li>
              <li data-reveal style={{ "--d": 5 } as CSSProperties}>
                <div>
                  <h3>Seleção com registro</h3>
                  <p>Baias e aves identificadas formam o histórico que orienta alimentação, vacinação, separação por idade e cruzamentos.</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section className="secao papel" id="trajetoria">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>Trajetória</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>Do primeiro galinheiro ao pódio nacional.</h2>
          </div>
          <ol className="marcos">
            <li data-reveal="zoom">
              <img src="/criatorio/h-2020.jpg" alt="Primeiro galinheiro do criatório, ainda com galinhas caipiras comuns" width={341} height={534} loading="lazy" decoding="async" />
              <div>
                <time dateTime="2020">2020</time>
                <h3>O primeiro galinheiro</h3>
                <p>Ainda com galinhas caipiras comuns, antes de conhecer a GSB.</p>
              </div>
            </li>
            <li data-reveal="zoom" style={{ "--d": 1 } as CSSProperties}>
              <img src="/criatorio/h-primeiras-aves.jpg" alt="Primeiros frangos GSB do criatório, com 45 dias" width={1200} height={1200} loading="lazy" decoding="async" />
              <div>
                <time dateTime="2023-07">Julho de 2023</time>
                <h3>As primeiras aves</h3>
                <p>Frangos de 45 dias, netos do Big Boy.</p>
              </div>
            </li>
            <li data-reveal="zoom" style={{ "--d": 2 } as CSSProperties}>
              <img src="/criatorio/ninhada-2023.jpg" alt="Ninhada de pintinhos GSB em caixa de papelão" width={1200} height={905} loading="lazy" decoding="async" />
              <div>
                <time dateTime="2023-08">Agosto de 2023</time>
                <h3>Nasce o criatório</h3>
                <p>Primeiros ovos adquiridos e primeiros pintinhos nascidos no GSB BH.</p>
              </div>
            </li>
            <li data-reveal="zoom" style={{ "--d": 3 } as CSSProperties}>
              <img src="/criatorio/h-baias.jpg" alt="Terreno preparado para as primeiras baias" width={900} height={1200} loading="lazy" decoding="async" />
              <div>
                <time dateTime="2023-10">Outubro de 2023</time>
                <h3>As primeiras baias</h3>
                <p>Início da estrutura construída para receber a GSB.</p>
              </div>
            </li>
            <li data-reveal="zoom">
              <img src="/criatorio/familia.jpg" alt="Pai de Renato segurando um galo no criatório" width={1200} height={630} loading="lazy" decoding="async" />
              <div>
                <time dateTime="2024-11">Novembro de 2024</time>
                <h3>Pai e filho nas origens</h3>
                <p>Visita a criatórios e participação no 2º Encontro Nacional da GSB.</p>
              </div>
            </li>
            <li data-reveal="zoom" style={{ "--d": 1 } as CSSProperties}>
              <img src="/criatorio/renato-radio.jpg" alt="Renato César Soares com uma ave GSB no colo" width={1200} height={630} loading="lazy" decoding="async" />
              <div>
                <time dateTime="2025-06-23">Junho de 2025</time>
                <h3>Convidado do Espaço AviS</h3>
                <p>Entrevista ao programa, ao vivo na Rádio Comunidade FM 105,9.</p>
              </div>
            </li>
            <li data-reveal="zoom" style={{ "--d": 2 } as CSSProperties}>
              <img src="/criatorio/simposio-b.jpg" alt="Criadores diante do painel do 2º Simpósio Mineiro de GSB e do 1º Ensaio de Pista" width={1200} height={1200} loading="lazy" decoding="async" />
              <div>
                <time dateTime="2026-03-21">Março de 2026</time>
                <h3>Rubi BH no ensaio de pista</h3>
                <p>Galinha do criatório entre os campeões do 1º ensaio de pista, no 2º Simpósio Mineiro, em Nepomuceno.</p>
              </div>
            </li>
            <li data-reveal="zoom" style={{ "--d": 3 } as CSSProperties}>
              <img src="/criatorio/encontro-3a.jpg" alt="Criadores diante do painel da ABRASB no 3º Encontro Nacional da GSB" width={1200} height={877} loading="lazy" decoding="async" />
              <div>
                <time dateTime="2026-05-23">Maio de 2026</time>
                <h3>Carcará no pódio</h3>
                <p>Galo produzido no GSB BH sobe ao pódio na pista do 3º Encontro Nacional, em Feira de Santana.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="secao" id="plantel">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>Plantel</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>Conheça as aves do GSB BH.</h2>
            <p className="lead" data-reveal style={{ "--d": 2 } as CSSProperties}>Idades e pesos correspondem à data de cada registro. As aves mostradas apresentam o trabalho do criatório e não indicam disponibilidade para venda.</p>
          </div>
          <div className="filtros plantel-filtros" role="group" aria-label="Filtrar aves do plantel">
            <button className="chip" type="button" data-filtro="todas" aria-pressed="true">Todas</button>
            <button className="chip" type="button" data-filtro="galos" aria-pressed="false">Galos e frangos</button>
            <button className="chip" type="button" data-filtro="matrizes" aria-pressed="false">Matrizes e frangas</button>
          </div>
          <div className="aves">
            <article className="ave" data-grupo="galos">
              <img src="/criatorio/xingu-2.jpg" alt="Galo Xingú, de plumagem mil flores, sobre a balança" width={1200} height={905} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Reprodutor</span>
                <h3>Xingú</h3>
                <dl>
                  <div>
                    <dt>Peso</dt>
                    <dd>5,125 kg</dd>
                  </div>
                  <div>
                    <dt>Idade</dt>
                    <dd>18 meses</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Filho do Imperador, genética Galego de Piritiba (AGP)</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="matrizes">
              <img src="/criatorio/diamantina.jpg" alt="Galinha Diamantina, de plumagem preta e branca, sobre a balança" width={1200} height={905} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Registrada na ABRASB</span>
                <h3>Diamantina</h3>
                <dl>
                  <div>
                    <dt>Peso</dt>
                    <dd>4,880 kg</dd>
                  </div>
                  <div>
                    <dt>Idade</dt>
                    <dd>9 meses, nascida em 08/2024</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Aroldo Gusmão</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="matrizes">
              <img src="/criatorio/perola.jpg" alt="Galinha Pérola sobre a balança" width={1200} height={905} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Matriz</span>
                <h3>Pérola</h3>
                <dl>
                  <div>
                    <dt>Peso</dt>
                    <dd>4,340 kg</dd>
                  </div>
                  <div>
                    <dt>Idade</dt>
                    <dd>18 meses</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Joia Sertaneja</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="matrizes">
              <img src="/criatorio/matriz-piritiba.jpg" alt="Jovem reprodutora de genética Galego de Piritiba sobre a balança" width={1200} height={905} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Jovem reprodutora</span>
                <h3>Linhagem Piritiba</h3>
                <dl>
                  <div>
                    <dt>Peso</dt>
                    <dd>4,345 kg</dd>
                  </div>
                  <div>
                    <dt>Idade</dt>
                    <dd>8 meses</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Galego de Piritiba</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="galos">
              <img src="/criatorio/filho-xingu.jpg" alt="Filho do Xingú sobre a balança" width={1200} height={905} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Jovem reprodutor</span>
                <h3>Filho do Xingú</h3>
                <dl>
                  <div>
                    <dt>Peso</dt>
                    <dd>4,220 kg</dd>
                  </div>
                  <div>
                    <dt>Idade</dt>
                    <dd>9 meses</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Linhagem Imperador, genética Galego de Piritiba</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="matrizes">
              <img src="/criatorio/filha-xingu.jpg" alt="Filha do Xingú sobre a balança" width={1200} height={905} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Franga</span>
                <h3>Filha do Xingú</h3>
                <dl>
                  <div>
                    <dt>Peso</dt>
                    <dd>3,955 kg</dd>
                  </div>
                  <div>
                    <dt>Idade</dt>
                    <dd>9 meses</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Filha direta do Xingú</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="galos">
              <img src="/criatorio/taruma.jpg" alt="Frango Tarumã no gramado" width={1200} height={905} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Recria</span>
                <h3>Tarumã</h3>
                <dl>
                  <div>
                    <dt>Idade</dt>
                    <dd>8 meses, em 08/2024</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Mestre Souza</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="galos">
              <img src="/criatorio/frango-agp.jpg" alt="Frango de 11 meses no terreiro do criatório" width={852} height={1200} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Recria</span>
                <h3>Frango de 11 meses</h3>
                <dl>
                  <div>
                    <dt>Idade</dt>
                    <dd>11 meses</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Galego de Piritiba, Criatório AGP</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="matrizes">
              <img src="/criatorio/franga-mestre.jpg" alt="Franga de plumagem pintada com 8 meses" width={960} height={1200} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Franga</span>
                <h3>Franga de 8 meses</h3>
                <dl>
                  <div>
                    <dt>Registro</dt>
                    <dd>08/2024</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Mestre Souza</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="matrizes">
              <img src="/criatorio/frangas-joia.jpg" alt="Duas frangas de 11 meses lado a lado" width={960} height={1200} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Frangas</span>
                <h3>Dupla de 11 meses</h3>
                <dl>
                  <div>
                    <dt>Registro</dt>
                    <dd>10/2024</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Rodrigo Almeida, Criadouro Joia Sertaneja</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="matrizes">
              <img src="/criatorio/frangas-aroldo.jpg" alt="Franga preta e branca de 5 meses" width={960} height={1200} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Frangas</span>
                <h3>Lote de 5 meses</h3>
                <dl>
                  <div>
                    <dt>Registro</dt>
                    <dd>01/2025</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Aroldo Gusmão</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className="ave" data-grupo="matrizes">
              <img src="/criatorio/franga-selefrango.jpg" alt="Renato César Soares com uma franga de 5 meses no colo" width={960} height={1200} loading="lazy" decoding="async" />
              <div>
                <span className="cat">Franga</span>
                <h3>Franga de 5 meses</h3>
                <dl>
                  <div>
                    <dt>Registro</dt>
                    <dd>04/2025</dd>
                  </div>
                  <div>
                    <dt>Origem</dt>
                    <dd>Genética Léo Souza, Criatório Selefrango</dd>
                  </div>
                </dl>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="secao papel" id="pesos">
        <div className="wrap">
          <div className="pesagem">
            <div className="cabeca">
              <span className="eyebrow" data-reveal>Prova de porte</span>
              <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>Peso de verdade, medido na balança.</h2>
              <p className="lead" data-reveal style={{ "--d": 2 } as CSSProperties}>As aves são pesadas em balança digital, com o visor aparecendo na foto. Não é estimativa: cada valor abaixo pode ser conferido na imagem.</p>
            </div>
            <article className="card-g" data-reveal style={{ "--d": 2 } as CSSProperties}>
              <h3>Pesagens registradas</h3>
              <p>Peso de cada ave na data do registro. Passe o mouse ou toque nas barras para ver a idade.</p>
              <div className="grafico" data-chart="pesos" />
              <p className="fonte">Fonte: fotos do plantel do GSB BH Criatório, balança Elgin DP-3005.</p>
            </article>
          </div>
          <div className="balanca balanca-prova">
            <figure data-reveal="zoom" style={{ "--d": 1 } as CSSProperties}>
              <img src="/criatorio/xingu-2.jpg" alt="Xingú na balança, visor em 5,125 kg" width={1200} height={905} loading="lazy" decoding="async" />
              <figcaption><b>Xingú</b>5,125 kg aos 18 meses</figcaption>
            </figure>
            <figure data-reveal="zoom" style={{ "--d": 2 } as CSSProperties}>
              <img src="/criatorio/diamantina.jpg" alt="Diamantina na balança, visor em 4,880 kg" width={1200} height={905} loading="lazy" decoding="async" />
              <figcaption><b>Diamantina</b>4,880 kg aos 9 meses</figcaption>
            </figure>
            <figure data-reveal="zoom" style={{ "--d": 3 } as CSSProperties}>
              <img src="/criatorio/filho-xingu.jpg" alt="Filho do Xingú na balança, visor em 4,220 kg" width={1200} height={905} loading="lazy" decoding="async" />
              <figcaption><b>Filho do Xingú</b>4,220 kg aos 9 meses</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="secao escura" id="linhagens">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>Procedência</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>De onde vem a genética do plantel.</h2>
            <p className="lead" data-reveal style={{ "--d": 2 } as CSSProperties}>O plantel reúne origens identificadas pelo nome do criador ou do criatório. Os resultados da própria seleção já aparecem na geração seguinte.</p>
          </div>
          <div className="arvore" data-reveal aria-label="Linhagem do Xingú" role="group">
            <div className="no">
              <small>Reprodutor</small>
              <b>Imperador</b>
              <span>Genética Galego de Piritiba · Criatório AGP</span>
            </div>
            <div className="no destaque-no">
              <small>Reprodutor do GSB BH</small>
              <b>Xingú</b>
              <span>5,125 kg</span>
            </div>
            <div className="filhos">
              <div className="no">
                <small>Filho</small>
                <b>Filho do Xingú</b>
                <span>4,220 kg aos 9 meses</span>
              </div>
              <div className="no">
                <small>Filha</small>
                <b>Filha do Xingú</b>
                <span>3,955 kg aos 9 meses</span>
              </div>
            </div>
          </div>
          <div className="origens">
            <article data-reveal style={{ "--d": 1 } as CSSProperties}>
              <h3>Galego de Piritiba</h3>
              <span>Criatório AGP</span>
              <p>Xingú, seus filhos, a jovem reprodutora de 4,345 kg e o frango de 11 meses.</p>
            </article>
            <article data-reveal style={{ "--d": 2 } as CSSProperties}>
              <h3>Aroldo Gusmão</h3>
              <span>Criador</span>
              <p>Diamantina, registrada na ABRASB, e as frangas de 5 meses.</p>
            </article>
            <article data-reveal style={{ "--d": 3 } as CSSProperties}>
              <h3>Joia Sertaneja</h3>
              <span>Rodrigo Almeida</span>
              <p>Pérola e a dupla de frangas de 11 meses.</p>
            </article>
            <article data-reveal style={{ "--d": 1 } as CSSProperties}>
              <h3>Mestre Souza</h3>
              <span>Criador</span>
              <p>Tarumã e a franga de 8 meses.</p>
            </article>
            <article data-reveal style={{ "--d": 2 } as CSSProperties}>
              <h3>Selefrango</h3>
              <span>Léo Souza</span>
              <p>Franga de 5 meses e a matriz Cristal, filha do galo Everest, nascido no Selefrango.</p>
            </article>
            <article data-reveal style={{ "--d": 3 } as CSSProperties}>
              <h3>Big Boy</h3>
              <span>Início do plantel</span>
              <p>As primeiras aves do criatório, em julho de 2023, eram netas do Big Boy.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="secao" id="manejo">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>Manejo</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>Como as aves vivem no GSB BH.</h2>
            <p className="lead" data-reveal style={{ "--d": 2 } as CSSProperties}>Organização, ambiente natural e prevenção fazem parte da rotina do criatório.</p>
          </div>
          <div className="praticas">
            <article data-reveal style={{ "--d": 1 } as CSSProperties}>
              <h3>Baia com ficha</h3>
              <p>Cada baia é registrada com nome, data de nascimento do lote e informações de origem.</p>
            </article>
            <article data-reveal style={{ "--d": 2 } as CSSProperties}>
              <h3>Ave identificada</h3>
              <p>Anilhas numeradas e planilhas mostram quais matrizes e reprodutores geram os melhores resultados.</p>
            </article>
            <article data-reveal style={{ "--d": 3 } as CSSProperties}>
              <h3>Corredor verde</h3>
              <p>O capim Tifton entre as baias oferece alimento fresco e forma uma barreira viva, que reduz brigas e dificulta a transmissão de doenças.</p>
            </article>
            <article data-reveal style={{ "--d": 1 } as CSSProperties}>
              <h3>Conforto térmico</h3>
              <p>Árvores, sombra natural e vegetação preservada ajudam a equilibrar a temperatura ao redor das baias.</p>
            </article>
            <article data-reveal style={{ "--d": 2 } as CSSProperties}>
              <h3>Sistema caipira</h3>
              <p>Baias amplas, com acesso à terra e ao verde, além de galhos, poleiros e luz natural como enriquecimento ambiental.</p>
            </article>
            <article data-reveal style={{ "--d": 3 } as CSSProperties}>
              <h3>Biossegurança</h3>
              <p>Espaços reservados e protocolos para aves doentes ou recém-chegadas, com alimentação balanceada para cada fase.</p>
            </article>
          </div>
          <div className="galeria galeria-manejo">
            <figure className="g1" data-reveal="zoom">
              <img src="/criatorio/estrutura.jpg" alt="Baia com placa de identificação e ficha de registro" width={1200} height={900} loading="lazy" decoding="async" />
            </figure>
            <figure className="g2" data-reveal="zoom" style={{ "--d": 1 } as CSSProperties}>
              <img src="/criatorio/galinheiros.jpg" alt="Galinheiro cercado por árvores no criatório" width={1200} height={630} loading="lazy" decoding="async" />
            </figure>
            <figure className="g3" data-reveal="zoom" style={{ "--d": 2 } as CSSProperties}>
              <img src="/criatorio/aves-galinheiro.jpg" alt="Galo e galinha em baia telada" width={1200} height={630} loading="lazy" decoding="async" />
            </figure>
            <figure className="g4" data-reveal="zoom" style={{ "--d": 3 } as CSSProperties}>
              <img src="/criatorio/corredor.jpg" alt="Corredor verde de capim entre as baias" width={1200} height={630} loading="lazy" decoding="async" />
            </figure>
            <figure className="g5" data-reveal="zoom" style={{ "--d": 4 } as CSSProperties}>
              <img src="/criatorio/ar-livre.jpg" alt="Galinhas ciscando ao ar livre" width={1200} height={630} loading="lazy" decoding="async" />
            </figure>
          </div>
          <div className="video-bloco">
            <div>
              <span className="eyebrow" data-reveal>Por dentro do criatório</span>
              <h3 data-reveal style={{ "--d": 1 } as CSSProperties}>Veja a estrutura e o manejo em vídeo.</h3>
              <p data-reveal style={{ "--d": 2 } as CSSProperties}>Renato mostra a rotina do criatório, com técnicas de manejo, alimentação e estrutura.</p>
            </div>
            <button className="video" type="button" data-video="1E8iL2sz4Mk" data-reveal="zoom" aria-label="Reproduzir vídeo sobre o GSB BH Criatório no YouTube">
              <img src="/criatorio/video-capa.jpg" alt="" width={1200} height={675} loading="lazy" decoding="async" />
              <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
            </button>
          </div>
        </div>
      </section>
      <section className="ciclo" aria-label="Ciclo de criação, do ovo à ave adulta">
        <div className="wrap ciclo-palco">
          <div className="ciclo-arte">
            <div className="palco" aria-hidden="true">
              <figure className="cena" data-cena="0">
                <img src="/criatorio/h-ovos.jpg" alt="" width={675} height={1200} loading="lazy" decoding="async" />
              </figure>
              <figure className="cena" data-cena="1">
                <img src="/criatorio/ninhada-2023.jpg" alt="" width={1200} height={905} loading="lazy" decoding="async" />
              </figure>
              <figure className="cena" data-cena="2">
                <img src="/criatorio/ninhada.jpg" alt="" width={1082} height={1200} loading="lazy" decoding="async" />
              </figure>
              <figure className="cena" data-cena="3">
                <img src="/criatorio/h-primeiras-aves.jpg" alt="" width={1200} height={1200} loading="lazy" decoding="async" />
              </figure>
              <figure className="cena" data-cena="4">
                <img src="/criatorio/biosseguranca.jpg" alt="" width={1200} height={630} loading="lazy" decoding="async" />
              </figure>
              <div className="grao" />
              <div className="hud">
                <span className="hud-fase"><b id="hud-n">01</b> / 05</span>
                <span className="hud-val" id="hud-val">37,7 °C</span>
                <span className="hud-rot" id="hud-rot">temperatura da chocadeira</span>
              </div>
              <svg className="anel" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" pathLength="100" /><circle id="anel" cx="50" cy="50" r="47" pathLength="100" /></svg>
            </div>
          </div>
          <div>
            <span className="eyebrow">Ciclo de criação</span>
            <h2 style={{ fontSize: "clamp(32px,4.4vw,52px)", margin: "14px 0 24px" }}>Do ovo à ave adulta, em câmera lenta.</h2>
            <ol className="fases">
              <li className="on">
                <b>Incubação</b>
                <small>37,5 a 37,8 °C</small>
                <p>Ovos guardados de 3 a 7 dias antes de incubar, com ovoscopia e cuidado até o nascimento.</p>
              </li>
              <li>
                <b>Eclosão</b>
                <small>21 dias</small>
                <p>O pintinho rompe a casca sozinho. Ajudar antes da hora costuma fazer mais mal do que bem.</p>
              </li>
              <li>
                <b>Pintinhos</b>
                <small>32 a 35 °C na 1ª semana</small>
                <p>A temperatura cai semana a semana. O comportamento dos pintinhos é o melhor termômetro.</p>
              </li>
              <li>
                <b>Recria e seleção</b>
                <small>até 100–120 g de ração/dia</small>
                <p>Baias separadas por idade e aves identificadas ajudam a acompanhar a evolução antes de escolher os reprodutores.</p>
              </li>
              <li>
                <b>Porte adulto</b>
                <small>fêmea 4–6 kg · macho 6–8 kg</small>
                <p>Nos exemplares maiores, o desenvolvimento corporal continua até 1 a 2 anos de idade.</p>
              </li>
            </ol>
          </div>
          <div className="barra-ciclo">
            <i />
          </div>
        </div>
      </section>
      <section className="secao escura">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>A raça em números</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>O que os dados dizem sobre a GSB.</h2>
            <p className="lead" data-reveal style={{ "--d": 2 } as CSSProperties}>Referências gerais da raça, tiradas dos artigos técnicos do blog, com fonte em cada gráfico. Passe o mouse ou toque nas barras para ver os valores.</p>
          </div>
          <div className="graficos">
            <article className="card-g" data-reveal style={{ "--d": 1 } as CSSProperties}>
              <h3>Peso adulto comparado</h3>
              <p>GSB frente às outras raças gigantes mais conhecidas no Brasil.</p>
              <div className="grafico" data-chart="racas" />
              <p className="fonte">Fonte: artigo “Sertaneja Balão x Índio Gigante x Brahma”. Índio Gigante: mínimo exigido no padrão da associação. Brahma: padrão americano (1874).</p>
            </article>
            <article className="card-g" data-reveal style={{ "--d": 2 } as CSSProperties}>
              <h3>Postura anual</h3>
              <p>Faixa da raça em boas condições de manejo.</p>
              <div className="grafico" data-chart="postura" />
              <p className="fonte">Fonte: artigo “Quantos ovos a Galinha GSB põe por ano?”.</p>
            </article>
            <article className="card-g" data-reveal style={{ "--d": 1 } as CSSProperties}>
              <h3>Consumo diário de ração</h3>
              <p>Gramas por ave por dia em cada fase. Em dourado, a variação da faixa.</p>
              <div className="grafico" data-chart="racao" />
              <p className="fonte">Fonte: artigo “Quanto custa criar Galinha GSB?”. Valores de referência, Minas Gerais, setembro de 2026.</p>
            </article>
            <article className="card-g" data-reveal style={{ "--d": 2 } as CSSProperties}>
              <h3>Investimento inicial</h3>
              <p>Do valor mínimo (verde) ao máximo (vermelho) para um galinheiro de até 10 aves.</p>
              <div className="grafico" data-chart="custo" />
              <p className="fonte">Fonte: artigo “Quanto custa criar Galinha GSB?”. Preços praticados em Minas Gerais, setembro de 2026.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="secao">
        <div className="wrap origem origem-clara">
          <div className="mapa" data-reveal="esq">
            <svg viewBox="0 0 440 450" role="img" aria-label="Mapa do Brasil com Baixa Grande, na Bahia, origem da raça, e Esmeraldas, em Minas Gerais, onde fica o GSB BH Criatório"><defs><filter id="brilho" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter></defs> <image href="/criatorio/mapa-brasil.svg" width="440" height="450" /> <text x="315.6" y="209.6" className="uf">BAHIA</text> <text x="325.6" y="258.8" className="uf" textAnchor="end">MINAS GERAIS</text> <path className="rota" d="M378.1 198.8 Q323.2 244.3 332.2 288.1" fill="none" stroke="#f2cf6b" strokeWidth="1.6" strokeDasharray="4 5" strokeLinecap="round" /> <circle cx="378.1" cy="198.8" r="14" fill="#e2b33a" opacity="0.55" filter="url(#brilho)" /> <circle className="pulso" cx="378.1" cy="198.8" r="6" fill="#e2b33a" /> <circle cx="378.1" cy="198.8" r="5.5" fill="#e2b33a" stroke="#0e2418" strokeWidth="2" /> <circle className="pulso" cx="332.2" cy="288.1" r="5" fill="#9fd4b1" style={{ animationDelay: "-1.2s" }} /> <circle cx="332.2" cy="288.1" r="5" fill="#f7f0e1" stroke="#0e2418" strokeWidth="2" /> <g className="rotulo"><text x="374.1" y="168.8" className="cidade" textAnchor="end">Baixa Grande, BA</text><text x="374.1" y="182.8" className="sub" textAnchor="end">origem da raça · década de 1950</text></g> <g className="rotulo"><text x="320.2" y="292.1" className="cidade" textAnchor="end">Esmeraldas, MG</text><text x="320.2" y="307.1" className="sub" textAnchor="end">GSB BH Criatório</text></g></svg>
          </div>
          <div>
            <span className="eyebrow" data-reveal>Origem da raça</span>
            <h2 data-reveal style={{ "--d": 1, fontSize: "clamp(32px,4.6vw,56px)", marginTop: "14px" } as CSSProperties}>Nascida no sertão da Bahia, selecionada também em Minas.</h2>
            <p className="lead" data-reveal style={{ "--d": 2, marginTop: "18px" } as CSSProperties}>Famílias de Baixa Grande mantinham aves pesadas conhecidas como “galinhas balão”. A seleção ganhou direção por volta da década de 1950, com preferência por exemplares maiores e robustos.</p>
            <div className="linha-tempo">
              <div data-reveal style={{ "--d": 3 } as CSSProperties}><b>1860 a 1885</b>Marcos da formação do município, citados pelo material de referência do guia.</div>
              <div data-reveal style={{ "--d": 4 } as CSSProperties}><b>Década de 1950</b>A seleção das aves de grande porte ganha critério definido.</div>
              <div data-reveal style={{ "--d": 5 } as CSSProperties}><b>Hoje</b>Criadores do país inteiro trabalham a raça, e a procedência faz diferença.</div>
            </div>
          </div>
        </div>
      </section>
      <section className="secao papel">
        <div className="wrap">
          <div className="cabeca">
            <span className="eyebrow" data-reveal>Compromissos</span>
            <h2 data-reveal style={{ "--d": 1 } as CSSProperties}>Criação dentro da lei, com dados protegidos.</h2>
            <p className="lead" data-reveal style={{ "--d": 2 } as CSSProperties}>Bem-estar animal, defesa sanitária, respeito à fauna silvestre e proteção dos seus dados pessoais. Tudo explicado em linguagem simples.</p>
          </div>
          <div className="compromissos">
            <Link to="/privacidade" className="comp" data-reveal style={{ "--d": 1 } as CSSProperties} hash="lgpd">
              <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg></span>
              <span className="lei">LEI 13.709/2018 · LGPD</span>
              <h3>Seus dados, com finalidade clara</h3>
              <p>Coletamos só o necessário para responder e reservar. Você pode pedir acesso, correção ou exclusão quando quiser.</p>
            </Link>
            <Link to="/privacidade" className="comp" data-reveal style={{ "--d": 2 } as CSSProperties} hash="bem-estar">
              <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-4.5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.5-7 11-7 11z" /></svg></span>
              <span className="lei">CF ART. 225 · LEI 9.605/1998</span>
              <h3>Bem-estar e preservação da raça</h3>
              <p>Espaço, alimentação, sombra, água e transporte adequados, e seleção responsável para conservar a genética da GSB.</p>
            </Link>
            <Link to="/privacidade" className="comp" data-reveal style={{ "--d": 3 } as CSSProperties} hash="ibama">
              <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 21c0-9 5-15 14-16-1 9-7 14-14 16z" /><path d="M5 21l7-7" /></svg></span>
              <span className="lei">IBAMA · MAPA · DEFESA SANITÁRIA</span>
              <h3>Fauna silvestre protegida</h3>
              <p>A GSB é ave doméstica. Não comercializamos fauna silvestre e protegemos o galinheiro sem abater predadores nativos.</p>
            </Link>
          </div>
        </div>
      </section>
      <section className="secao" id="contato" style={{ paddingTop: "clamp(50px,7vw,90px)" }}>
        <div className="wrap">
          <div className="chamada" data-reveal="zoom">
            <div>
              <span className="eyebrow" style={{ color: "#f2cf6b" }}>Fale com o criatório</span>
              <h2 style={{ marginTop: "14px" }}>Quer conhecer melhor o plantel?</h2>
              <p className="lead" style={{ color: "rgba(255,255,255,0.82)", marginTop: "14px" }}>Tire dúvidas sobre as linhagens, a criação e a próxima ninhada direto com o GSB BH Criatório.</p>
            </div>
            <div className="acoes">
              <a className="btn zap" href={href("Olá! Vim pelo site e quero saber mais sobre o GSB BH Criatório.")} target="_blank" rel="noopener noreferrer"><svg><use href="#i-zap" /></svg>Chamar no WhatsApp</a>
              <a className="btn ghost" href={CRIATORIO.instagram} target="_blank" rel="noopener noreferrer">Ver o Instagram</a>
              <Link to="/catalogo" className="btn ghost">Ver a loja</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

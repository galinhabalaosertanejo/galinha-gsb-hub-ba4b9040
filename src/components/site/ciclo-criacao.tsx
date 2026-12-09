import { Link } from "@tanstack/react-router";

// "Do ovo à galinha adulta": as 5 fases da criação, cada uma ligada ao
// capítulo do Guia da GSB. É uma sequência real, por isso é numerada.
// Os números vêm do Guia publicado (reprodução, pintinhos, manejo, seleção e sanidade).

const CICLO = [
  {
    to: "/guia/reproducao",
    title: "Incubação",
    fact: "37,5 a 37,8 °C na chocadeira",
    text: "Ovos guardados de 3 a 7 dias antes de incubar, ovoscopia e cuidados até o nascimento.",
  },
  {
    to: "/guia/pintinhos",
    title: "Pintinhos",
    fact: "32 a 35 °C na 1ª semana",
    text: "A temperatura cai semana a semana. O comportamento dos pintinhos é o melhor termômetro.",
  },
  {
    to: "/guia/alimentacao",
    title: "Recria e manejo",
    fact: "Até 100 a 120 g de ração por dia",
    text: "Poleiros baixos, ninhos largos e espaço à altura de uma ave que passa dos 6 kg.",
  },
  {
    to: "/guia/selecao",
    title: "Seleção",
    fact: "Três rodadas de avaliação",
    text: "Entre 6 e 8 semanas, entre 12 e 16 semanas e na maturidade, antes de escolher os reprodutores.",
  },
  {
    to: "/guia/sanidade",
    title: "Sanidade",
    fact: "Quarentena mínima de 14 dias",
    text: "Observação diária, vacinação com orientação veterinária e cuidado com aves que chegam.",
  },
];

export function CicloCriacao({ className = "", id }: { className?: string; id?: string }) {
  return (
    <section id={id} aria-labelledby="ciclo-titulo" className={className}>
      <div className="max-w-[62ch]">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Guia da GSB</p>
        <h2 id="ciclo-titulo" className="mt-1.5 font-display text-[clamp(1.875rem,3.6vw,2.375rem)] font-medium leading-[1.08]">
          Do ovo à galinha adulta
        </h2>
        <p className="mt-2 text-[15.5px] text-muted-foreground">
          O que muda em cada fase da criação. Cada etapa abre o capítulo do Guia da GSB sobre o assunto.
        </p>
      </div>
      <ol className="mt-[26px] grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {CICLO.map((etapa, i) => (
          <li key={etapa.to}>
            <Link to={etapa.to as "/"} className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span
                aria-hidden="true"
                className="mb-2.5 grid h-7 w-7 place-items-center rounded-full bg-brand-green text-[13px] font-bold text-white"
              >
                {i + 1}
              </span>
              <h3 className="font-display text-[19px] font-medium group-hover:text-primary">{etapa.title}</h3>
              <small className="my-1.5 inline-block rounded-[10px] bg-muted px-2.5 py-[3px] text-xs font-bold text-brand-green dark:text-accent-warm">
                {etapa.fact}
              </small>
              <p className="text-[13.5px] leading-relaxed text-muted-foreground">{etapa.text}</p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Propaganda de afiliado do Mercado Livre. rel="sponsored" avisa o Google que o link é pago. */
const LINK = "https://meli.la/2bYaggv";

export function PropagandaAlimentador() {
  return (
    <a className="propaganda" href={LINK} target="_blank" rel="sponsored noopener">
      <img
        className="pg-larga"
        src="/criatorio/propaganda-alimentador.webp"
        alt="Alimentador automático para galinhas. Programe os horários da ração e facilite o manejo diário. Ver no Mercado Livre. Link de afiliado."
        width={1981}
        height={498}
        loading="lazy"
        decoding="async"
      />
      <span className="pg-alta">
        <img src="/criatorio/propaganda-alimentador-celular.webp" alt="" width={886} height={500} loading="lazy" decoding="async" />
        <strong>Alimentador automático para galinhas</strong>
        <span>Programe os horários da ração e facilite o manejo diário.</span>
        <b>Ver no Mercado Livre →</b>
        <small>Link de afiliado</small>
      </span>
    </a>
  );
}

import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

// Faixa fina no topo enquanto a próxima página busca os dados no servidor.
// Sem ela, o endereço mudava mas a tela ficava parada até 2 s, e parecia
// que o clique não tinha funcionado.
export function BarraCarregando() {
  const carregando = useRouterState({ select: (s) => s.status === "pending" });
  const [fase, setFase] = useState<"oculta" | "indo" | "fim">("oculta");

  useEffect(() => {
    if (carregando) {
      setFase("indo");
      return;
    }
    setFase((f) => (f === "indo" ? "fim" : f));
    const t = window.setTimeout(() => setFase("oculta"), 400);
    return () => window.clearTimeout(t);
  }, [carregando]);

  if (fase === "oculta") return null;
  return (
    <div className={`barra-carregando ${fase}`} role="progressbar" aria-label="Carregando a página" aria-busy={fase === "indo"}>
      <i />
    </div>
  );
}

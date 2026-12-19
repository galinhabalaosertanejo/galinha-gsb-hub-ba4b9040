import { useSyncExternalStore } from "react";

// "Câmera lenta" do cabeçalho: ligada por padrão. O CSS lê --slow e as
// animações em JavaScript usam ritmo() e duracao().

const KEY = "gsb-lento";
const ouvintes = new Set<() => void>();
let ligado = true;

function aplicar(on: boolean) {
  ligado = on;
  document.documentElement.style.setProperty("--slow", on ? "2.2" : "1");
  ouvintes.forEach((f) => f());
}

/** Recupera a escolha salva (chamado ao montar o cabeçalho). */
export function iniciarLento() {
  let salvo: string | null = null;
  try {
    salvo = localStorage.getItem(KEY);
  } catch {
    /* armazenamento indisponível */
  }
  aplicar(salvo !== "0");
}

export function alternarLento() {
  aplicar(!ligado);
  try {
    localStorage.setItem(KEY, ligado ? "1" : "0");
  } catch {
    /* vale só nesta visita */
  }
}

export const useLento = () =>
  useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => ligado,
    () => true,
  );

/** Velocidade das penas. */
export const ritmo = () => (ligado ? 0.32 : 1);
/** Multiplicador da duração das animações. */
export const duracao = () => (ligado ? 2.2 : 1);

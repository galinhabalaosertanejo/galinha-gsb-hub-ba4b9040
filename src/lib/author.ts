import { CRIATORIO } from "./criatorio";

// Quem assina o conteúdo do site (blog e Guia): o criatório responsável. Se
// entrarem outros autores, trocar por páginas /autor/$slug geradas a partir da
// tabela de autores.
export const AUTHOR = {
  name: CRIATORIO.nome,
  path: "/autor/gsb-bh-criatorio",
  role: "Criatório de Sertaneja Balão em Esmeraldas, MG",
} as const;

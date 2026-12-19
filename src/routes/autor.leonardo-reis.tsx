import { createFileRoute, redirect } from "@tanstack/react-router";
import { AUTHOR } from "@/lib/author";

// Endereço antigo da página de autor (já indexado no Google): leva à atual.
export const Route = createFileRoute("/autor/leonardo-reis")({
  beforeLoad: () => {
    throw redirect({ to: AUTHOR.path, statusCode: 301 });
  },
});

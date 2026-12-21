import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { prisma } from "./prisma";
import { requireAdmin } from "./admin-auth";
import { exigirLimite, MIN } from "./seguranca";

export const listComments = createServerFn({ method: "GET" })
  .validator(z.object({ postId: z.string().max(64) }))
  .handler(async ({ data }) => {
    return prisma.comment.findMany({
      where: { postId: data.postId },
      orderBy: { createdAt: "asc" },
    });
  });

// Todos os comentários de todos os posts — só para o painel.
export const listAllComments = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  return prisma.comment.findMany({
    orderBy: { createdAt: "desc" },
    include: { post: { select: { title: true, slug: true } } },
  });
});

export const addComment = createServerFn({ method: "POST" })
  .validator(
    z.object({
      postId: z.string().max(64),
      name: z.string().max(80),
      text: z.string().trim().min(1).max(2000),
    }),
  )
  .handler(async ({ data }) => {
    // Até 5 comentários a cada 10 min por IP (corta robôs de spam).
    await exigirLimite("comentario", 5, 10 * MIN);
    return prisma.comment.create({
      data: {
        postId: data.postId,
        name: data.name.trim() || "Visitante",
        text: data.text.trim(),
      },
    });
  });

// Apagar comentário — só pelo painel.
export const deleteComment = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string().max(64) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    await prisma.comment.delete({ where: { id: data.id } });
    return { ok: true };
  });

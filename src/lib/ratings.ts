import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { prisma } from "./prisma";
import { exigirLimite, MIN } from "./seguranca";

// Retorna a média e o total de avaliações de um anúncio.
export const getRatingSummary = createServerFn({ method: "GET" })
  .validator(z.object({ postId: z.string().max(64) }))
  .handler(async ({ data }) => {
    const agg = await prisma.rating.aggregate({
      where: { postId: data.postId },
      _avg: { value: true },
      _count: { value: true },
    });
    return { average: agg._avg.value ?? 0, count: agg._count.value };
  });

// Nota que o visitante atual (identificado por ownerKey) já deu neste anúncio.
export const getMyRating = createServerFn({ method: "GET" })
  .validator(z.object({ postId: z.string().max(64), ownerKey: z.string().max(100) }))
  .handler(async ({ data }) => {
    const rating = await prisma.rating.findUnique({
      where: { postId_ownerKey: { postId: data.postId, ownerKey: data.ownerKey } },
    });
    return rating?.value ?? null;
  });

// Cria ou atualiza a nota do visitante (1 nota por pessoa por anúncio) —
// espelha ratePost do mock-store.ts.
export const ratePost = createServerFn({ method: "POST" })
  .validator(
    z.object({
      postId: z.string().max(64),
      ownerKey: z.string().max(100),
      value: z.number().min(1).max(5),
    }),
  )
  .handler(async ({ data }) => {
    // Dificulta encher um produto de notas falsas: no máximo 3 notas por IP
    // em cada produto por dia e 20 notas por IP por hora no total.
    await exigirLimite("nota", 20, 60 * MIN);
    await exigirLimite("nota-produto", 3, 24 * 60 * MIN, data.postId);
    const value = Math.round(data.value);
    return prisma.rating.upsert({
      where: { postId_ownerKey: { postId: data.postId, ownerKey: data.ownerKey } },
      update: { value },
      create: { postId: data.postId, ownerKey: data.ownerKey, value },
    });
  });

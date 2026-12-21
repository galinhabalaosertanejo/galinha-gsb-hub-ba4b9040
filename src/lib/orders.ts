import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { prisma } from "./prisma";
import { requireAdmin } from "./admin-auth";
import { requireCustomer } from "./customers";
import { exigirLimite, MIN } from "./seguranca";

const texto = (max: number) => z.string().trim().max(max);

const itemSchema = z.object({
  postId: texto(64),
  title: texto(200),
  price: z.number().min(0).max(1_000_000),
  quantity: z.number().int().min(1).max(1000),
  image: texto(500).optional(),
  slug: texto(200).optional(),
});

// Salva pedido no TiDB ao confirmar no checkout.
// Só para cliente logado (a sessão vem do cookie, não do navegador), com
// tamanho máximo nos campos e limite de pedidos por IP — evita lotar o banco.
export const saveOrder = createServerFn({ method: "POST" })
  .validator(z.object({
    name: texto(120),
    email: z.string().trim().email().max(200),
    phone: texto(40),
    address: texto(300),
    city: texto(120),
    state: texto(40),
    zip: texto(20),
    notes: texto(2000).optional(),
    total: z.number().min(0).max(10_000_000),
    items: z.array(itemSchema).min(1).max(50),
    customerId: z.string().optional(), // ignorado: o cliente vem da sessão
  }))
  .handler(async ({ data }) => {
    const cliente = await requireCustomer();
    await exigirLimite("pedido", 10, 60 * MIN);
    try {
      const order = await prisma.order.create({
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          zip: data.zip,
          notes: data.notes ?? null,
          total: data.total,
          itemsJson: data.items,
          customerId: cliente.id,
          status: "PENDING",
        },
      });
      return { ok: true as const, id: order.id };
    } catch (err) {
      console.error("[saveOrder]", err instanceof Error ? err.message : String(err));
      return { ok: false as const, error: "Não foi possível salvar o pedido. Tente de novo." };
    }
  });

// Lista todos os pedidos para o admin (exige login do painel)
export const listOrders = createServerFn({ method: "GET" })
  .handler(async () => {
    await requireAdmin();
    try {
      const orders = await prisma.order.findMany({
        orderBy: { createdAt: "desc" },
      });
      return orders.map((o) => ({
        id: o.id,
        name: o.name,
        email: o.email,
        phone: o.phone,
        address: o.address,
        city: o.city,
        state: o.state,
        zip: o.zip,
        notes: o.notes ?? "",
        total: Number(o.total),
        status: o.status,
        createdAt: o.createdAt.toISOString(),
        items: o.itemsJson as Array<{ postId: string; title: string; price: number; quantity: number; image?: string }>,
      }));
    } catch (err) {
      console.error("[listOrders]", err);
      return [];
    }
  });

// Marca pedido como concluído (exige login do painel)
export const completeOrder = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string().max(64) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    try {
      await prisma.order.update({
        where: { id: data.id },
        data: { status: "COMPLETED" },
      });
      return { ok: true as const };
    } catch (err) {
      console.error("[completeOrder]", err instanceof Error ? err.message : String(err));
      return { ok: false as const, error: "Não foi possível atualizar o pedido." };
    }
  });

// Lista clientes cadastrados para o admin (exige login do painel)
export const listCustomers = createServerFn({ method: "GET" })
  .handler(async () => {
    await requireAdmin();
    try {
      const customers = await prisma.customer.findMany({
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, createdAt: true },
      });
      return customers.map((c) => ({
        id: c.id,
        name: c.name,
        email: c.email,
        createdAt: c.createdAt.toISOString(),
      }));
    } catch (err) {
      console.error("[listCustomers]", err);
      return [];
    }
  });

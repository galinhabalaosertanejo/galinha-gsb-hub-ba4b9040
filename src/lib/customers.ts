import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { b64url, hmac, safeEqual, exigirLimite, dentroDoLimite, ipDaRequisicao, MIN } from "./seguranca";

// ─── Sessão do cliente ────────────────────────────────────────────────────────
// Antes, o site guardava só o código do cliente no navegador e o servidor
// confiava nele: quem soubesse o código (ou o e-mail, via syncBetterAuthUser)
// lia e alterava CPF, endereço e telefone de outra pessoa.
// Agora o servidor grava um cookie HTTP-only assinado (mesmo esquema da sessão
// do painel, com outro prefixo para um não valer pelo outro) e todas as funções
// da conta leem o cliente DESSE cookie — nunca de um código vindo do navegador.

const COOKIE = "cliente_sessao";
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 dias
const utf8 = new TextEncoder();
const GENERICO = "Erro interno. Tente novamente em instantes.";

async function criarToken(id: string, passwordHash: string | null) {
  const exp = Date.now() + TTL_MS;
  const idPart = b64url.encode(utf8.encode(id));
  const sig = await hmac(`cliente.${idPart}.${exp}.${passwordHash ?? "sem-senha"}`);
  return `${idPart}.${exp}.${sig}`;
}

async function gravarSessao(id: string, passwordHash: string | null) {
  const { setCookie } = await import("@tanstack/react-start/server");
  setCookie(COOKIE, await criarToken(id, passwordHash), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: TTL_MS / 1000,
    path: "/",
  });
}

async function clienteDaSessao() {
  const { getCookie } = await import("@tanstack/react-start/server");
  const token = getCookie(COOKIE);
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [idPart, expStr, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return null;
  let id: string;
  try {
    id = new TextDecoder().decode(b64url.decode(idPart));
  } catch {
    return null;
  }
  const customer = await prisma.customer.findUnique({ where: { id } });
  if (!customer) return null;
  const esperado = await hmac(`cliente.${idPart}.${expStr}.${customer.passwordHash ?? "sem-senha"}`);
  return safeEqual(sig, esperado) ? customer : null;
}

/** Cliente logado (pelo cookie assinado) ou erro "Faça login". Só no servidor. */
export async function requireCustomer() {
  const customer = await clienteDaSessao();
  if (!customer) throw new Error("Faça login para continuar.");
  return customer;
}

// ─── Cadastro e login com senha ───────────────────────────────────────────────

export const registerCustomer = createServerFn({ method: "POST" })
  .validator(
    z.object({
      name: z.string().max(120),
      email: z.string().email().max(200),
      password: z.string().min(6).max(200),
    }),
  )
  .handler(async ({ data }) => {
    try {
      await exigirLimite("cadastro", 5, 60 * MIN);
    } catch (err) {
      return { ok: false as const, error: (err as Error).message };
    }
    try {
      const email = data.email.trim().toLowerCase();
      const existing = await prisma.customer.findUnique({ where: { email } });
      if (existing) return { ok: false as const, error: "Já existe uma conta com este e-mail." };

      const passwordHash = await bcrypt.hash(data.password, 10);
      const customer = await prisma.customer.create({
        data: { name: data.name.trim() || email, email, passwordHash },
      });
      await gravarSessao(customer.id, passwordHash);
      return { ok: true as const, customerId: customer.id };
    } catch (err) {
      console.error("[registerCustomer]", err instanceof Error ? err.message : String(err));
      return { ok: false as const, error: GENERICO };
    }
  });

export const loginCustomer = createServerFn({ method: "POST" })
  .validator(z.object({ email: z.string().email().max(200), password: z.string().max(200) }))
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    // 10 tentativas a cada 15 min por IP, e 10 por e-mail (de qualquer IP).
    const ip = await ipDaRequisicao();
    if (!dentroDoLimite(`login-cliente:${ip}`, 10, 15 * MIN) || !dentroDoLimite(`login-cliente-email:${email}`, 10, 15 * MIN)) {
      return { ok: false as const, error: "Muitas tentativas. Aguarde alguns minutos e tente de novo." };
    }
    try {
      const customer = await prisma.customer.findUnique({ where: { email } });
      if (!customer) return { ok: false as const, error: "E-mail ou senha inválidos." };

      // Conta criada via Google/OTP não tem senha — orienta o usuário
      if (!customer.passwordHash) {
        return { ok: false as const, error: "Esta conta usa login pelo Google ou código por e-mail. Use uma dessas opções." };
      }

      const valid = await bcrypt.compare(data.password, customer.passwordHash);
      if (!valid) return { ok: false as const, error: "E-mail ou senha inválidos." };

      await gravarSessao(customer.id, customer.passwordHash);
      return { ok: true as const, customerId: customer.id, name: customer.name };
    } catch (err) {
      console.error("[loginCustomer]", err instanceof Error ? err.message : String(err));
      return { ok: false as const, error: GENERICO };
    }
  });

/** Encerra a sessão do cliente (apaga o cookie). */
export const logoutCustomerSession = createServerFn({ method: "POST" }).handler(async () => {
  const { deleteCookie } = await import("@tanstack/react-start/server");
  deleteCookie(COOKIE, { path: "/" });
  return { ok: true as const };
});

// ─── Perfil (sempre do cliente logado) ───────────────────────────────────────

export const getCustomerProfile = createServerFn({ method: "GET" })
  .validator(z.object({ id: z.string().optional() }).optional()) // id ignorado: vem do cookie
  .handler(async () => {
    try {
      const customer = await clienteDaSessao();
      if (!customer) return null;
      const { id, name, email, phone, cpf, address, city, state, zip, createdAt } = customer;
      return { id, name, email, phone, cpf, address, city, state, zip, createdAt: createdAt.toISOString() };
    } catch {
      return null;
    }
  });

// ---------------------------------------------------------------------------
// Sincroniza usuário Better Auth (Google/OTP) com tabela customers.
// Chamado pelo cliente após login social/OTP bem-sucedido.
// Antes confiava no e-mail enviado pelo navegador (qualquer um pegava a conta
// de outra pessoa). Agora lê a sessão do Better Auth no servidor — o e-mail
// já foi confirmado pelo Google ou pelo código — e ignora o que veio do navegador.
// ---------------------------------------------------------------------------
export const syncBetterAuthUser = createServerFn({ method: "POST" })
  .validator(
    z
      .object({ userId: z.string().max(200), name: z.string().max(200), email: z.string().max(200) })
      .partial()
      .optional(),
  )
  .handler(async () => {
    try {
      const { getRequest } = await import("@tanstack/react-start/server");
      const { auth } = await import("./auth");
      const sessao = await auth.api.getSession({ headers: getRequest().headers });
      const user = sessao?.user;
      if (!user?.email) return { ok: false as const, error: "Sessão expirada. Entre de novo." };

      const email = user.email.trim().toLowerCase();
      let customer = await prisma.customer.findUnique({ where: { email } });
      if (customer) {
        if (!customer.userId) {
          customer = await prisma.customer.update({
            where: { email },
            data: { userId: user.id, name: user.name || customer.name },
          });
        }
      } else {
        customer = await prisma.customer.create({
          data: {
            userId: user.id,
            name: user.name || email.split("@")[0],
            email,
            passwordHash: null,
          },
        });
      }
      await gravarSessao(customer.id, customer.passwordHash);
      return { ok: true as const, customerId: customer.id, name: customer.name };
    } catch (err) {
      console.error("[syncBetterAuthUser]", err instanceof Error ? err.message : String(err));
      return { ok: false as const, error: GENERICO };
    }
  });

const opcional = (max: number) => z.string().max(max).optional();

export const updateCustomerProfile = createServerFn({ method: "POST" })
  .validator(z.object({
    id: z.string().optional(), // ignorado: vem do cookie
    name: z.string().min(1, "Informe seu nome.").max(120),
    phone: opcional(40),
    cpf: opcional(20),
    address: opcional(300),
    city: opcional(120),
    state: opcional(40),
    zip: opcional(20),
  }))
  .handler(async ({ data }) => {
    const customer = await clienteDaSessao();
    if (!customer) return { ok: false as const, error: "Sua sessão expirou. Entre de novo." };
    try {
      const { id: _ignorado, ...fields } = data;
      await prisma.customer.update({ where: { id: customer.id }, data: fields });
      return { ok: true as const };
    } catch (err) {
      console.error("[updateCustomerProfile]", err instanceof Error ? err.message : String(err));
      return { ok: false as const, error: GENERICO };
    }
  });

// ---------------------------------------------------------------------------
// Troca de senha para usuários com login e-mail + senha (do cliente logado)
// ---------------------------------------------------------------------------
export const changeCustomerPassword = createServerFn({ method: "POST" })
  .validator(z.object({
    id: z.string().optional(), // ignorado: vem do cookie
    currentPassword: z.string().max(200),
    newPassword: z.string().min(6, "Mínimo 6 caracteres.").max(200),
  }))
  .handler(async ({ data }) => {
    const customer = await clienteDaSessao();
    if (!customer) return { ok: false as const, error: "Sua sessão expirou. Entre de novo." };
    try {
      await exigirLimite("senha-cliente", 10, 15 * MIN);
    } catch (err) {
      return { ok: false as const, error: (err as Error).message };
    }
    try {
      if (!customer.passwordHash) return { ok: false as const, error: "Esta conta usa login social. Não é possível alterar a senha aqui." };

      const valid = await bcrypt.compare(data.currentPassword, customer.passwordHash);
      if (!valid) return { ok: false as const, error: "Senha atual incorreta." };

      const newHash = await bcrypt.hash(data.newPassword, 10);
      await prisma.customer.update({ where: { id: customer.id }, data: { passwordHash: newHash } });
      // A assinatura inclui o hash da senha: as outras sessões caem; esta é renovada.
      await gravarSessao(customer.id, newHash);
      return { ok: true as const };
    } catch (err) {
      console.error("[changeCustomerPassword]", err instanceof Error ? err.message : String(err));
      return { ok: false as const, error: GENERICO };
    }
  });

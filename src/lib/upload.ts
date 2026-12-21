import { createServerFn } from "@tanstack/react-start";
import { put } from "@vercel/blob";
import { z } from "zod";
import { requireAdmin } from "./admin-auth";

// Tipos aceitos. SVG fica de fora de propósito: ele pode carregar código.
const TIPOS: Record<string, string> = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/avif": "avif",
};
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB depois de decodificado

// Upload de imagem para Vercel Blob Storage — só pelo painel (exige login).
// Requer BLOB_READ_WRITE_TOKEN configurado no painel da Vercel
// (Storage → Blob → Connect Store → o token é adicionado automaticamente).
export const uploadImage = createServerFn({ method: "POST" })
  .validator(z.object({ base64: z.string().max(15_000_000), filename: z.string().max(200) }))
  .handler(async ({ data }) => {
    await requireAdmin();

    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) {
      throw new Error(
        "BLOB_READ_WRITE_TOKEN não configurado. Ative o Vercel Blob em Storage → Blob no painel da Vercel.",
      );
    }

    // Separa o prefixo "data:image/webp;base64," do conteúdo real
    const m = /^data:([a-z/+.-]+);base64,(.+)$/i.exec(data.base64);
    if (!m) throw new Error("Formato de imagem inválido.");
    const contentType = m[1].toLowerCase();
    const ext = TIPOS[contentType];
    if (!ext) throw new Error("Envie uma imagem JPG, PNG, WEBP, GIF ou AVIF.");

    const buffer = Buffer.from(m[2], "base64");
    if (buffer.length === 0) throw new Error("Imagem vazia.");
    if (buffer.length > MAX_BYTES) throw new Error("Imagem muito grande (máximo 10 MB).");

    // Nome único: timestamp + nome original com extensão correta
    const safeName = data.filename.replace(/[^a-z0-9._-]/gi, "_").replace(/\.[^.]+$/, "").slice(0, 80);
    const blobName = `gsb/${Date.now()}-${safeName}.${ext}`;

    const blob = await put(blobName, buffer, {
      access: "public",
      contentType,
      token,
    });

    return { url: blob.url };
  });

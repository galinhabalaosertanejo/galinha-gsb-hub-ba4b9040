/**
 * Cria a estrutura .vercel/output/ (Build Output API v3) a partir do
 * dist/ gerado pelo vite build, para que o Vercel sirva o site
 * corretamente com SSR + Prisma em Node.js runtime.
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'fs';

const OUT = '.vercel/output';

// Limpa output anterior
if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });

mkdirSync(`${OUT}/static`, { recursive: true });
mkdirSync(`${OUT}/functions/ssr.func`, { recursive: true });

// 1. Assets estáticos (JS/CSS/imagens)
cpSync('dist/client', `${OUT}/static`, { recursive: true });
console.log('✓ dist/client → .vercel/output/static');

// 2. Bundle do servidor SSR
cpSync('dist/server', `${OUT}/functions/ssr.func`, { recursive: true });
console.log('✓ dist/server → .vercel/output/functions/ssr.func');

// 3. Prisma client (binário nativo necessário em runtime)
// Copiamos em dois lugares: dentro de node_modules/ (para imports externos)
// e na raiz da função (para quando o Prisma está bundlado e resolve relativo ao bundle)
const fnModules = `${OUT}/functions/ssr.func/node_modules`;
mkdirSync(fnModules, { recursive: true });
cpSync('node_modules/.prisma',        `${fnModules}/.prisma`,                        { recursive: true });
cpSync('node_modules/@prisma/client', `${fnModules}/@prisma/client`,                 { recursive: true });
cpSync('node_modules/.prisma',        `${OUT}/functions/ssr.func/.prisma`,            { recursive: true });
console.log('✓ Prisma client incluído na função (node_modules + raiz)');

// 4. Adapter Node.js → Fetch API (ESM — .mjs, compatível com Node.js 22 na Vercel)
writeFileSync(`${OUT}/functions/ssr.func/adapter.mjs`, `
import serverModule from './server.js';

export default async function handler(req, res) {
  // Erros ficam só no log da Vercel. Antes, em caso de falha, o texto técnico do
  // erro era anexado à página e qualquer visitante podia lê-lo.
  try {
    const protocol = req.headers['x-forwarded-proto'] || 'https';
    const host     = req.headers['x-forwarded-host'] || req.headers.host || 'localhost';
    const url      = new URL(req.url, \`\${protocol}://\${host}\`);

    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (v != null && k !== 'connection' && k !== 'keep-alive') {
        headers.append(k, Array.isArray(v) ? v.join(', ') : String(v));
      }
    }

    let body;
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      if (chunks.length) body = Buffer.concat(chunks);
    }

    const request = new Request(url.toString(), {
      method: req.method,
      headers,
      body: body ?? undefined,
    });

    const response = await serverModule.fetch(request, {}, { waitUntil: () => {} });

    res.statusCode = response.status;
    for (const [k, v] of response.headers.entries()) {
      if (k !== 'set-cookie') res.setHeader(k, v);
    }
    // Vários cookies na mesma resposta (ex.: login) precisam ir todos juntos.
    const cookies = response.headers.getSetCookie?.() ?? [];
    if (cookies.length) res.setHeader('set-cookie', cookies);

    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (e) {
    console.error('[adapter]', e);
    res.statusCode = 500;
    res.setHeader('content-type', 'text/html; charset=utf-8');
    res.end('<!doctype html><meta charset="utf-8"><title>Erro</title><p style="font-family:sans-serif;padding:2rem">Ocorreu um erro. Tente novamente em instantes.</p>');
  }
}
`);

// 5. Grava .env na função para que o Prisma leia DATABASE_URL em runtime
//    (o build roda no CI da Vercel que tem acesso às env vars do projeto)
const dbUrl = process.env.DATABASE_URL;
if (dbUrl) {
  writeFileSync(`${OUT}/functions/ssr.func/.env`, `DATABASE_URL="${dbUrl}"\n`);
  console.log('✓ .env gravado na função com DATABASE_URL');
} else {
  console.warn('⚠ DATABASE_URL não encontrada no ambiente de build — .env não gerado');
}

// 6. Configuração da função Vercel (Node.js runtime)
// O bundle do servidor (server.js + assets/*.js) é ESM. Sem "type": "module",
// o Node 22 da Vercel carrega server.js como CommonJS e quebra no `export`
// (FUNCTION_INVOCATION_FAILED). O Prisma tem package.json próprio (CommonJS).
writeFileSync(`${OUT}/functions/ssr.func/package.json`, JSON.stringify({ type: 'module' }, null, 2));

writeFileSync(`${OUT}/functions/ssr.func/.vc-config.json`, JSON.stringify({
  runtime: 'nodejs22.x', // Node 20 foi descontinuado na Vercel (deploy recusado)
  handler: 'adapter.mjs',
  launcherType: 'Nodejs',
  maxDuration: 30,
}, null, 2));

// 7. Roteamento: assets estáticos do CDN, tudo mais → SSR
// NOTA: Vercel trata /api/* como namespace reservado para Serverless Functions.
// Sem uma rota explícita antes do `handle: filesystem`, qualquer request para
// /api/* retorna 404 do edge sem sequer chegar na nossa função SSR.
// A rota explícita abaixo garante que /api/* é encaminhado para o SSR primeiro.
writeFileSync(`${OUT}/config.json`, JSON.stringify({
  version: 3,
  routes: [
    // Cabeçalhos de proteção também nas fotos, PDF e arquivos fixos
    {
      src: '/(.*)',
      headers: {
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'SAMEORIGIN',
        'referrer-policy': 'strict-origin-when-cross-origin',
      },
      continue: true,
    },
    {
      src: '^/assets/(.+)',
      headers: { 'cache-control': 'public, max-age=31536000, immutable' },
      continue: true,
    },
    // Força /api/* para o SSR antes da checagem de filesystem,
    // evitando que o Vercel intercepte o namespace reservado /api/
    { src: '^/api/(.*)', dest: '/ssr' },
    { handle: 'filesystem' },
    { src: '/(.*)', dest: '/ssr' },
  ],
}, null, 2));

console.log('✓ .vercel/output criado com sucesso');

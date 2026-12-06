import { createReadStream, existsSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { cp } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/*
 * Publica o Storybook e o Widgetbook dentro do Hub, num endereço só:
 *   /storybook   ← apps/storybook-react/storybook-static  (pnpm --filter storybook-react build-storybook)
 *   /widgetbook  ← apps/widgetbook-flutter/build/web      (pnpm --filter widgetbook-flutter build-widgetbook)
 *
 * No build, copia as pastas para o dist. No dev, serve as mesmas pastas, para os links
 * funcionarem igual. Pasta que ainda não foi gerada só gera um aviso: o Hub continua.
 */

const apps = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const SITES = [
  { base: '/storybook', dir: path.join(apps, 'storybook-react/storybook-static'), build: 'pnpm --filter storybook-react build-storybook' },
  { base: '/widgetbook', dir: path.join(apps, 'widgetbook-flutter/build/web'), build: 'pnpm --filter widgetbook-flutter build-widgetbook' },
];

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8',
};

const missing = (site) => `[docs-sites] ${site.base}: pasta não encontrada (${site.dir}). Gere com: ${site.build}`;

/** Arquivo pedido dentro da pasta do site; pasta vira index.html. Nunca sai da pasta. */
function resolveFile(site, pathname) {
  const relative = decodeURIComponent(pathname.slice(site.base.length)) || '/';
  const file = path.join(site.dir, relative);
  if (!file.startsWith(site.dir)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) return path.join(file, 'index.html');
  return file;
}

/** Estilo do bloco para IA no /storybook, enquanto o Storybook carrega (lá não há tokens). */
const STORYBOOK_AI_STYLE = `<style>
.aiaddr{max-width:760px;margin:0 auto;padding:48px 24px;font:15px/1.6 system-ui,sans-serif}
.aiaddr code{font:13px ui-monospace,Consolas,monospace}
.aiaddr__components{display:flex;flex-wrap:wrap;gap:4px 16px;list-style:none;padding:0}
</style>`;

/**
 * O Storybook monta a página com JavaScript: uma IA que lê o endereço só vê "Storybook".
 * Aqui o index.html ganha título e descrição reais, o link para o mapa em texto e, dentro
 * do #root (que o Storybook substitui ao carregar), o bloco "Para assistentes de IA" que o
 * Hub gera em /ai/endereco.html (lib/ai-address.ts).
 */
function storybookForAi(out, logger) {
  const block = path.join(out, 'ai/endereco.html');
  const shell = path.join(out, 'storybook/index.html');
  if (!existsSync(block) || !existsSync(shell)) return;
  const html = readFileSync(shell, 'utf8')
    .replace(/<title>[^<]*<\/title>/, '<title>Componentes React do Giro Design System — Storybook</title>')
    .replace(
      '</head>',
      `<meta name="description" content="Props, estados e exemplos de cada componente React do Giro Design System." />
<link rel="alternate" type="text/markdown" title="Giro para IA" href="/ai/instrucoes.md" />
${STORYBOOK_AI_STYLE}
</head>`,
    )
    .replace('<div id="root"></div>', `<div id="root">${readFileSync(block, 'utf8')}</div>`);
  writeFileSync(shell, html);
  rmSync(block);
  logger.info('/storybook legível pela IA.');
}

export default function docsSites() {
  return {
    name: 'giro-docs-sites',
    hooks: {
      'astro:server:setup': ({ server, logger }) => {
        for (const site of SITES) if (!existsSync(site.dir)) logger.warn(missing(site));

        server.middlewares.use((req, res, next) => {
          const pathname = (req.url ?? '').split('?')[0];
          const site = SITES.find((s) => pathname === s.base || pathname.startsWith(`${s.base}/`));
          if (!site || !existsSync(site.dir)) return next();

          // Sem a barra final, os caminhos relativos do site quebram.
          if (pathname === site.base) {
            res.writeHead(301, { Location: `${site.base}/${req.url.slice(site.base.length)}` });
            return res.end();
          }

          const file = resolveFile(site, pathname);
          if (!file || !existsSync(file)) return next();
          res.setHeader('Content-Type', TYPES[path.extname(file)] ?? 'application/octet-stream');
          createReadStream(file).pipe(res);
        });
      },

      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        for (const site of SITES) {
          if (!existsSync(site.dir)) {
            logger.warn(missing(site));
            continue;
          }
          await cp(site.dir, path.join(out, site.base), { recursive: true });
          logger.info(`${site.base} copiado para o dist.`);
        }
        storybookForAi(out, logger);
      },
    },
  };
}

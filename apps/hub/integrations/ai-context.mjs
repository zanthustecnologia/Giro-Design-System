import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { htmlToMarkdown } from './lib/html-to-md.mjs';

/*
 * Giro para IA, no fim do build:
 *   1. gera o markdown de cada página listada em /ai/index.json (mesmo caminho, com .md) e,
 *      nas diretrizes e nos padrões, anota no índice os componentes que a página cita (o
 *      mapa de relações que o painel Giro para IA usa para completar o foco da tarefa); anota
 *      também tudo o que o @giro-ds/react exporta, para o painel conferir o código colado;
 *   2. junta tudo em /ai/giro-completo.md, para anexar numa IA que não abre links;
 *   3. confere que nada falta: toda página publicada tem markdown (menos as de WITHOUT_AI),
 *      todo componente exportado pelo @giro-ds/react tem página, e nenhuma página documenta
 *      um componente que não existe, e toda página com markdown tem o link visível para ele;
 *   4. confere que nenhum link leva a um arquivo ou a uma âncora que não existe.
 * Se a conferência falhar, o build falha: a IA não pode ir buscar algo e não encontrar.
 */

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

/**
 * O que o @giro-ds/react exporta (sem os apelidos `G_`):
 * - `all`: todos os nomes, inclusive tipos e o que vem de outros pacotes;
 * - `components`: o que sai das pastas de componentes (`from './…'`), que precisa ter página.
 */
function reactExports() {
  const source = readFileSync(path.join(repo, 'packages/react/src/components/index.ts'), 'utf8')
    .split('\n')
    .filter((line) => !line.trim().startsWith('//'))
    .join('\n');
  const all = new Set();
  const components = new Set();
  for (const [, typeOnly, specifiers, from] of source.matchAll(/export\s+(type\s+)?\{([^}]*)\}\s*from\s*'([^']+)'/g)) {
    for (const raw of specifiers.split(',')) {
      const spec = raw.trim();
      if (!spec) continue;
      const isType = Boolean(typeOnly) || spec.startsWith('type ');
      const name = spec.replace(/^type\s+/, '').split(/\s+as\s+/).pop().trim();
      if (name.startsWith('G_')) continue;
      all.add(name);
      if (!isType && from.startsWith('./')) components.add(name);
    }
  }
  return { all, components };
}

/**
 * Páginas publicadas que ficam de fora do conteúdo para IA, de propósito: a inicial, o admin,
 * o blog e o que só existe no navegador, sem texto no HTML (o playground de /temas, o
 * Storybook e o Widgetbook). Qualquer outra página sem versão para IA faz o build falhar.
 */
const WITHOUT_AI = /^\/($|admin$|temas$|blog(\/|$)|storybook(\/|$)|widgetbook(\/|$))/;

/** Grupos de página que ganham o mapa de relações. */
const RELATED_GROUPS = ['Diretrizes', 'Padrões'];
/** Citações para um componente entrar no mapa de uma página: uma só é de passagem. */
const RELATED_MIN = 2;

/** Os componentes que o texto cita pelo nome, do mais citado ao menos. */
function mentions(markdown, names) {
  return names
    .map((name) => [name, (markdown.match(new RegExp(`(?<![A-Za-z])${name}(?![A-Za-z])`, 'g')) ?? []).length])
    .filter(([, count]) => count >= RELATED_MIN)
    .sort((a, b) => b[1] - a[1])
    .map(([name]) => name);
}

/**
 * O markdown de uma página do índice, como a IA recebe: o título, a linha de origem e o
 * conteúdo do <main>. `markdown` é só o conteúdo (para o mapa de relações).
 */
function pageMarkdown(html, page, site) {
  const { markdown } = htmlToMarkdown(html, { site, path: page.path });
  const source = `> Giro Design System · página: ${site}${page.path} · markdown: ${site}${page.markdown}`;
  const lines = markdown.split('\n');
  const body = lines[0].startsWith('# ') ? [lines[0], '', source, ...lines.slice(1)] : [`# ${page.title}`, '', source, '', ...lines];
  return { markdown, text: `${body.join('\n')}\n` };
}

/** O link "Ver em Markdown" do topo (chrome/Breadcrumb.astro). */
const htmlHasLink = (html, markdown) => html.includes(`class="crumbs-row__markdown" href="${markdown}"`);

const listMarkdown = (dir) =>
  readdirSync(dir, { recursive: true })
    .map((file) => path.join(dir, String(file)))
    .filter((file) => file.endsWith('.md') && statSync(file).isFile());

export default function aiContext() {
  return {
    name: 'giro-ai-context',
    hooks: {
      // No servidor de desenvolvimento, o markdown das páginas (/fundamentos/cores.md) não
      // existe em disco: sai na hora, da página servida, pela mesma conversão do build. Assim
      // o modo Texto do console funciona também em desenvolvimento.
      'astro:server:setup': ({ server, logger }) => {
        server.middlewares.use(async (req, res, next) => {
          const pathname = (req.url ?? '').split('?')[0];
          if (req.method !== 'GET' || !pathname.endsWith('.md') || pathname.startsWith('/ai/')) return next();
          try {
            const origin = `http://${req.headers.host}`;
            const index = await (await fetch(`${origin}/ai/index.json`)).json();
            const page = index.pages.find((item) => item.markdown === decodeURI(pathname));
            if (!page) return next();
            const response = await fetch(`${origin}${page.path}`);
            if (!response.ok) return next();
            const { text } = pageMarkdown(await response.text(), page, index.site);
            res.writeHead(200, { 'Content-Type': 'text/markdown; charset=utf-8' });
            res.end(text);
          } catch (error) {
            logger.warn(`markdown de ${pathname}: ${error.message}`);
            next();
          }
        });
      },
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const indexFile = path.join(out, 'ai/index.json');
        if (!existsSync(indexFile)) throw new Error('[ai-context] /ai/index.json não foi gerado.');
        const index = JSON.parse(readFileSync(indexFile, 'utf8'));
        const { site } = index;
        const errors = [];

        const exported = reactExports();
        // Tudo o que o @giro-ds/react exporta: o painel confere os imports do código colado.
        index.exports = [...exported.all].sort();

        // 1. Markdown das páginas e o mapa de relações.
        const pageFiles = [];
        const componentNames = index.components.map((component) => component.name);
        for (const page of index.pages) {
          page.components = [];
          const html = path.join(out, page.path, 'index.html');
          if (!existsSync(html)) {
            errors.push(`página listada sem HTML: ${page.path}`);
            continue;
          }
          // As IAs que leem a página como as pessoas não veem os endereços ocultos: o link fica à vista.
          if (!htmlHasLink(readFileSync(html, 'utf8'), page.markdown)) errors.push(`página sem o link visível para o markdown: ${page.path} (use o Breadcrumb)`);
          let markdown;
          let text;
          try {
            ({ markdown, text } = pageMarkdown(readFileSync(html, 'utf8'), page, site));
          } catch (error) {
            errors.push(`página sem conteúdo legível: ${page.path} (${error.message})`);
            continue;
          }
          const file = path.join(out, page.markdown);
          writeFileSync(file, text);
          pageFiles.push(file);
          if (RELATED_GROUPS.includes(page.group)) page.components = mentions(markdown, componentNames);
        }
        writeFileSync(indexFile, JSON.stringify(index));

        // 2. Nada falta, nada é inventado.
        const listed = new Set(index.pages.map((page) => page.path));
        for (const file of readdirSync(out, { recursive: true }).map(String)) {
          if (path.basename(file) !== 'index.html') continue;
          const page = `/${path.dirname(file).split(path.sep).join('/')}`.replace(/\/\.?$/, '') || '/';
          if (!listed.has(page) && !WITHOUT_AI.test(page)) errors.push(`página sem versão para IA: ${page} (liste em ai/ai.ts ou em WITHOUT_AI)`);
        }
        const documented = new Set(index.components.flatMap((component) => component.exports));
        for (const name of exported.components) if (!documented.has(name)) errors.push(`componente exportado sem página para IA: ${name}`);
        for (const name of documented) if (!exported.all.has(name)) errors.push(`página para IA de algo que o @giro-ds/react não exporta: ${name}`);

        // 3. Tudo num arquivo.
        const read = (file) => readFileSync(path.join(out, file), 'utf8').trim();
        const parts = [
          read(index.files.instructions),
          read(index.files.tokens),
          ...index.components.map((component) => read(component.markdown)),
          ...index.flutter.map((component) => read(component.markdown)),
          ...index.pages.filter((page) => existsSync(path.join(out, page.markdown))).map((page) => read(page.markdown)),
        ];
        writeFileSync(path.join(out, index.files.everything), `${parts.join('\n\n---\n\n')}\n`);

        // 4. Nenhum link leva a lugar nenhum.
        const storybookBuilt = existsSync(path.join(out, 'storybook/index.html'));
        const htmlCache = new Map();
        const htmlOf = (file) => {
          if (!htmlCache.has(file)) htmlCache.set(file, readFileSync(file, 'utf8'));
          return htmlCache.get(file);
        };
        const files = listMarkdown(path.join(out, 'ai')).concat(pageFiles);
        const checked = new Set();
        for (const file of files) {
          const text = readFileSync(file, 'utf8');
          for (const [, url] of text.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
            if (!url.startsWith(site) || checked.has(url)) continue;
            checked.add(url);
            const [pathAndQuery, anchor] = url.slice(site.length).split('#');
            const [target] = pathAndQuery.split('?');
            const where = path.relative(out, file);
            if (target.startsWith('/storybook') || target.startsWith('/widgetbook')) {
              if (!storybookBuilt && target.startsWith('/storybook')) logger.warn(`Storybook não gerado: ${url} (em ${where})`);
              continue;
            }
            const asFile = path.join(out, target);
            const asPage = path.join(out, target, 'index.html');
            const resolved = /\.\w+$/.test(target) ? asFile : asPage;
            if (!existsSync(resolved)) {
              errors.push(`link quebrado em ${where}: ${url}`);
              continue;
            }
            if (anchor && resolved.endsWith('.html') && !htmlOf(resolved).includes(`id="${anchor}"`)) {
              errors.push(`âncora inexistente em ${where}: ${url}`);
            }
          }
        }

        if (errors.length) {
          throw new Error(`[ai-context] O conteúdo para IA tem ${errors.length} problema(s):\n- ${errors.join('\n- ')}`);
        }
        const size = (file) => Math.round(statSync(path.join(out, file)).size / 1024);
        logger.info(
          `${pageFiles.length} páginas, ${index.components.length} componentes React e ${index.flutter.length} Flutter em markdown; ${checked.size} links conferidos. ` +
            `instrucoes.md ${size(index.files.instructions)} KB, giro-completo.md ${size(index.files.everything)} KB.`,
        );
      },
    },
  };
}

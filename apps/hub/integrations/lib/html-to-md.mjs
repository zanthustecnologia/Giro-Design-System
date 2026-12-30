import { URL } from 'node:url';

import { ELEMENT_NODE, TEXT_NODE, parse } from 'ultrahtml';

/*
 * HTML de uma página do Hub → markdown, para assistentes de IA.
 *
 * Lê só o <main>. Pula o que é decoração ou navegação: amostras visuais (inert ou
 * aria-hidden), ícones, campos e botões, migalhas, o menu lateral do celular e o
 * "anterior / próximo". O texto que explica cada amostra fica ao lado dela no HTML e
 * entra normalmente.
 */

const SKIP_TAGS = new Set(['script', 'style', 'svg', 'noscript', 'template', 'input', 'button', 'select', 'textarea', 'iframe']);
/** Classes de navegação e de interface que não são conteúdo. */
const SKIP_CLASSES = [
  'crumbs-row', 'fnav-mobile', 'pager', 'checklist__head', 'checklist__bar', 'skip-link',
  // Números decorativos: a lista numerada do markdown já dá a ordem.
  'panatomy__index', 'a11y-principle__index',
];

const BLOCK_TAGS = new Set([
  'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'table', 'pre', 'blockquote', 'figure', 'figcaption',
  'div', 'section', 'article', 'aside', 'header', 'footer', 'main', 'nav', 'dl', 'dt', 'dd', 'hr', 'details', 'summary',
  'fieldset', 'legend', 'form', 'astro-island', 'astro-slot',
]);

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
const decode = (text) =>
  text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });

const isElement = (node) => node.type === ELEMENT_NODE;
const classes = (node) => (node.attributes?.class ?? '').split(/\s+/);

function skipped(node) {
  if (!isElement(node)) return false;
  const a = node.attributes ?? {};
  if (SKIP_TAGS.has(node.name)) return true;
  return 'inert' in a || a['aria-hidden'] === 'true' || 'hidden' in a;
}

/** Pula pelas classes exatas da lista (e não pelos filhos com o mesmo prefixo). */
function skippedByClass(node) {
  return isElement(node) && classes(node).some((c) => SKIP_CLASSES.includes(c));
}

const clean = (text) => text.replace(/\s+/g, ' ');

/** Junta pedaços de texto; dois elementos colados ("neutral 0" e "#FFFFFF") ganham um espaço. */
const joinInline = (parts) =>
  parts.reduce(
    (acc, part) => (acc && part && /[\p{L}\p{N})`*]$/u.test(acc) && /^[\p{L}\p{N}(`*#]/u.test(part) ? `${acc} ${part}` : acc + part),
    '',
  );

/** Texto corrido de um nó, com negrito, código e links. */
function inline(node, ctx) {
  if (node.type === TEXT_NODE) return clean(decode(node.value));
  if (!isElement(node) || skipped(node) || skippedByClass(node)) return '';
  const inner = () => joinInline(node.children.map((child) => inline(child, ctx)));
  switch (node.name) {
    case 'br':
      return '\n';
    case 'strong':
    case 'b': {
      const t = inner().trim();
      return t ? `**${t}**` : '';
    }
    case 'em':
    case 'i': {
      const t = inner().trim();
      return t ? `*${t}*` : '';
    }
    case 'code':
    case 'kbd': {
      const t = decode(textOf(node)).replace(/\s+/g, ' ').trim();
      return t ? `\`${t}\`` : '';
    }
    case 'a': {
      const t = inner().trim();
      const href = node.attributes?.href;
      if (!t) return '';
      if (!href || href.startsWith('javascript:')) return t;
      return `[${t}](${ctx.absolute(href)})`;
    }
    case 'img': {
      const alt = node.attributes?.alt?.trim();
      return alt ? `(imagem: ${alt})` : '';
    }
    default:
      return inner();
  }
}

/** Texto bruto, sem mexer em espaços (para blocos de código). */
function textOf(node) {
  if (node.type === TEXT_NODE) return node.value;
  if (!isElement(node)) return '';
  if (node.name === 'br') return '\n';
  return node.children.map(textOf).join('');
}

const hasBlockChild = (node) => node.children?.some((child) => isElement(child) && !skipped(child) && BLOCK_TAGS.has(child.name));

function table(node, ctx) {
  const rows = [];
  const walk = (n) => {
    if (!isElement(n) || skipped(n)) return;
    if (n.name === 'tr') {
      rows.push({
        head: n.parent?.name === 'thead',
        cells: n.children
          .filter((c) => isElement(c) && (c.name === 'td' || c.name === 'th'))
          .map((c) => inline(c, ctx).replace(/\|/g, '\\|').replace(/\n/g, ' ').trim()),
      });
      return;
    }
    n.children?.forEach(walk);
  };
  walk(node);
  if (!rows.length) return '';
  const width = Math.max(...rows.map((r) => r.cells.length));
  const pad = (cells) => [...cells, ...Array(width - cells.length).fill('')];
  const headIndex = rows.findIndex((r) => r.head);
  const head = headIndex >= 0 ? rows.splice(headIndex, 1)[0] : { cells: Array(width).fill('') };
  const line = (cells) => `| ${pad(cells).join(' | ')} |`;
  return [line(head.cells), line(Array(width).fill('---')), ...rows.map((r) => line(r.cells))].join('\n');
}

function list(node, ctx, depth) {
  const ordered = node.name === 'ol';
  let index = 0;
  const lines = [];
  for (const child of node.children) {
    if (!isElement(child) || child.name !== 'li' || skipped(child) || skippedByClass(child)) continue;
    index += 1;
    const marker = ordered ? `${index}.` : '-';
    const indent = '  '.repeat(depth);
    const parts = [];
    let text = '';
    for (const part of child.children) {
      if (isElement(part) && (part.name === 'ul' || part.name === 'ol') && !skipped(part)) {
        if (text.trim()) parts.push(text.trim());
        text = '';
        parts.push(list(part, ctx, depth + 1));
      } else if (isElement(part) && BLOCK_TAGS.has(part.name) && !skipped(part)) {
        const block = blocks(part, ctx).trim();
        if (block) text += `${text ? ' ' : ''}${block.replace(/\n+/g, ' ')}`;
      } else {
        text += inline(part, ctx);
      }
    }
    if (text.trim()) parts.push(text.trim());
    if (!parts.length) continue;
    const [first, ...rest] = parts;
    lines.push(`${indent}${marker} ${first}`, ...rest);
  }
  return lines.join('\n');
}

/** Blocos (parágrafos, títulos, listas, tabelas) separados por linha em branco. */
function blocks(node, ctx) {
  if (!isElement(node) || skipped(node) || skippedByClass(node)) return '';
  const out = [];
  let run = '';
  const flush = () => {
    const t = run.replace(/[ \t]+\n/g, '\n').trim();
    if (t) out.push(t);
    run = '';
  };

  const visit = (child) => {
    if (child.type === TEXT_NODE) {
      run += clean(decode(child.value));
      return;
    }
    if (!isElement(child) || skipped(child) || skippedByClass(child)) return;
    if (!BLOCK_TAGS.has(child.name) && !hasBlockChild(child)) {
      run = joinInline([run, inline(child, ctx)]);
      return;
    }
    flush();
    const name = child.name;
    if (/^h[1-6]$/.test(name)) {
      const t = inline(child, ctx).trim();
      if (t) out.push(`${'#'.repeat(Number(name[1]))} ${t}`);
    } else if (name === 'ul' || name === 'ol') {
      const t = list(child, ctx, 0);
      if (t) out.push(t);
    } else if (name === 'table') {
      const t = table(child, ctx);
      if (t) out.push(t);
    } else if (name === 'pre') {
      const lang = child.attributes?.['data-language'] ?? '';
      const code = decode(textOf(child)).replace(/\n+$/, '');
      if (code.trim()) out.push(`\`\`\`${lang}\n${code}\n\`\`\``);
    } else if (name === 'blockquote') {
      const t = blocks(child, ctx);
      if (t) out.push(t.split('\n').map((l) => `> ${l}`).join('\n'));
    } else if (name === 'hr') {
      out.push('---');
    } else if (name === 'p' || name === 'figcaption' || name === 'summary' || name === 'dt' || name === 'legend') {
      const t = hasBlockChild(child) ? blocks(child, ctx) : inline(child, ctx).trim();
      if (t) out.push(name === 'dt' ? `**${t}**` : t);
    } else {
      const t = blocks(child, ctx);
      if (t) out.push(t);
    }
  };

  node.children.forEach(visit);
  flush();
  return out.join('\n\n');
}

function findFirst(node, test) {
  if (test(node)) return node;
  for (const child of node.children ?? []) {
    const hit = findFirst(child, test);
    if (hit) return hit;
  }
  return undefined;
}

/**
 * Converte a página. `site` é a origem pública (https://…), para os links saírem absolutos:
 * a IA lê o markdown fora do site e precisa do endereço inteiro.
 */
export function htmlToMarkdown(html, { site, path }) {
  const doc = parse(html);
  const main = findFirst(doc, (n) => isElement(n) && n.name === 'main');
  if (!main) throw new Error(`sem <main> em ${path}`);
  const absolute = (href) => {
    if (/^(https?:|mailto:|tel:)/.test(href)) return href;
    if (href.startsWith('#')) return `${site}${path}${href}`;
    return new URL(href, `${site}${path.endsWith('/') ? path : `${path}/`}`).href.replace(/\/(#|$)/, '$1');
  };
  const description = findFirst(doc, (n) => isElement(n) && n.name === 'meta' && n.attributes?.name === 'description')?.attributes?.content;
  const markdown = blocks(main, { absolute })
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return { markdown, description: description ? decode(description) : undefined };
}

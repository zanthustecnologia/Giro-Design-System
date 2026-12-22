/// <reference types="vite/client" />
/**
 * Changelog de todos os pacotes, lido no build. Mesmas fontes da página do Storybook:
 *
 * - `packages/<pacote>/CHANGELOG.md` de cada pacote que tem um (o nome vem do
 *   `package.json` ou, no Flutter, do `pubspec.yaml`);
 * - a data de cada versão vem da tag do Git (`@giro-ds/react@12.8.1`) ou, sem tag, da
 *   data escrita no título (`## [0.5.0] - 2026-11-10`).
 *
 * Aceita os formatos que existem nos arquivos: o padrão atual, com as seções em
 * português (docs/changelog.md), o do Changesets (`### Major Changes`,
 * `- abc1234: texto`) e o antigo escrito à mão (`## [x.y.z]`, `### Features`).
 */
import { execSync } from 'node:child_process';

import generationsData from '../../../../packages/version/src/generations.json';

const changelogFiles = import.meta.glob('../../../../packages/*/CHANGELOG.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const packageJsons = import.meta.glob('../../../../packages/*/package.json', {
  eager: true,
  import: 'default',
}) as Record<string, { name?: string; private?: boolean }>;

const pubspecs = import.meta.glob('../../../../packages/*/pubspec.yaml', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export type ChangeKind = 'breaking' | 'feature' | 'fix' | 'change' | 'deprecated';

export interface ChangeSection {
  kind: ChangeKind;
  label: string;
  /** Quantidade de itens (bullets de primeiro nível). */
  count: number;
  html: string;
}

export interface Release {
  /** Nome publicado, ex.: `@giro-ds/react`, `flutter_giro`. */
  pkg: string;
  version: string;
  /** AAAA-MM-DD; ausente quando não há tag nem data no título. */
  date?: string;
  /** Texto antes das seções (ex.: uma nota sobre a versão). */
  note?: string;
  sections: ChangeSection[];
}

/* ------------------------------------------------------------------ */
/* Pacotes                                                             */
/* ------------------------------------------------------------------ */

const folderOf = (path: string) => path.split('/').at(-2) ?? path;

function packageName(folder: string) {
  const json = Object.entries(packageJsons).find(([path]) => folderOf(path) === folder)?.[1];
  if (json?.name) return json.name;
  const pubspec = Object.entries(pubspecs).find(([path]) => folderOf(path) === folder)?.[1];
  return pubspec?.match(/^name:\s*(.+)$/m)?.[1].trim() ?? folder;
}

/**
 * Onde o pacote é publicado, lido dos arquivos dele: com pubspec.yaml, o pub.dev (a não ser que
 * tenha `publish_to: none`); senão, o npm, se o package.json não for privado.
 */
function registryOf(pkg: string): { name: string; href: string } | undefined {
  const pubspec = Object.values(pubspecs).find((raw) => raw.match(/^name:\s*(.+)$/m)?.[1].trim() === pkg);
  if (pubspec) return /^publish_to:\s*['"]?none/m.test(pubspec) ? undefined : { name: 'pub.dev', href: `https://pub.dev/packages/${pkg}` };
  const json = Object.values(packageJsons).find((item) => item.name === pkg);
  return json && !json.private ? { name: 'npm', href: `https://www.npmjs.com/package/${pkg}` } : undefined;
}

/** Ordem de exibição; pacotes novos entram no fim, em ordem alfabética. */
const PACKAGE_ORDER = ['@giro-ds/react', 'flutter_giro', '@giro-ds/tokens', '@giro-ds/utilities', '@giro-ds/mcp'];
const packageRank = (pkg: string) => {
  const index = PACKAGE_ORDER.indexOf(pkg);
  return index === -1 ? PACKAGE_ORDER.length : index;
};

/* ------------------------------------------------------------------ */
/* Datas das tags                                                      */
/* ------------------------------------------------------------------ */

function readTagDates(): Record<string, string> {
  try {
    const output = execSync('git tag --format="%(refname:short)|%(creatordate:short)"', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return Object.fromEntries(
      output
        .split(/\r?\n/)
        .map((line) => line.split('|').map((part) => part.trim()))
        .filter(([tag, date]) => tag && date),
    );
  } catch {
    // Sem Git (ou sem tags no clone): as versões ficam só com a data do título, se houver.
    return {};
  }
}

/* ------------------------------------------------------------------ */
/* Markdown curto dos changelogs → HTML                                */
/* ------------------------------------------------------------------ */

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(text: string) {
  return escape(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

/** Tira o hash do Changesets (`- abc1234: texto`). */
const stripHash = (text: string) => text.replace(/^[a-f0-9]{7,}: /, '');

function renderTable(rows: string[]) {
  const cells = (row: string) =>
    row
      .trim()
      .replace(/^\||\|$/g, '')
      .split('|')
      .map((cell) => inline(cell.trim()));
  const data = rows.filter((row) => !/^\|[\s:|-]+\|$/.test(row.trim()));
  if (!data.length) return '';
  const [head, ...body] = data;
  return (
    `<table><thead><tr>${cells(head).map((cell) => `<th>${cell}</th>`).join('')}</tr></thead>` +
    `<tbody>${body.map((row) => `<tr>${cells(row).map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  );
}

/** Listas aninhadas por recuo, blocos de código, tabelas, subtítulos, citações e parágrafos. */
export function renderMarkdown(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  const out: string[] = [];
  const stack: number[] = []; // recuos das listas abertas
  let itemOpen = false;

  const closeLists = (indent = -1) => {
    while (stack.length && stack[stack.length - 1] > indent) {
      out.push('</li></ul>');
      stack.pop();
    }
    itemOpen = stack.length > 0;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    const indent = line.match(/^\s*/)?.[0].length ?? 0;
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      const code: string[] = [];
      for (i++; i < lines.length && !lines[i].trim().startsWith('```'); i++) code.push(lines[i].slice(indent));
      if (!itemOpen || indent === 0) closeLists();
      out.push(`<pre><code>${escape(code.join('\n'))}</code></pre>`);
      continue;
    }

    if (trimmed.startsWith('|')) {
      const rows = [trimmed];
      while (i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) rows.push(lines[++i].trim());
      if (!itemOpen || indent === 0) closeLists();
      out.push(renderTable(rows));
      continue;
    }

    const bullet = trimmed.match(/^[-*] (.*)$/);
    if (bullet) {
      if (stack.length && indent > stack[stack.length - 1]) {
        out.push('<ul>');
        stack.push(indent);
      } else {
        closeLists(indent);
        if (stack.length && stack[stack.length - 1] === indent) out.push('</li>');
        else {
          out.push('<ul>');
          stack.push(indent);
        }
      }
      out.push(`<li>${inline(stripHash(bullet[1]))}`);
      itemOpen = true;
      continue;
    }

    const heading = trimmed.match(/^#{2,6} (.*)$/);
    const quote = trimmed.match(/^> ?(.*)$/);
    if (!itemOpen || indent === 0) closeLists();
    if (heading) out.push(`<p class="cl-subhead">${inline(heading[1])}</p>`);
    else if (quote) out.push(`<p class="cl-quote">${inline(quote[1])}</p>`);
    else out.push(`<p>${inline(trimmed)}</p>`);
  }
  closeLists();
  return out.join('');
}

/* ------------------------------------------------------------------ */
/* Leitura                                                             */
/* ------------------------------------------------------------------ */

const SECTIONS: Record<string, { kind: ChangeKind; label: string }> = {
  // Padrão atual (docs/changelog.md), em português.
  'Mudanças incompatíveis': { kind: 'breaking', label: 'Mudanças incompatíveis' },
  Novidades: { kind: 'feature', label: 'Novidades' },
  Correções: { kind: 'fix', label: 'Correções' },
  Descontinuados: { kind: 'deprecated', label: 'Descontinuados' },
  // Formatos antigos e o do Changesets, em inglês.
  'Major Changes': { kind: 'breaking', label: 'Mudanças incompatíveis' },
  'Breaking Changes': { kind: 'breaking', label: 'Mudanças incompatíveis' },
  Removed: { kind: 'breaking', label: 'Removido' },
  'Minor Changes': { kind: 'feature', label: 'Novidades' },
  Features: { kind: 'feature', label: 'Novidades' },
  Added: { kind: 'feature', label: 'Novidades' },
  'Patch Changes': { kind: 'fix', label: 'Correções' },
  'Bug Fixes': { kind: 'fix', label: 'Correções' },
  Fixed: { kind: 'fix', label: 'Correções' },
  Changed: { kind: 'change', label: 'Alterações' },
  Deprecated: { kind: 'deprecated', label: 'Descontinuados' },
};

const VERSION = /^## \[?(\d+\.\d+\.\d+)\]?(?:\s+-\s+(\d{4}-\d{2}-\d{2}))?/;

function parse(raw: string, pkg: string, tagDates: Record<string, string>): Release[] {
  // Alguns CHANGELOGs começam com BOM (U+FEFF).
  const text = (raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw).replace(/\r\n/g, '\n');
  return text
    .split(/\n(?=## )/)
    .map((block) => {
      const [title, ...rest] = block.split('\n');
      const match = title.match(VERSION);
      if (!match) return undefined;
      const [, version, inlineDate] = match;
      // O primeiro pedaço é o texto antes da primeira seção (vazio na maioria das versões).
      const [preamble, ...sectionBlocks] = `\n${rest.join('\n')}`.split(/\n(?=### )/);
      const sections = sectionBlocks
        .map((sectionBlock) => {
          const [heading, ...body] = sectionBlock.split('\n');
          const label = heading.replace(/^###\s+/, '').trim();
          const content = body.join('\n').trim();
          if (!content) return undefined;
          const known = SECTIONS[label] ?? { kind: 'change' as const, label };
          return {
            ...known,
            count: content.split('\n').filter((line) => /^[-*] /.test(line)).length,
            html: renderMarkdown(content),
          };
        })
        .filter((section): section is ChangeSection => Boolean(section));
      const note = preamble?.trim() ? renderMarkdown(preamble.trim()) : undefined;
      if (!sections.length && !note) return undefined;
      return { pkg, version, date: tagDates[`${pkg}@${version}`] ?? inlineDate, note, sections };
    })
    .filter((release): release is Release => Boolean(release));
}

const semver = (version: string) => version.split('.').map(Number);
const compareVersions = (a: string, b: string) => {
  const [x, y] = [semver(a), semver(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};

const tagDates = readTagDates();

/** Todas as versões, da mais recente para a mais antiga (sem data no fim). */
export const releases: Release[] = Object.entries(changelogFiles)
  .flatMap(([path, raw]) => parse(raw, packageName(folderOf(path)), tagDates))
  .sort((a, b) => {
    if (a.date !== b.date) {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return b.date.localeCompare(a.date);
    }
    return packageRank(a.pkg) - packageRank(b.pkg) || compareVersions(b.version, a.version);
  });

/** Pacotes na ordem de exibição. */
export const packages = [...new Set(releases.map((release) => release.pkg))].sort(
  (a, b) => packageRank(a) - packageRank(b) || a.localeCompare(b),
);

/** Versão mais recente de cada pacote, com o link do registro onde ele é publicado. */
export const latest = packages.map((pkg) => {
  const own = releases.filter((release) => release.pkg === pkg);
  const newest = [...own].sort((a, b) => compareVersions(b.version, a.version))[0];
  return { pkg, version: newest.version, date: newest.date, count: own.length, registry: registryOf(pkg) };
});

/* ------------------------------------------------------------------ */
/* Gerações                                                            */
/* ------------------------------------------------------------------ */

interface GenerationPeriod {
  id: string;
  name: string;
  concept: string;
  startedAt: string | null;
}

const started = (generationsData as GenerationPeriod[])
  .filter((generation) => generation.startedAt)
  .sort((a, b) => (b.startedAt ?? '').localeCompare(a.startedAt ?? ''));

/** Geração em que a versão saiu, pela data (a mais recente que já tinha começado). */
export function generationOf(release: Release): GenerationPeriod | undefined {
  if (!release.date) return undefined;
  const { date } = release;
  return started.find((generation) => (generation.startedAt ?? '') <= date);
}

/** Versões agrupadas por geração (da mais recente) e, dentro dela, por data. */
export const timeline = (() => {
  const groups: { id: string; title: string; concept?: string; dates: { date?: string; releases: Release[] }[] }[] = [];
  for (const release of releases) {
    const generation = generationOf(release);
    const id = generation?.id ?? (release.date ? 'antes' : 'sem-data');
    let group = groups.find((item) => item.id === id);
    if (!group) {
      group = {
        id,
        title: generation ? generation.name : release.date ? 'Antes das gerações' : 'Sem data de publicação',
        concept: generation?.concept,
        dates: [],
      };
      groups.push(group);
    }
    let day = group.dates.find((item) => item.date === release.date);
    if (!day) {
      day = { date: release.date, releases: [] };
      group.dates.push(day);
    }
    day.releases.push(release);
  }
  return groups;
})();

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** "10 de nov de 2026". */
export function formatDay(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} de ${MONTHS[month - 1]} de ${year}`;
}

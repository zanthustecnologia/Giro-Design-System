/// <reference types="vite/client" />
/**
 * Camada de dados das páginas de Fundamentos.
 *
 * Lê os JSON-fonte de `packages/tokens/src` (core, semantic, components e
 * tema escuro) e as descrições dos READMEs semânticos, no build. Nada aqui é
 * escrito à mão: a documentação acompanha os tokens automaticamente.
 *
 * Igual à camada do Storybook (`apps/storybook-react/src/internal-components/
 * tokens/tokenData.ts`), mudando só os caminhos.
 */

import dartNames from '../../../../packages/tokens/build/dart/names.json';

type RawValue = string | number | number[] | Record<string, string>;

interface RawToken {
  value: RawValue;
  type?: string;
  comment?: string;
}

export type Layer = 'core' | 'semantic' | 'component';
export type Theme = 'light' | 'dark';

export interface Token {
  /** Caminho com pontos, ex.: `color.text.primary`. */
  path: string;
  layer: Layer;
  type: string;
  /** Valor bruto do JSON (pode ser uma referência `{...}`). */
  raw: RawValue;
  /** Valor bruto no tema escuro, quando o tema sobrescreve o token. */
  rawDark?: RawValue;
  comment?: string;
}

/* ------------------------------------------------------------------ */
/* Leitura dos arquivos                                                */
/* ------------------------------------------------------------------ */

const coreFiles = import.meta.glob('../../../../packages/tokens/src/core/**/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, object>;

const semanticFiles = import.meta.glob('../../../../packages/tokens/src/semantic/**/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, object>;

const componentFiles = import.meta.glob(
  '../../../../packages/tokens/src/components/**/*.json',
  { eager: true, import: 'default' },
) as Record<string, object>;

const darkFiles = import.meta.glob('../../../../packages/tokens/src/themes/dark/**/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, object>;

const semanticReadmes = import.meta.glob('../../../../packages/tokens/src/semantic/*/README.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

function isToken(node: unknown): node is RawToken {
  return typeof node === 'object' && node !== null && 'value' in node;
}

function flatten(node: object, prefix: string[] = [], out: Record<string, RawToken> = {}) {
  Object.entries(node).forEach(([key, child]) => {
    const path = [...prefix, key];
    if (isToken(child)) out[path.join('.')] = child;
    else if (typeof child === 'object' && child !== null) flatten(child, path, out);
  });
  return out;
}

function flattenFiles(files: Record<string, object>) {
  return Object.values(files).reduce<Record<string, RawToken>>(
    (acc, file) => flatten(file, [], acc),
    {},
  );
}

const coreRaw = flattenFiles(coreFiles);
const semanticRaw = flattenFiles(semanticFiles);
const componentRaw = flattenFiles(componentFiles);
const darkRaw = flattenFiles(darkFiles);

const allRaw: Record<string, RawToken> = { ...coreRaw, ...semanticRaw, ...componentRaw };

function build(raw: Record<string, RawToken>, layer: Layer): Token[] {
  return Object.entries(raw).map(([path, token]) => ({
    path,
    layer,
    type: token.type ?? 'unknown',
    raw: token.value,
    rawDark: darkRaw[path]?.value,
    comment: token.comment,
  }));
}

export const tokens = {
  core: build(coreRaw, 'core'),
  semantic: build(semanticRaw, 'semantic'),
  component: build(componentRaw, 'component'),
};

const byPath = new Map<string, Token>(
  [...tokens.core, ...tokens.semantic, ...tokens.component].map((token) => [token.path, token]),
);

export const getToken = (path: string) => byPath.get(path);

/* ------------------------------------------------------------------ */
/* Resolução de referências e formatação                               */
/* ------------------------------------------------------------------ */

const REF = /^\{([^}]+)\}$/;

/** Primeira referência de um valor (`{color.neutral.0}` → `color.neutral.0`). */
export function referenceOf(value: RawValue | undefined): string | undefined {
  return typeof value === 'string' ? REF.exec(value)?.[1] : undefined;
}

function rawFor(path: string, theme: Theme): RawValue | undefined {
  if (theme === 'dark' && darkRaw[path]) return darkRaw[path].value;
  return allRaw[path]?.value;
}

/** Cadeia de referências até o valor final, ex.: `[button.background, color.interactive.primary.default, color.brand.primary.500]`. */
export function chain(path: string, theme: Theme = 'light'): string[] {
  const result = [path];
  let current = rawFor(path, theme);
  let ref = referenceOf(current);
  while (ref && result.length < 20) {
    result.push(ref);
    current = rawFor(ref, theme);
    ref = referenceOf(current);
  }
  return result;
}

/** Valor final (sem referências) no tema indicado. */
export function resolve(path: string, theme: Theme = 'light'): RawValue | undefined {
  const last = chain(path, theme).at(-1);
  return last ? rawFor(last, theme) : undefined;
}

/** Formata como no CSS gerado pelo Style Dictionary. */
export function formatValue(value: RawValue | undefined, type?: string): string {
  if (value === undefined) return '—';
  if (Array.isArray(value)) return `cubic-bezier(${value.join(', ')})`;
  if (typeof value === 'object') {
    const { offsetX, offsetY, blur, spread, color } = value;
    return `${offsetX} ${offsetY} ${blur} ${spread} ${color}`;
  }
  if (type === 'color' && typeof value === 'string') return value.toUpperCase();
  return String(value);
}

export const resolvedValue = (path: string, theme: Theme = 'light') =>
  formatValue(resolve(path, theme), byPath.get(path)?.type);

/** Nome da variável CSS, igual ao gerado (`color.icon.onInverse.brand` → `--color-icon-on-inverse-brand`). */
export function cssVar(path: string): string {
  const kebab = path
    .split('.')
    .map((part) => part.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase())
    .join('-');
  return `--${kebab}`;
}

/**
 * Como ler o token no Flutter (`space.inset.sm` → `GiroTokens.spaceInsetSm`). Vem do mapa que o
 * gerador do Dart escreve (`packages/tokens/build/dart/names.json`), sem regra repetida aqui.
 * Sem nome: o token não existe no Dart (família tipográfica, que vem do tema; core que não é cor).
 */
export const dartName = (path: string): string | undefined => (dartNames as Record<string, string>)[path];

/* ------------------------------------------------------------------ */
/* Descrições (READMEs semânticos)                                     */
/* ------------------------------------------------------------------ */

const DESCRIPTION_HEADERS = ['descrição', 'uso típico'];

function parseReadme(markdown: string, out: Record<string, string>) {
  let descriptionColumn = -1;
  markdown.split(/\r?\n/).forEach((line) => {
    if (!line.trim().startsWith('|')) {
      descriptionColumn = -1;
      return;
    }
    const cells = line
      .trim()
      .slice(1, -1)
      .split('|')
      .map((cell) => cell.trim());
    if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) return;
    const header = cells.map((cell) => cell.toLowerCase());
    const headerIndex = header.findIndex((cell) => DESCRIPTION_HEADERS.includes(cell));
    if (headerIndex >= 0) {
      descriptionColumn = headerIndex;
      return;
    }
    const key = /^`([^`]+)`$/.exec(cells[0])?.[1];
    if (key && descriptionColumn >= 0 && cells[descriptionColumn] && !(key in out)) {
      out[key] = cells[descriptionColumn];
    }
  });
  return out;
}

const descriptions = Object.values(semanticReadmes).reduce<Record<string, string>>(
  (acc, markdown) => parseReadme(markdown, acc),
  {},
);

/** Descrição do token no README (aceita a chave com ou sem a categoria, ex.: `background.default`). */
export function describe(path: string): string | undefined {
  if (descriptions[path]) return descriptions[path];
  const withoutCategory = path.split('.').slice(1).join('.');
  return descriptions[withoutCategory] ?? byPath.get(path)?.comment;
}

/* ------------------------------------------------------------------ */
/* Consultas                                                           */
/* ------------------------------------------------------------------ */

/** Tokens cujo caminho começa com o prefixo, na ordem do JSON. */
export function group(layer: Layer, prefix: string): Token[] {
  return tokens[layer].filter(
    (token) => token.path === prefix || token.path.startsWith(`${prefix}.`),
  );
}

/** Nomes dos componentes com contrato de tokens. */
export const componentNames = [
  ...new Set(tokens.component.map((token) => token.path.split('.')[0])),
].sort((a, b) => a.localeCompare(b));

/** Tokens semânticos que o tema escuro sobrescreve. */
export const darkOverrides = tokens.semantic.filter((token) => token.rawDark !== undefined);

export const stats = {
  core: tokens.core.length,
  semantic: tokens.semantic.length,
  component: tokens.component.length,
  components: componentNames.length,
  dark: darkOverrides.length,
};

// Leitura de src/ para os geradores que não passam pelo Style Dictionary (Dart e contrato da
// marca). Todos leem daqui: o mesmo material, as mesmas regras de nome e de referência.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function fail(message) {
  console.error(`tokens: ${message}`);
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.json') ? [join(dir, e.name)] : []));

function flatten(node, path, out) {
  if (node && typeof node === 'object' && 'value' in node) {
    out.set(path.join('.'), { path, value: node.value, type: node.type, comment: node.comment });
    return;
  }
  for (const key of Object.keys(node)) flatten(node[key], [...path, key], out);
}

function load(dir) {
  const out = new Map();
  for (const file of walk(join(root, 'src', dir))) flatten(JSON.parse(readFileSync(file, 'utf8')), [], out);
  return out;
}

export const core = load('core');
export const semantic = load('semantic');
export const components = load('components');

const darkOverrides = load('themes/dark');
for (const key of darkOverrides.keys()) {
  if (!semantic.has(key)) fail(`o tema escuro troca ${key}, que não existe no semântico`);
}
/** O semântico no tema escuro: o claro com o que o escuro troca. */
export const dark = new Map([...semantic, ...darkOverrides]);

/** Contrato da marca: os tokens core que o produto troca e os pares de contraste. */
export const contract = JSON.parse(readFileSync(join(root, 'src/brand/contract.json'), 'utf8'));

export const kebab = (path) => path.map((s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()).join('-');
export const cssName = (token) => `--${kebab(token.path)}`;

// Nomes no Dart: o do CSS em camelCase.
export const camel = (name) => name.split('-').map((s, i) => (i ? s[0].toUpperCase() + s.slice(1) : s)).join('');

const RESERVED = new Set(
  'assert break case catch class const continue default do else enum extends false final finally for if in is new null rethrow return super switch this throw true try var void while with'.split(' '),
);

export function identifier(name, where) {
  if (!/^[a-z][A-Za-z0-9]*$/.test(name) || RESERVED.has(name)) fail(`${where}: "${name}" não serve como nome no Dart`);
  return name;
}

/** Nome de uma cor no Dart: o do CSS sem o "color-" (`--color-brand-primary-500` → `brandPrimary500`). */
export const colorName = (token) => identifier(camel(kebab(token.path.slice(1))), cssName(token));

export const refOf = (value) => (typeof value === 'string' ? value.match(/^\{([^}]+)\}$/)?.[1] : undefined);

/** Valor final de um token, seguindo as referências pelo semântico (no tema dado) e pelo core. */
export function resolve(token, theme = semantic, seen = []) {
  const ref = refOf(token.value);
  if (!ref) return { token, value: token.value };
  if (seen.includes(ref)) fail(`referência circular: ${[...seen, ref].join(' → ')}`);
  const next = theme.get(ref) ?? core.get(ref) ?? fail(`${cssName(token)} aponta para {${ref}}, que não existe`);
  return resolve(next, theme, [...seen, ref]);
}

/** Mistura de duas cores #RRGGBB em sRGB: a com t de b (`t = 0.4` → 60% de a, 40% de b). */
export function mixHex(a, b, t) {
  const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [x, y] = [channels(a), channels(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

/**
 * Cada token do contrato: escala, passo, o token core (`color.brand.primary.500`) e, se o
 * passo tem cálculo próprio, a regra `mix: [a, b, t]` (o que a marca recebe se não informar o passo).
 */
export const contractTokens = contract.scales.flatMap((scale) =>
  scale.steps.map(([step, role, rule]) => {
    const token = core.get(`${scale.token}.${step}`) ?? fail(`o contrato da marca cita ${scale.token}.${step}, que não existe no core`);
    const mix = rule?.mix;
    if (mix) {
      const [a, b, t] = mix;
      const value = (s) => String(core.get(`${scale.token}.${s}`)?.value ?? fail(`a regra do passo ${step} cita o passo ${s}, que a escala ${scale.id} não tem`));
      const expected = mixHex(value(a), value(b), t);
      if (String(token.value).toUpperCase() !== expected) {
        fail(`${scale.token}.${step} é ${token.value}, mas a regra do contrato dá ${expected}`);
      }
    }
    return { scale, step, role, token, mix };
  }),
);

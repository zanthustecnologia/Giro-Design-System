import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compareReactApi, compareTokenFiles, literalUnion } from './check-breaking.mjs';

const api = (props, exports = ['Button', 'ButtonProps']) => ({ components: [{ name: 'Button', props }], exports });
const prop = (name, type, extra = {}) => ({ name, type, required: false, ...extra });

test('lê uniões de literais e ignora os outros tipos', () => {
  assert.deepEqual(literalUnion(`"sm" | "md" | undefined`), [`'sm'`, `'md'`]);
  assert.equal(literalUnion('string'), null);
  assert.equal(literalUnion(`'sm' | string`), null);
});

test('o caso da 12.3.0: prop e export removidos são incompatíveis', () => {
  const base = api([prop('children', 'ReactNode'), prop('orientation', `'horizontal' | 'vertical'`)], ['Button', 'ButtonOrientation']);
  const head = api([prop('label', 'string')], ['Button']);
  const { breaking } = compareReactApi(base, head);
  assert.equal(breaking.length, 3);
  assert.ok(breaking.some((line) => line.includes('`ButtonOrientation` deixou de ser exportado')));
  assert.ok(breaking.some((line) => line.includes('`children` foi removida')));
});

test('prop que passa a ser obrigatória, prop nova obrigatória e valor removido quebram', () => {
  const base = api([prop('size', `'sm' | 'md' | 'lg'`), prop('label', 'string')]);
  const head = api([prop('size', `'sm' | 'md'`), prop('label', 'string', { required: true }), prop('id', 'string', { required: true })]);
  const { breaking } = compareReactApi(base, head);
  assert.equal(breaking.length, 3);
  assert.ok(breaking.some((line) => line.includes(`não aceita mais 'lg'`)));
});

test('acrescentar prop opcional ou valor novo não quebra', () => {
  const base = api([prop('size', `'sm' | 'md'`)]);
  const head = api([prop('size', `'sm' | 'md' | 'lg'`), prop('icon', 'ReactNode')]);
  assert.deepEqual(compareReactApi(base, head), { breaking: [], review: [] });
});

test('valor padrão literal que muda quebra; tipo que muda vai para conferência', () => {
  const base = api([prop('decimalSeparator', 'string', { defaultValue: `'.'` }), prop('onChange', '(value: string) => void')]);
  const head = api([prop('decimalSeparator', 'string', { defaultValue: `','` }), prop('onChange', '(value: number) => void')]);
  const { breaking, review } = compareReactApi(base, head);
  assert.equal(breaking.length, 1);
  assert.ok(breaking[0].includes('valor padrão'));
  assert.equal(review.length, 1);
});

test('tokens: variável que sai de um arquivo quebra quem o importa, mesmo indo para outro', () => {
  const base = { 'build/css/tokens.css': ':root { --a: 1; --b: 2; }' };
  const head = {
    'build/css/tokens.css': ':root { --a: 1; }',
    'build/css/giro-tokens.css': `@import './tokens.css';\n@import './semantic.css';`,
    'build/css/semantic.css': ':root { --b: 2; }',
  };
  const { breaking } = compareTokenFiles(base, head);
  assert.equal(breaking.length, 1);
  assert.ok(breaking[0].includes('`--b`'));
});

test('tokens: seguir @import conta, e arquivo removido quebra', () => {
  const base = { 'build/css/a.css': `@import './b.css';`, 'build/css/b.css': ':root { --x: 1; }', 'build/css/c.css': '' };
  const head = { 'build/css/a.css': `@import './b.css';`, 'build/css/b.css': ':root { --x: 1; }' };
  const { breaking } = compareTokenFiles(base, head);
  assert.deepEqual(breaking, ['`build/css/c.css` deixou de existir.']);
});

test('tokens: o tema deixar de sobrescrever uma variável que continua existindo não quebra', () => {
  const base = { 'build/css/semantic.css': ':root { --p: blue; }', 'build/css/themes/dark.css': '[data-theme=dark] { --p: navy; }' };
  const head = { 'build/css/semantic.css': ':root { --p: blue; }', 'build/css/themes/dark.css': '[data-theme=dark] { }' };
  const { breaking, review } = compareTokenFiles(base, head);
  assert.deepEqual(breaking, []);
  assert.equal(review.length, 1);
});

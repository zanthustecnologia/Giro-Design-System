import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { COMPONENTS } from '../src/data/react/components.js';
import { reviewCounts, reviewed } from '../src/data/voice.js';
import { auditCssFindings } from '../src/lib/css-audit.js';
import { auditUsage } from '../src/lib/usage-audit.js';
import { handleReviewCss, handleReviewFile, handleReviewUsage } from '../src/tools/review.js';

const WRONG = `import { Button } from '@giro-ds/react';

export function Teste() {
  return (
    <Button variant="primary" foo="bar" style={{ padding: 12, color: 'var(--color-inexistente)' }}>
      Salvar
    </Button>
  );
}
`;

const usage = (code: string) =>
  auditUsage(code).findings.map((finding) => ('prop' in finding ? `${finding.kind} ${finding.component}.${finding.prop}` : finding.kind));
const css = (code: string) => auditCssFindings(code).map((finding) => finding.text);
const style = (declarations: string) => css(`<Card style={{ ${declarations} }}>x</Card>`);

test('the wrong Button gets exactly its 4 findings', async () => {
  assert.deepEqual(usage(WRONG), ['invalid-value Button.variant', 'unknown-prop Button.foo']);
  assert.equal(css(WRONG).length, 2);
  assert.match(css(WRONG).join('\n'), /--color-inexistente[\s\S]*padding: 12`/);
  assert.equal(
    reviewed(reviewCounts(auditUsage(WRONG).findings, auditCssFindings(WRONG), 0)),
    'Conferi: 1 prop inválida, 1 valor de prop inválido, 1 valor sem token e 1 token inexistente.',
  );

  const dir = mkdtempSync(path.join(tmpdir(), 'giro-review-'));
  try {
    const file = path.join(dir, 'Teste.tsx');
    writeFileSync(file, WRONG);
    const report = (await handleReviewFile({ filePath: file })).content[0].text;
    assert.match(report, /4 requer\(em\) atenção manual/);
    assert.match(report, /`primary`.*`filled`, `outlined`, `text`/);
  } finally {
    rmSync(dir, { recursive: true });
  }
  assert.match((await handleReviewUsage({ code: WRONG })).content[0].text, /variant[\s\S]*foo/);
  assert.match((await handleReviewCss({ code: WRONG })).content[0].text, /2 issue\(s\)/);
});

test('components that take native attributes accept the real ones and no other', () => {
  assert.deepEqual(usage('<Button onClick={go} onKeyDown={go} title="x" tabIndex={0} form="f" aria-pressed data-id="1">Ir</Button>'), []);
  assert.deepEqual(usage('<TextField label="Nome" maxLength={10} autoComplete="name" onBlur={go} />'), []);
  assert.deepEqual(usage('<Button onClik={go} class="x">Ir</Button>'), ['unknown-prop Button.onClik', 'unknown-prop Button.class']);
  assert.deepEqual(usage('<Dialog {...props} fechavel />'), ['unknown-prop Dialog.fechavel']);
});

test('comments and code inside the tag are not props', () => {
  assert.deepEqual(usage('<Button\n  // cor da marca\n  /* foo bar */\n  onClick={() => { const foo = a > b; }}\n>Ir</Button>'), []);
});

test('a literal outside the union is flagged; an expression is not', () => {
  const [finding] = auditUsage('<Button variant="ghost">Ir</Button>').findings;
  assert.deepEqual(finding, {
    kind: 'invalid-value', component: 'Button', prop: 'variant', value: 'ghost', accepted: ['filled', 'outlined', 'text'],
  });
  for (const value of ["{'ghost'}", '{`ghost`}']) assert.deepEqual(usage(`<Button variant=${value}>Ir</Button>`), ['invalid-value Button.variant']);
  for (const value of ['{variante}', "{a ? 'ghost' : 'text'}", '{`${v}`}', "'text'", '{undefined}', "{'text'}"]) {
    assert.deepEqual(usage(`<Button variant=${value}>Ir</Button>`), [], value);
  }
  assert.deepEqual(usage('<Card borderRadius={8}>x</Card>'), []);
  assert.deepEqual(usage('<Card borderRadius={9}>x</Card>'), ['invalid-value Card.borderRadius']);
  // An open union (`'dd/mm/yyyy' | … | (string & {})`) takes any text.
  assert.ok(!usage('<Calendar format="yyyy" />').some((item) => item.startsWith('invalid-value')));
});

test('a var() with a Giro prefix that is not a Giro token is flagged', () => {
  assert.match(css('color: var(--color-text-danger);').join(), /`--color-text-danger` is not a Giro token.*--color-text-/);
  assert.match(css('padding: var(--space-md, 8px);').join(), /`--space-md` is not a Giro token/);
  assert.deepEqual(css('color: var(--color-text-alert); padding: var(--space-inset-md);'), []);
});

test('variables of the product are not flagged', () => {
  assert.deepEqual(css('width: var(--sidebar-width); color: var(--loja-cor); top: var(--radix-popper-anchor-height);'), []);
  assert.deepEqual(css(':root { --color-loja: var(--color-text-brand); } .a { color: var(--color-loja); }'), []);
  assert.deepEqual(css("<div style={{ ['--color-loja' as string]: cor, color: 'var(--color-loja)' }} />"), []);
  assert.deepEqual(css('const c = `var(--color-text-${tone})`; const d = `var(--color-${tone}-x)`;'), []);
});

test('every variable the tokens package ships is known', () => {
  const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../tokens/build/css');
  const names = readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.css'))
    .flatMap((file) => [...readFileSync(path.join(dir, file), 'utf8').matchAll(/^\s*(--[\w-]+)\s*:/gm)].map((match) => match[1]));
  assert.ok(names.length > 300);
  assert.deepEqual([...new Set(names)].filter((name) => css(`x: var(${name})`).some((text) => text.includes('is not a Giro token'))), []);
});

test('a number in an inline style is a length in px', () => {
  assert.match(style('padding: 12').join(), /`padding: 12`.*--space-inset-/);
  assert.match(style('// espaço\n marginTop: 16,\n').join(), /`margin-top: 16`/);
  assert.equal(style("padding: 12, 'borderRadius': 8").length, 2);
  assert.deepEqual(style('padding: 0, flex: 1, opacity: 0.5, zIndex: 10, fontWeight: 600, lineHeight: 1.5, order: 2, flexGrow: 1'), []);
  assert.deepEqual(style('padding: aberto ? base : 8, width: largura'), []);
  // Plain data is not a style.
  assert.deepEqual(css('const size = { width: 12, padding: 12 };'), []);
});

test('the examples of every component pass the new rules', () => {
  const alarms = COMPONENTS.flatMap((component) =>
    component.examples.flatMap((example) => [
      ...usage(example).filter((item) => /^(unknown-prop|invalid-value)/.test(item)),
      ...css(example).filter((text) => /is not a Giro token|: \d+(\.\d+)?`/.test(text)),
    ].map((item) => `${component.name}: ${item}`)),
  );
  // Not a false alarm: the example in ToggleButton.types.ts still uses `type`, renamed to
  // `selectionType`. Empty this list when the example is fixed.
  assert.deepEqual(alarms, ['ToggleButton: unknown-prop ToggleButton.type']);
});

test('with no findings, the voice only speaks for what it checks', () => {
  assert.equal(reviewed(reviewCounts([], [], 0)), 'Não encontrei problemas no que consigo conferir.');
});

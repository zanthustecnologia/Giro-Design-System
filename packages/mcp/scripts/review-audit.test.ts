import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { COMPONENTS } from '../src/data/react/components.js';
import { reviewCounts, reviewed } from '../src/data/voice.js';
import { auditCssFindings } from '../src/lib/css-audit.js';
import { formatComponentBlock } from '../src/lib/formatter.js';
import { auditGuidelines } from '../src/lib/guideline-audit.js';
import { auditUsage } from '../src/lib/usage-audit.js';
import { handleReviewCss, handleReviewFile, handleReviewUsage } from '../src/tools/review.js';
import { handleSystemPrompt } from '../src/tools/system.js';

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
  for (const value of ['{variante}', "{a ? tom : 'text'}", '{`${v}`}', "'text'", '{undefined}', "{'text'}"]) {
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
  assert.deepEqual(style('padding: aberto ? base : 0, width: largura'), []);
  // Plain data is not a style.
  assert.deepEqual(css('const size = { width: 12, padding: 12 };'), []);
});

test('a component imported under another name gets every check', () => {
  const code = (tag: string) => `import { Button as B, TextField as Campo } from '@giro-ds/react';\nimport { Button } from './Button';\n${tag}`;
  assert.deepEqual(usage(code('<B variant="primary" foo>Ir</B>')), ['invalid-value Button.variant', 'unknown-prop Button.foo']);
  assert.deepEqual(auditUsage(code('<B>Ir</B>')).components, ['Button']);
  assert.deepEqual(auditGuidelines(code('<B>Ok</B><Campo placeholder="Nome" />')).map((finding) => finding.guideline).sort(), ['button-verb', 'field-label']);
  // `Button` here is from another file: the Giro one is `B`.
  assert.deepEqual(usage(code('<Button foo />')), []);
  assert.deepEqual(auditGuidelines(code('<Button>Ok</Button>')), []);
  // The `G_` names of the package are the same components.
  assert.deepEqual(usage("import { G_Button } from '@giro-ds/react';\n<G_Button foo>Ir</G_Button>"), ['unknown-prop Button.foo']);
});

test('a prop that needs another one is flagged without it', () => {
  const [icon] = auditUsage('<Button iconOnly={true} ariaLabel="Fechar" />').findings;
  assert.deepEqual(icon, { kind: 'missing-dependency', component: 'Button', prop: 'icon', requiredBy: ['iconOnly'] });
  assert.deepEqual(usage('<Button iconOnly ariaLabel="Fechar" />'), ['missing-dependency Button.icon']);
  for (const component of ['Button', 'Select', 'TextField', 'TextArea', 'ToggleButton']) {
    const findings = auditUsage(`<${component} tooltipSide="right" tooltipAlign={align} />`).findings;
    assert.deepEqual(
      findings.filter((finding) => finding.kind === 'missing-dependency'),
      [{ kind: 'missing-dependency', component, prop: 'tooltipText', requiredBy: ['tooltipSide', 'tooltipAlign'] }],
    );
  }
  assert.equal(reviewCounts(auditUsage('<Button tooltipSide="right">Salvar</Button>').findings, [], 0).required, 1);
});

test('a prop that needs another one passes when it is there, or when the code does not say', () => {
  for (const attributes of [
    'iconOnly icon={<X />}', 'iconOnly={false}', 'iconOnly={soIcone}', 'iconOnly={!label}', 'iconOnly {...props}', '{...props} tooltipSide="right"',
    'tooltipSide="right" tooltipText="Ajuda"', 'tooltipText="Ajuda"', 'tooltipSide={undefined}',
  ]) {
    assert.deepEqual(usage(`<Button ${attributes}>Ir</Button>`), [], attributes);
  }
  // Not the contract of these: `selectionType` changes types, it needs no other prop.
  assert.deepEqual(usage('<ToggleButton selectionType="multiple" value={values} />'), []);
});

test('the literals of a ternary are checked', () => {
  assert.deepEqual(usage("<Button variant={a ? 'ghost' : 'text'}>Ir</Button>"), ['invalid-value Button.variant']);
  assert.deepEqual(usage("<Button variant={a ? 'text' : b?.c ? tom : ('ghost')}>Ir</Button>"), ['invalid-value Button.variant']);
  assert.deepEqual(usage("<Button variant={x === 'ghost' ? 'text' : 'filled'} size={a ?? 'nada'}>Ir</Button>"), []);
  assert.equal(style('padding: aberto ? 12 : 8').length, 2);
  assert.equal(style("color: erro\n  ? '#ff0000'\n  : 'var(--color-text-primary)',\n opacity: a ? 1 : 0.5").length, 1);
  assert.match(style("color: erro\n  ? '#ff0000'\n  : '#00ff00'").join('\n'), /`color: #ff0000`[\s\S]*`color: #00ff00`/);
  assert.equal(style("width: a ? '12px' : '24px'").length, 2);
  assert.equal(css('<Card style={aberto ? { padding: 12 } : undefined}>x</Card>').length, 1);
  assert.deepEqual(style('margin: passo === 12 ? 0 : base'), []);
});

test('a negative length is flagged, with the token to negate', () => {
  assert.match(style('marginTop: -16').join(), /`margin-top: -16`.*calc\(var\(--space-stack-/);
  assert.match(style("marginLeft: '-8px'").join(), /`margin-left: -8px`/);
  assert.equal(style('marginTop: aberto ? -8 : 0').length, 1);
  assert.match(css('.a { margin-top: -16px; }').join(), /`margin-top: -16px`/);
  assert.deepEqual(style('zIndex: -1, marginTop: -0, order: -1'), []);
});

test('every token notice has its text in Portuguese', () => {
  const code = `.a { color: #123456; background: #ffffff; padding: 16px; margin: 13px; width: 999px; gap: -8px; border-color: var(--color-x);
    fill: var(--color-neutral-high-pure); stroke: var(--color-neutral-900); }`;
  const findings = auditCssFindings(code);
  assert.ok(findings.length >= 8);
  for (const { text, textPt } of findings) {
    assert.doesNotMatch(textPt, /\b(is|not|use the|same value|closest|pick|the)\b/i);
    // The same code in both languages.
    assert.deepEqual(textPt.match(/`[^`]*`/g)?.slice(0, 2), text.match(/`[^`]*`/g)?.slice(0, 2));
  }
});

test('the docs of a component say which props need others', () => {
  const block = formatComponentBlock(COMPONENTS.find((component) => component.name === 'Button')!);
  assert.match(block, /`iconOnly=\{true\}` requires `icon`/);
  assert.match(block, /`tooltipSide` requires `tooltipText`/);
});

test('the examples of every component pass the review', () => {
  const alarms = COMPONENTS.flatMap((component) =>
    component.examples.flatMap((example) =>
      [
        ...usage(example),
        ...css(example),
        ...auditGuidelines(example).map((finding) => `${finding.guideline} ${finding.where}`),
      ].map((item) => `${component.name}: ${item}`),
    ),
  );
  assert.deepEqual(alarms, []);
});

test('the examples of a component use the name the package exports', () => {
  const wrong = COMPONENTS.flatMap(({ name, examples }) =>
    examples.filter((example) => !new RegExp(`<${name}\\b|\\bshow${name}\\(`).test(example)).map((example) => `${name}: ${example.split('\n')[0]}`),
  );
  assert.deepEqual(wrong, []);
});

test('the system prompt says where the icons come from', async () => {
  const { content } = await handleSystemPrompt({});
  assert.match(content[0].text, /from '@fluentui\/react-icons'/);
});

test('with no findings, the voice only speaks for what it checks', () => {
  assert.equal(reviewed(reviewCounts([], [], 0)), 'Não encontrei problemas no que consigo conferir.');
});

/**
 * Avaliação da personalidade do Giro para IA: faz as perguntas de scripts/ai-eval/questions.ts
 * à mesma leitura que o console usa (lib/ai-intent.ts) e dá a nota.
 *
 *   pnpm --filter hub build && pnpm --filter hub eval:ai
 *   pnpm --filter hub eval:ai -- --min 0.8   (falha abaixo de 80% de acertos)
 *
 * Lê o índice do build (dist/ai/index.json), que tem o mapa de relações e as exportações.
 * Uma pergunta passa quando a resposta traz tudo o que se espera e, no máximo, um item a mais.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { QUESTIONS, type Expectation, type Question } from './ai-eval/questions';
import { intentEntries, readTask } from '../src/lib/ai-intent';

const here = path.dirname(fileURLToPath(import.meta.url));
const indexFile = path.join(here, '../dist/ai/index.json');
if (!existsSync(indexFile)) {
  console.error('Rode o build antes: dist/ai/index.json não existe.');
  process.exit(1);
}
const entries = intentEntries(JSON.parse(readFileSync(indexFile, 'utf8')));
// No Flutter, o foco leva a página do widget (/ai/flutter/…): ela também é do componente.
const kindOf = new Map([
  ...entries.map((entry) => [entry.markdown, entry.kind] as const),
  ...entries.flatMap((entry) => (entry.flutter?.markdown ? [[entry.flutter.markdown, entry.kind] as const] : [])),
]);

/** Uma resposta ou uma expectativa, como um conjunto de itens com o tipo na frente. */
const asSet = (expectation: Expectation = {}) =>
  new Set([
    ...(expectation.components ?? []).map((name) => `componente ${name}`),
    ...(expectation.pages ?? []).map((name) => `página ${name}`),
    ...(expectation.gaps ?? []).map((name) => `lacuna ${name}`),
    ...(expectation.tokens ?? []).map((name) => `token ${name}`),
    ...(expectation.props ?? []).map((name) => `prop ${name}`),
    ...(expectation.answers ?? []).map((name) => `resposta ${name}`),
  ]);

/** O que ela responde hoje: a leitura do console. */
function answer(question: Question): Expectation {
  const { focus, gaps, tokens, props, facts } = readTask(question.q, entries);
  return {
    components: focus.filter((item) => kindOf.get(item.markdown) === 'component').map((item) => item.title),
    pages: focus.filter((item) => kindOf.get(item.markdown) === 'page').map((item) => item.title),
    gaps: gaps.map((gap) => gap.label),
    tokens: tokens.map((token) => token.name),
    props: props.map((prop) => `${prop.component}.${prop.name}`),
    answers: facts.map((fact) => fact.id),
  };
}

const results = QUESTIONS.map((question) => {
  const expected = asSet(question.expect);
  const allowed = asSet(question.ok);
  const got = asSet(answer(question));
  const missing = [...expected].filter((item) => !got.has(item));
  const extra = [...got].filter((item) => !expected.has(item) && !allowed.has(item));
  const recall = expected.size ? (expected.size - missing.length) / expected.size : 1;
  return { question, missing, extra, recall, pass: missing.length === 0 && extra.length <= 1 };
});

const pct = (value: number) => `${Math.round(value * 100)}%`.padStart(4);
const summary = (label: string, items: typeof results) => {
  const passed = items.filter((item) => item.pass).length;
  const recall = items.reduce((sum, item) => sum + item.recall, 0) / items.length;
  const noise = items.reduce((sum, item) => sum + item.extra.length, 0) / items.length;
  console.log(`${label.padEnd(18)} ${String(passed).padStart(2)}/${String(items.length).padEnd(2)} ${pct(passed / items.length)}   achou ${pct(recall)}   ruído ${noise.toFixed(1)}`);
};

console.log('\nFalhas\n');
for (const { question, missing, extra } of results.filter((item) => !item.pass)) {
  console.log(`✗ ${question.q}`);
  if (missing.length) console.log(`    faltou: ${missing.join(', ')}`);
  if (extra.length > 1) console.log(`    sobrou: ${extra.join(', ')}`);
}

console.log('\nPor tipo de pergunta\n');
for (const kind of [...new Set(QUESTIONS.map((question) => question.kind))]) {
  summary(kind, results.filter((item) => item.question.kind === kind));
}
console.log('\nPor quem pergunta\n');
for (const who of [...new Set(QUESTIONS.map((question) => question.who))]) {
  summary(who, results.filter((item) => item.question.who === who));
}
console.log('');
summary('Total', results);
console.log('');

const minFlag = process.argv.indexOf('--min');
const min = minFlag > 0 ? Number(process.argv[minFlag + 1]) : 0;
const rate = results.filter((item) => item.pass).length / results.length;
if (rate < min) {
  console.error(`Abaixo do mínimo: ${pct(rate).trim()} < ${pct(min).trim()}.`);
  process.exit(1);
}

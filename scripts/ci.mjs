// Os passos de cada job da CI (.github/workflows/ci.yml). O mesmo comando roda na sua máquina:
//
//   pnpm ci:node        React, tokens, utilities, MCP e Hub
//   pnpm ci:flutter     flutter_giro e Widgetbook (precisa do Flutter instalado)
//   pnpm ci:compose     o Giro para Compose e o showcase (precisa do JDK 17 e do SDK do Android)
//   pnpm ci:storybook   o build do Storybook
//
// Os passos rodam em ordem. Se um falha, os seguintes não rodam, e o fim do log diz qual foi
// e o comando para repetir só ele. O que cada passo roda vem dos package.json (não se repete aqui).
import { spawn, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { delimiter, resolve } from 'node:path';
import { stripVTControlCharacters } from 'node:util';

/**
 * Um script do package.json de uma pasta, rodado nela como o `pnpm run <script>` faz: com os
 * binários do pacote e da raiz (node_modules/.bin) na frente do PATH. Não depende do pnpm, que o
 * job do Flutter não instala.
 */
const script = (dir, name) => {
  const command = JSON.parse(readFileSync(`${dir}/package.json`, 'utf8')).scripts?.[name];
  if (!command) throw new Error(`${dir}/package.json não tem o script "${name}".`);
  // No Windows a variável é "Path"; no Linux, "PATH".
  const key = Object.keys(process.env).find((k) => k.toUpperCase() === 'PATH') ?? 'PATH';
  const path = [resolve(dir, 'node_modules/.bin'), resolve('node_modules/.bin'), process.env[key]].join(delimiter);
  return { command, cwd: dir, env: { [key]: path }, again: `cd ${dir} && pnpm run ${name}` };
};

/** Arquivos gerados que ficam no Git: depois do build, precisam estar iguais ao commit. */
const GENERATED = [
  'packages/tokens/build',
  'packages/flutter/lib/src/tokens',
  'packages/compose/src/commonMain/kotlin/com/zanthus/giro/tokens',
  'packages/compose/src/desktopTest/kotlin/com/zanthus/giro/tokens/GiroCssValues.kt',
  'packages/mcp/src/data',
  'packages/version/src/generated',
];

const generatedUpToDate = () => {
  // Compara o conteúdo (git diff) e procura arquivos novos. O git status não serve: no Windows,
  // ele marca como mudado um arquivo que só tem outro fim de linha.
  const git = (...args) => spawnSync('git', args, { encoding: 'utf8' }).stdout.trim();
  const changed = [git('diff', '--name-only', 'HEAD', '--', ...GENERATED), git('ls-files', '--others', '--exclude-standard', '--', ...GENERATED)]
    .filter(Boolean)
    .join('\n');
  if (!changed) return true;
  console.error(`Estes arquivos gerados mudaram no build e não estão no commit:\n${changed}`);
  console.error('Rode "pnpm build" (ou o build do pacote) na sua máquina e faça commit deles.');
  return false;
};

const JOBS = {
  node: [
    {
      title: 'Lint, tipos, testes e build (React, tokens, utilities, MCP e Hub)',
      command: 'pnpm turbo run lint typecheck test build --continue --filter=!flutter_giro --filter=!widgetbook-flutter --filter=!giro_compose --filter=!showcase-compose',
    },
    { title: 'Testes dos scripts de lançamento', command: 'pnpm test:release' },
    { title: 'Respostas da IA do Hub (mínimo de 90% de acertos)', command: 'pnpm --filter hub eval:ai -- --min 0.9' },
    { title: 'Arquivos gerados em dia', check: generatedUpToDate, again: 'pnpm build' },
  ],
  flutter: [
    { title: 'Analyzer do flutter_giro', ...script('packages/flutter', 'lint') },
    { title: 'Testes do flutter_giro', ...script('packages/flutter', 'test') },
    { title: 'Analyzer do Widgetbook', ...script('apps/widgetbook-flutter', 'lint') },
    { title: 'Testes do Widgetbook', ...script('apps/widgetbook-flutter', 'test') },
    { title: 'Build web do Widgetbook', ...script('apps/widgetbook-flutter', 'build-widgetbook') },
  ],
  compose: [
    { title: 'Compilação do giro_compose (Android, desktop e web), sem avisos', ...script('packages/compose', 'lint') },
    { title: 'Testes do giro_compose', ...script('packages/compose', 'test') },
    { title: 'Compilação do showcase, sem avisos', ...script('apps/showcase-compose', 'lint') },
    { title: 'Testes do showcase', ...script('apps/showcase-compose', 'test') },
    { title: 'Build web do showcase', ...script('apps/showcase-compose', 'build-showcase') },
    { title: 'App Android do showcase', ...script('apps/showcase-compose', 'build-android') },
    { title: 'Pacote do giro_compose, numa pasta local', ...script('packages/compose', 'publish-local') },
    { title: 'Instalação do pacote num app vazio, com as versões mínimas', ...script('packages/compose', 'test-install') },
  ],
  storybook: [
    // Numa máquina limpa, o Storybook precisa dos pacotes do workspace já construídos (o dist do React).
    { title: 'Build dos pacotes que o Storybook usa', command: 'pnpm turbo run build --filter=storybook-react^...' },
    { title: 'Build do Storybook', ...script('apps/storybook-react', 'build-storybook') },
  ],
};

const job = process.argv[2];
const steps = JOBS[job];
if (!steps) {
  console.error(`Job desconhecido: "${job}". Use: ${Object.keys(JOBS).join(', ')}.`);
  process.exit(1);
}
// Como no GitHub Actions, que já define CI=true: sem ela, o vitest do React fica esperando
// mudanças em vez de terminar, e o job nunca acaba na sua máquina.
process.env.CI = 'true';
// No job do Flutter, a falta do Flutter é erro (sem isso, o scripts/flutter.mjs só avisa e pula).
if (job === 'flutter') process.env.GIRO_REQUIRE_FLUTTER = '1';
// O mesmo no do Compose, com o Java e o SDK do Android (scripts/compose.mjs).
if (job === 'compose') process.env.GIRO_REQUIRE_COMPOSE = '1';

// No GitHub Actions, o log de cada passo fica dobrado sob o título dele, e o passo que falha
// aparece no resumo da rodada. Na sua máquina, nada disso é impresso.
const github = process.env.GITHUB_ACTIONS === 'true';
// No título da anotação, vírgula e dois-pontos separam campos: vão escapados, como pede o GitHub.
const escape = (text, property = false) => {
  const escaped = text.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
  return property ? escaped.replace(/:/g, '%3A').replace(/,/g, '%2C') : escaped;
};

/** Roda o comando mostrando a saída na hora, e guarda o fim dela para o resumo do erro. */
const run = (step) =>
  new Promise((done) => {
    const child = spawn(step.command, {
      cwd: step.cwd ?? '.',
      env: { ...process.env, ...step.env },
      stdio: github ? ['inherit', 'pipe', 'pipe'] : 'inherit',
      shell: true,
    });
    let output = '';
    for (const [from, to] of [[child.stdout, process.stdout], [child.stderr, process.stderr]]) {
      from?.setEncoding('utf8').on('data', (text) => {
        to.write(text);
        output = (output + text).slice(-50_000);
      });
    }
    child.on('error', (error) => done({ ok: false, output: String(error) }));
    child.on('close', (code) => done({ ok: code === 0, output }));
  });

/** O trecho que explica a falha: no Gradle, os erros e o "What went wrong"; nos outros, as últimas linhas. */
const reason = (output) => {
  const text = stripVTControlCharacters(output).trim();
  const errors = text.split('\n').filter((line) => /^(e|ERROR): |^\s+[\w.]+(Error|Exception): /.test(line)).slice(0, 10);
  const gradle = [...text.matchAll(/\* What went wrong:\n([\s\S]*?)\n\* Try:/g)].map((match) => match[1].trim());
  return (gradle.length ? [...errors, ...gradle] : text.split('\n').slice(-20)).join('\n').slice(0, 3000);
};

for (const [index, step] of steps.entries()) {
  const label = `[${index + 1}/${steps.length}] ${step.title}`;
  console.log(github ? `::group::${label}` : `\n▶ ${label}\n`);
  const started = Date.now();
  const { ok, output = '' } = step.check ? { ok: step.check() } : await run(step);
  const seconds = Math.round((Date.now() - started) / 1000);
  if (github) console.log('::endgroup::');
  if (!ok) {
    const again = step.again ?? step.command;
    if (github) console.log(`::error title=${escape(`Falhou no job ${job}: ${label}`, true)}::${escape(`Para repetir só este passo: ${again}\n\n${reason(output)}`.trim())}`);
    console.error(`\n✗ Falhou: ${label} (${seconds}s)`);
    console.error(`  Para repetir só este passo: ${again}`);
    process.exit(1);
  }
  console.log(`${github ? '' : '\n'}✓ ${label} (${seconds}s)`);
}
console.log(`\n✓ Job ${job}: tudo certo.`);

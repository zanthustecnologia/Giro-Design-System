#!/usr/bin/env node
/**
 * Confere o último retrato das métricas por um caminho diferente da coleta.
 *
 * 1. Cobertura: nos projetos que ficaram fora do retrato, procura o Giro na branch padrão e em
 *    todas as branches com commit no último ano. Um projeto com o Giro no package.json ou em
 *    `import` do `@giro-ds/react` que não está no retrato é um erro; menção só em documentação
 *    aparece como aviso.
 * 2. Exatidão: clona cada projeto do retrato (só o último commit da branch lida, numa pasta
 *    temporária) e recalcula com `git grep`, sem a busca do GitLab: pacotes, faixas, versões
 *    instaladas, outras bibliotecas de UI e quantos arquivos usam cada componente.
 *
 * Uso (na raiz do monorepo): pnpm reports check. Sai com código 1 se achar diferença.
 * Só lê: não muda nada no GitLab nem no retrato. Mesmas variáveis do collect.mjs.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, posix } from 'node:path';
import process from 'node:process';

import {
  api,
  createProgress,
  GITLAB,
  IGNORED_PATH,
  importedNames,
  listProjects,
  OTHER_UI,
  OUT_DIR,
  PACKAGES,
  paged,
  setProgress,
  SOURCE_FILE,
  TOKEN,
} from './collect.mjs';

/** Branches com commit nesse intervalo também são olhadas na cobertura. */
const RECENT_DAYS = 365;

/** O retrato mais recente da pasta das métricas. */
function latestSnapshot() {
  if (!existsSync(OUT_DIR)) throw new Error(`Não achei a pasta das métricas: ${OUT_DIR}`);
  const files = readdirSync(OUT_DIR)
    .filter((name) => /^\d{4}-W\d{2}\.json$/.test(name))
    .sort();
  if (files.length === 0) throw new Error(`Nenhum retrato em ${OUT_DIR}. Rode antes: pnpm reports generate`);
  const file = files.at(-1);
  return { file, snapshot: JSON.parse(readFileSync(join(OUT_DIR, file), 'utf8')) };
}

/* ------------------------------------------------------------------ */
/* 1. Cobertura                                                        */
/* ------------------------------------------------------------------ */

const search = (projectId, query, ref, perPage = 100) =>
  `/projects/${projectId}/search?scope=blobs&search=${encodeURIComponent(query)}&ref=${encodeURIComponent(ref)}&per_page=${perPage}`;

/** Onde o Giro aparece numa branch: `consumo` (package.json ou import), `menção` ou nada. */
async function giroIn(projectId, ref) {
  const any = await api(search(projectId, '@giro-ds', ref, 1));
  if (!any?.body?.length) return null;
  const manifests = await api(search(projectId, '@giro-ds filename:package.json', ref, 20));
  const manifest = manifests?.body?.find((hit) => posix.basename(hit.path) === 'package.json' && !IGNORED_PATH.test(hit.path));
  if (manifest) return { kind: 'consumo', file: manifest.path };
  for (const ext of ['tsx', 'ts', 'jsx', 'js', 'mjs', 'vue']) {
    const sources = await api(search(projectId, `@giro-ds/react extension:${ext}`, ref, 20));
    const source = sources?.body?.find((hit) => !IGNORED_PATH.test(hit.path));
    if (source) return { kind: 'consumo', file: source.path };
  }
  const sample = await api(search(projectId, '@giro-ds', ref, 5));
  return { kind: 'menção', file: [...new Set(sample?.body?.map((hit) => hit.path) ?? [])].join(', ') };
}

async function checkCoverage(snapshot, problems, notes) {
  const { all, skipped, empty, projects } = await listProjects();
  const inSnapshot = new Set(snapshot.projects.map((project) => project.path));
  const outside = projects.filter((project) => !inSnapshot.has(project.path_with_namespace));
  console.log(
    `Grupo: ${all.length} projetos ativos · ${skipped.length} ignorados de propósito · ${empty.length} vazios · ` +
      `${projects.length} varridos (o retrato diz ${snapshot.projectsScanned}).`,
  );
  if (projects.length !== snapshot.projectsScanned) {
    notes.push(`O grupo tem ${projects.length} projetos a varrer e o retrato varreu ${snapshot.projectsScanned}: rode pnpm reports generate.`);
  }

  const since = Date.now() - RECENT_DAYS * 864e5;
  let searched = 0;
  const bar = createProgress(outside.length);
  setProgress(bar);
  for (const project of outside) {
    bar.start(project.path_with_namespace);
    const branches = await paged(`/projects/${project.id}/repository/branches`);
    const recent = branches.filter((branch) => Date.parse(branch.commit?.committed_date ?? '') > since).map((branch) => branch.name);
    let found = null;
    for (const ref of new Set([project.default_branch, ...recent])) {
      searched++;
      found = await giroIn(project.id, ref);
      if (found) {
        found.ref = ref;
        break;
      }
    }
    if (found?.kind === 'consumo') {
      problems.push(`${project.path_with_namespace} usa o Giro (${found.file}, branch ${found.ref}) e não está no retrato.`);
      bar.finish(`usa o Giro e não está no retrato (branch ${found.ref})`);
    } else if (found) {
      notes.push(`${project.path_with_namespace} só cita o Giro, sem usar (branch ${found.ref}: ${found.file}).`);
      bar.finish(`só cita o Giro (${found.ref})`);
    } else {
      bar.finish();
    }
  }
  bar.end();
  setProgress(null);
  console.log(`Cobertura: ${outside.length} projetos fora do retrato, ${searched} branches olhadas.\n`);
}

/* ------------------------------------------------------------------ */
/* 2. Exatidão                                                         */
/* ------------------------------------------------------------------ */

/** Git sem pedir senha, com o token no cabeçalho (pelo ambiente, não pela linha de comando). */
function gitEnv() {
  const basic = Buffer.from(`oauth2:${TOKEN}`).toString('base64');
  return {
    ...process.env,
    GIT_TERMINAL_PROMPT: '0',
    GIT_CONFIG_COUNT: '1',
    GIT_CONFIG_KEY_0: 'http.extraHeader',
    GIT_CONFIG_VALUE_0: `Authorization: Basic ${basic}`,
  };
}

const git = (args, options = {}) =>
  execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1e9, env: gitEnv(), stdio: ['ignore', 'pipe', 'pipe'], ...options });

/** Arquivos do clone que casam com o padrão (`git grep -l`). */
function grepFiles(dir, args) {
  try {
    return git(['-C', dir, 'grep', '-l', '-I', ...args]).split('\n').filter(Boolean).filter((file) => !IGNORED_PATH.test(file));
  } catch {
    return [];
  }
}

const read = (dir, file) => {
  try {
    return readFileSync(join(dir, file), 'utf8');
  } catch {
    return null;
  }
};
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

/** Versão instalada, lida do lockfile da pasta por um caminho próprio (não o da coleta). */
function installedLocal(dir, folder, pkg) {
  const npm = read(dir, posix.join(folder, 'package-lock.json'));
  if (npm) {
    try {
      const lock = JSON.parse(npm);
      return lock.packages?.[`node_modules/${pkg}`]?.version ?? lock.dependencies?.[pkg]?.version ?? null;
    } catch {
      /* segue para os outros */
    }
  }
  const pnpm = read(dir, posix.join(folder, 'pnpm-lock.yaml'));
  if (pnpm) return pnpm.match(new RegExp(`['/]?${escape(pkg)}@([0-9][^:(\\s'"]*)`))?.[1] ?? null;
  const yarn = read(dir, posix.join(folder, 'yarn.lock'));
  if (yarn) return yarn.match(new RegExp(`"?${escape(pkg)}@[^\\n]*:\\r?\\n\\s+version:? "?([0-9][^"\\s]*)`))?.[1] ?? null;
  return null;
}

/** O que o clone diz: chave → valor, no mesmo formato da leitura do retrato. */
function localFacts(dir) {
  const facts = {};
  for (const file of grepFiles(dir, ['@giro-ds', '--', '*package.json'])) {
    if (posix.basename(file) !== 'package.json') continue;
    let manifest;
    try {
      manifest = JSON.parse(read(dir, file));
    } catch {
      continue;
    }
    const deps = { ...manifest.peerDependencies, ...manifest.devDependencies, ...manifest.dependencies };
    const giro = PACKAGES.filter((pkg) => deps[pkg]);
    if (giro.length === 0) continue;
    for (const pkg of giro) facts[`${file} · ${pkg}`] = `${deps[pkg]} → ${installedLocal(dir, posix.dirname(file), pkg) ?? 'sem lockfile'}`;
    facts[`${file} · outras UIs`] = OTHER_UI.filter((pkg) => deps[pkg]).join(', ') || '—';
  }
  for (const file of grepFiles(dir, ['-E', `['"]@giro-ds/react(/[^'"]*)?['"]`])) {
    if (!SOURCE_FILE.test(file)) continue;
    for (const name of importedNames(read(dir, file) ?? '')) {
      const key = `componente ${name}`;
      facts[key] = (facts[key] ?? 0) + 1;
    }
  }
  return facts;
}

function snapshotFacts(project) {
  const facts = {};
  for (const manifest of project.manifests) {
    for (const pkg of manifest.packages) facts[`${manifest.path} · ${pkg.name}`] = `${pkg.range} → ${pkg.installed ?? 'sem lockfile'}`;
    facts[`${manifest.path} · outras UIs`] = manifest.otherUi.join(', ') || '—';
  }
  for (const [name, count] of Object.entries(project.components)) facts[`componente ${name}`] = count;
  return facts;
}

async function checkAccuracy(snapshot, problems, notes) {
  const work = mkdtempSync(join(tmpdir(), 'giro-check-'));
  try {
    for (const project of snapshot.projects) {
      const dir = join(work, project.path.replaceAll('/', '__'));
      try {
        git(['clone', '-q', '--depth', '1', '--single-branch', '--branch', project.defaultBranch, `${GITLAB}/${project.path}.git`, dir]);
      } catch (error) {
        problems.push(`${project.path}: não consegui clonar a branch ${project.defaultBranch} (${error.stderr?.trim() || error.message}).`);
        console.log(`✖ ${project.path}: não consegui clonar`);
        continue;
      }
      const local = localFacts(dir);
      const remote = snapshotFacts(project);
      const diffs = [...new Set([...Object.keys(local), ...Object.keys(remote)])]
        .filter((key) => local[key] !== remote[key])
        .map((key) => `    ${key}: no código ${local[key] ?? '—'} · no retrato ${remote[key] ?? '—'}`);
      const head = git(['-C', dir, 'log', '-1', '--format=%cI']).trim();
      const changedAfter = Date.parse(head) > Date.parse(snapshot.collectedAt);
      const components = Object.keys(local).filter((key) => key.startsWith('componente ')).length;
      if (diffs.length === 0) {
        console.log(`✔ ${project.path} · ${components} componentes, igual ao retrato`);
      } else if (changedAfter) {
        notes.push(`${project.path} mudou depois do retrato (commit de ${head}): ${diffs.length} diferenças, esperadas. Rode pnpm reports generate.`);
        console.log(`• ${project.path} · mudou depois do retrato, ${diffs.length} diferenças`);
      } else {
        problems.push(`${project.path}: ${diffs.length} diferenças entre o código e o retrato\n${diffs.join('\n')}`);
        console.log(`✖ ${project.path} · ${diffs.length} diferenças`);
      }
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
  console.log('');
}

/* ------------------------------------------------------------------ */

export async function check() {
  if (!GITLAB || !TOKEN) throw new Error('Faltam o GITLAB_URL e o GITLAB_TOKEN no .env.local da raiz do monorepo.');
  const { file, snapshot } = latestSnapshot();
  console.log(`Conferindo o retrato ${file} (${snapshot.projects.length} projetos usam o Giro, coletado em ${snapshot.collectedAt}).\n`);

  const problems = [];
  const notes = [];
  console.log('1. Cobertura: algum projeto usa o Giro e ficou fora?');
  await checkCoverage(snapshot, problems, notes);
  console.log('2. Exatidão: o código de cada projeto bate com o retrato?');
  await checkAccuracy(snapshot, problems, notes);

  if (notes.length) console.log(`Avisos:\n${notes.map((note) => `  • ${note}`).join('\n')}\n`);
  if (problems.length) {
    console.log(`✖ ${problems.length} problemas:\n${problems.map((problem) => `  • ${problem}`).join('\n')}`);
    process.exitCode = 1;
  } else {
    console.log(`✔ O retrato ${file} confere: nenhum projeto de fora usa o Giro e os números batem com o código.`);
  }
}

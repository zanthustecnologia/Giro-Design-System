#!/usr/bin/env node
/** Métricas do Giro: a coleta do retrato da semana (pnpm reports generate). Ver README.md. */
import { execFileSync } from 'node:child_process';
import console from 'node:console';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import process from 'node:process';
import { clearInterval, setInterval, setTimeout } from 'node:timers';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../..');

/** As variáveis do .env.local da raiz que ainda não estão no ambiente (o ambiente ganha). */
function loadEnvLocal() {
  let text = '';
  try {
    text = readFileSync(join(ROOT, '.env.local'), 'utf8');
  } catch {
    return;
  }
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*["']?(.*?)["']?\s*$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2];
  }
}
loadEnvLocal();

export const GITLAB = (process.env.GITLAB_URL ?? '').replace(/\/$/, '');
export const TOKEN = process.env.GITLAB_TOKEN;
export const GROUP = process.env.GIRO_METRICS_GROUP ?? 'web';
export const OUT_DIR = resolve(process.env.GIRO_METRICS_DIR ?? join(ROOT, '..', 'giro-metricas'));
const SKIP = new Set(
  (process.env.GIRO_METRICS_SKIP ?? 'web/design-system-monorepo,web/zanthus-design-system')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean),
);

/** Os pacotes do Giro que a página acompanha. */
export const PACKAGES = ['@giro-ds/react', '@giro-ds/tokens', '@giro-ds/utilities', '@giro-ds/mcp'];

/** Bibliotecas de UI que fazem o papel do Giro: usar uma delas junto com o Giro é uma fuga. */
export const OTHER_UI = [
  '@mui/material',
  '@mui/joy',
  '@mui/x-date-pickers',
  '@mui/x-data-grid',
  'antd',
  '@chakra-ui/react',
  '@mantine/core',
  'primereact',
  'react-bootstrap',
  'reactstrap',
  'bootstrap',
  'semantic-ui-react',
  '@radix-ui/themes',
  '@fluentui/react-components',
];

export const SOURCE_FILE = /\.(tsx?|jsx?|mjs|cjs|vue)$/;
const MCP_CONFIG = /(^|\/)(\.?mcp\.json|config\.toml|settings(\.local)?\.json)$/;
/** Branches de integração olhadas quando a padrão não tem o Giro e está mais velha que elas. */
const INTEGRATION_BRANCHES = ['developer', 'develop', 'Develop', 'development', 'staging', 'homolog', 'main', 'master'];
/**
 * Buscas por tipo de arquivo. A busca do GitLab devolve no máximo 100 resultados por consulta,
 * e um lockfile sozinho enche esse limite; com filtro, cada consulta pagina além de 100.
 * Sem aspas: com aspas, a busca do GitLab não acha nada.
 */
const SEARCHES = [
  '@giro-ds filename:package.json',
  ...['tsx', 'ts', 'jsx', 'js', 'mjs', 'vue'].map((ext) => `@giro-ds/react extension:${ext}`),
  '@giro-ds/mcp extension:json',
  '@giro-ds/mcp extension:toml',
];
export const IGNORED_PATH = /(^|\/)(node_modules|dist|build|coverage|storybook-static|\.next)\//;

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/* ------------------------------------------------------------------ */
/* Progresso                                                           */
/* ------------------------------------------------------------------ */

/**
 * No terminal, uma barra numa linha só: porcentagem, contagem, tempo restante e o projeto da
 * vez, com um indicador que gira para mostrar que segue vivo (inclusive quando o GitLab pede
 * para esperar). Os projetos que usam o Giro e os erros aparecem acima da barra. Fora do
 * terminal (log redirecionado), uma linha por projeto, sem códigos de controle.
 */
export function createProgress(total) {
  const tty = Boolean(process.stdout.isTTY);
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const started = Date.now();
  let done = 0;
  let frame = 0;
  let current = '';
  let waiting = '';
  let ended = false;

  const render = () => {
    if (!tty || ended) return;
    const width = 24;
    const ratio = total ? done / total : 1;
    const filled = Math.round(ratio * width);
    const elapsed = (Date.now() - started) / 1000;
    const eta = done > 0 ? Math.round((elapsed / done) * (total - done)) : null;
    const etaText = eta === null ? 'calculando o tempo' : eta >= 60 ? `~${Math.ceil(eta / 60)} min restantes` : `~${eta}s restantes`;
    const tail = waiting || current;
    let line = `${frames[frame]} ${'█'.repeat(filled)}${'░'.repeat(width - filled)} ${Math.round(ratio * 100)}% · ${done}/${total} · ${etaText}${tail ? ` · ${tail}` : ''}`;
    const columns = process.stdout.columns || 100;
    if (line.length > columns - 1) line = `${line.slice(0, columns - 2)}…`;
    process.stdout.write(`\r\x1b[2K${line}`);
  };

  const timer = tty
    ? setInterval(() => {
        frame = (frame + 1) % frames.length;
        render();
      }, 120)
    : null;
  timer?.unref();

  const log = (message) => {
    process.stdout.write(tty ? `\r\x1b[2K${message}\n` : `${message}\n`);
    render();
  };

  return {
    /** Começa um projeto. */
    start(label) {
      current = label;
      if (!tty) process.stdout.write(`[${done + 1}/${total}] ${label}`);
      render();
    },
    /** Termina o projeto da vez; com nota, ela fica registrada acima da barra. */
    finish(note) {
      done++;
      if (!tty) process.stdout.write(note ? ` · ${note}\n` : '\n');
      else if (note) log(`${current} · ${note}`);
      render();
    },
    /** O GitLab pediu para esperar: mostra na barra; 0 limpa. */
    wait(seconds) {
      waiting = seconds ? `o GitLab pediu para esperar ${seconds}s` : '';
      if (!tty && seconds) process.stdout.write(` (o GitLab pediu para esperar ${seconds}s)`);
      render();
    },
    /** Apaga a barra no fim. */
    end() {
      if (timer) clearInterval(timer);
      ended = true;
      if (tty) process.stdout.write('\r\x1b[2K');
      const minutes = Math.round((Date.now() - started) / 60000);
      log(`Varredura feita em ${minutes < 1 ? 'menos de 1 min' : `${minutes} min`}.`);
    },
  };
}

/** A barra da varredura em andamento, para o api() avisar das esperas. */
let progress = null;
/** Liga ou desliga a barra que o api() avisa (o check usa a dele). */
export const setProgress = (bar) => {
  progress = bar;
};

/* ------------------------------------------------------------------ */
/* GitLab                                                              */
/* ------------------------------------------------------------------ */

/** Chama a API do GitLab. 404 vira null; 429 e 5xx esperam e tentam de novo. */
export async function api(path, { raw = false } = {}) {
  for (let attempt = 0; ; attempt++) {
    const response = await globalThis.fetch(`${GITLAB}/api/v4${path}`, { headers: { 'PRIVATE-TOKEN': TOKEN } });
    if (response.status === 429 || response.status >= 500) {
      if (attempt >= 6) throw new Error(`GitLab respondeu ${response.status} em ${path}`);
      const wait = Number(response.headers.get('retry-after')) || 5 * 2 ** attempt;
      if (progress) progress.wait(wait);
      else process.stdout.write(`  (o GitLab pediu para esperar ${wait}s)\n`);
      await sleep(wait * 1000);
      progress?.wait(0);
      continue;
    }
    if (response.status === 404) return null;
    if (response.status === 401 || response.status === 403) {
      throw new Error(`GitLab recusou o token (${response.status}). Confira o escopo read_api.`);
    }
    if (!response.ok) throw new Error(`GitLab respondeu ${response.status} em ${path}`);
    return { body: raw ? await response.text() : await response.json(), headers: response.headers };
  }
}

/** Todas as páginas de uma listagem. */
export async function paged(path) {
  const all = [];
  let page = 1;
  for (;;) {
    const result = await api(`${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
    if (!result) break;
    all.push(...result.body);
    const next = result.headers.get('x-next-page');
    if (!next) break;
    page = Number(next);
  }
  return all;
}

const rawFile = async (project, path) => {
  const result = await api(
    `/projects/${project.id}/repository/files/${encodeURIComponent(path)}/raw?ref=${encodeURIComponent(project.ref ?? project.default_branch)}`,
    { raw: true },
  );
  return result?.body ?? null;
};

/** Roda `task` em cada item, no máximo `limit` de cada vez. */
async function pool(items, limit, task) {
  const results = [];
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await task(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

/* ------------------------------------------------------------------ */
/* Leitura dos arquivos                                                */
/* ------------------------------------------------------------------ */

/** Versão instalada de `pkg` no lockfile da pasta (npm, pnpm ou yarn). */
async function installedVersions(project, dir, packages) {
  const found = {};
  const npmLock = await rawFile(project, posix.join(dir, 'package-lock.json'));
  if (npmLock) {
    try {
      const lock = JSON.parse(npmLock);
      for (const pkg of packages) {
        const version = lock.packages?.[`node_modules/${pkg}`]?.version ?? lock.dependencies?.[pkg]?.version;
        if (version) found[pkg] = version;
      }
      return found;
    } catch {
      /* lockfile inválido: tenta os outros */
    }
  }
  const pnpmLock = await rawFile(project, posix.join(dir, 'pnpm-lock.yaml'));
  if (pnpmLock) {
    for (const pkg of packages) {
      const escaped = pkg.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
      const match = pnpmLock.match(new RegExp(`'?${escaped}'?:\\s*\\n\\s*specifier:[^\\n]*\\n\\s*version:\\s*([0-9][^\\s(]*)`));
      if (match) found[pkg] = match[1];
    }
    return found;
  }
  const yarnLock = await rawFile(project, posix.join(dir, 'yarn.lock'));
  if (yarnLock) {
    for (const pkg of packages) {
      const escaped = pkg.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
      const match = yarnLock.match(new RegExp(`"?${escaped}@[^\\n]*:\\n\\s+version "?([0-9][^"\\s]*)`));
      if (match) found[pkg] = match[1];
    }
  }
  return found;
}

/** Os pacotes do Giro e as outras bibliotecas de UI declarados num package.json. */
async function readManifest(project, path) {
  const text = await rawFile(project, path);
  if (!text) return null;
  let manifest;
  try {
    manifest = JSON.parse(text);
  } catch {
    return null;
  }
  const deps = { ...manifest.peerDependencies, ...manifest.devDependencies, ...manifest.dependencies };
  const giro = PACKAGES.filter((pkg) => deps[pkg]);
  if (giro.length === 0) return null;
  const installed = await installedVersions(project, posix.dirname(path), giro);
  return {
    path,
    packages: giro.map((name) => ({ name, range: deps[name], installed: installed[name] ?? null })),
    otherUi: OTHER_UI.filter((pkg) => deps[pkg]),
  };
}

/**
 * Componentes importados do `@giro-ds/react` num arquivo: `import { Button, Dialog as D }`,
 * `export { Button }` e `import * as Giro` (conta o `Giro.Button`). Ignora os tipos.
 */
export function importedNames(source) {
  const names = new Set();
  const statement = /(?:import|export)\s+(type\s+)?([^;'"`]*?)\s+from\s+['"]@giro-ds\/react(?:\/[^'"]*)?['"]/g;
  for (const match of source.matchAll(statement)) {
    if (match[1]) continue;
    const clause = match[2];
    const braces = clause.match(/\{([\s\S]*)\}/);
    if (braces) {
      for (const spec of braces[1].split(',')) {
        const item = spec.trim();
        if (!item || item.startsWith('type ')) continue;
        const name = item.split(/\s+as\s+/)[0].trim();
        if (/^[A-Za-z_$][\w$]*$/.test(name) && !/(Props|Type|Types)$/.test(name)) names.add(name);
      }
    }
    const namespace = clause.match(/\*\s+as\s+([A-Za-z_$][\w$]*)/);
    if (namespace) {
      const usage = new RegExp(`\\b${namespace[1]}\\.([A-Z][\\w$]*)`, 'g');
      for (const used of source.matchAll(usage)) names.add(used[1]);
    }
  }
  return [...names];
}

/**
 * De que componente é cada nome exportado pelo `@giro-ds/react`, lido do index.ts do pacote:
 * a pasta de onde o nome vem (`useToast` e `ToastProvider` → Toast, `G_Button` → Button).
 * Um reexport de outro pacote (os helpers do tanstack) é do componente exportado logo acima;
 * um hook (`../hooks`) não é componente e fica de fora (`null`).
 */
export function componentIndex(source) {
  const index = new Map();
  let last = null;
  const statement = /^export\s+(?:type\s+)?\{([^}]*)\}\s+from\s+['"]([^'"]+)['"]/gm;
  for (const [, list, from] of source.matchAll(statement)) {
    let component;
    if (from.startsWith('./')) component = last = from.split('/')[1];
    else if (from.startsWith('.')) component = null;
    else component = last;
    for (const spec of list.split(',')) {
      const item = spec.trim().replace(/^type\s+/, '');
      if (!item) continue;
      const exported = item.split(/\s+as\s+/).pop().trim();
      if (exported !== 'default' && !index.has(exported)) index.set(exported, component);
    }
  }
  return index;
}

let giroIndex;
/** O índice do pacote React deste monorepo, lido uma vez. */
function reactIndex() {
  giroIndex ??= componentIndex(readFileSync(join(ROOT, 'packages/react/src/components/index.ts'), 'utf8'));
  return giroIndex;
}

/**
 * Os componentes que um arquivo usa: cada componente conta uma vez, mesmo com vários nomes
 * (`TableV2` e `createTableColumnHelper` são a Table uma vez só). Um nome que o índice não
 * conhece, de uma versão antiga do pacote, fica como está.
 */
export function usedComponents(source, index = reactIndex()) {
  const used = new Set();
  for (const name of importedNames(source)) {
    const component = index.has(name) ? index.get(name) : name;
    if (component) used.add(component);
  }
  return [...used];
}

/* ------------------------------------------------------------------ */
/* Um projeto                                                          */
/* ------------------------------------------------------------------ */

/** Endereço da busca de código num projeto, numa branch. */
const searchPath = (project, query, ref) =>
  `/projects/${project.id}/search?scope=blobs&search=${encodeURIComponent(query)}&ref=${encodeURIComponent(ref)}`;

/** Se a branch tem alguma menção ao Giro: uma consulta só, com um resultado. */
async function mentionsGiro(project, ref) {
  const result = await api(`${searchPath(project, '@giro-ds', ref)}&per_page=1`);
  return Boolean(result?.body?.length);
}

/**
 * A branch a ler: a padrão, se ela tem o Giro. Se não tem, a branch de integração mais recente
 * que seja mais nova que a padrão (há projetos com a master parada e o código na developer).
 */
export function candidateBranches(branches, defaultBranch) {
  const date = (branch) => Date.parse(branch.commit?.committed_date ?? '') || 0;
  const main = branches.find((branch) => branch.name === defaultBranch);
  return branches
    .filter((branch) => branch.name !== defaultBranch && INTEGRATION_BRANCHES.includes(branch.name))
    .filter((branch) => !main || date(branch) > date(main))
    .sort((a, b) => date(b) - date(a))
    .map((branch) => branch.name);
}

async function branchWithGiro(project) {
  if (await mentionsGiro(project, project.default_branch)) return project.default_branch;
  const branches = (await api(`/projects/${project.id}/repository/branches?per_page=100`))?.body ?? [];
  for (const name of candidateBranches(branches, project.default_branch)) {
    if (await mentionsGiro(project, name)) return name;
  }
  return null;
}

export async function scanProject(project) {
  const ref = await branchWithGiro(project);
  if (!ref) return null;
  project = { ...project, ref };

  const hits = [];
  for (const query of SEARCHES) hits.push(...(await paged(searchPath(project, query, ref))));
  const paths = [...new Set(hits.map((hit) => hit.path))].filter((path) => !IGNORED_PATH.test(path));
  if (paths.length === 0) return null;

  const manifests = (
    await pool(
      paths.filter((path) => posix.basename(path) === 'package.json'),
      4,
      (path) => readManifest(project, path),
    )
  ).filter(Boolean);

  const components = {};
  await pool(
    paths.filter((path) => SOURCE_FILE.test(path)),
    6,
    async (path) => {
      const source = await rawFile(project, path);
      if (!source) return;
      for (const name of usedComponents(source)) components[name] = (components[name] ?? 0) + 1;
    },
  );

  const mcp = paths.some((path) => MCP_CONFIG.test(path)) || manifests.some((m) => m.packages.some((p) => p.name === '@giro-ds/mcp'));

  if (manifests.length === 0 && Object.keys(components).length === 0) return null;

  return {
    path: project.path_with_namespace,
    name: project.name,
    url: project.web_url,
    defaultBranch: ref,
    lastActivityAt: project.last_activity_at,
    manifests,
    components,
    mcp,
  };
}

/* ------------------------------------------------------------------ */
/* npm                                                                 */
/* ------------------------------------------------------------------ */

/** `Date` → `AAAA-MM-DD`, no fuso de quem roda. */
export const isoDay = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** Semana ISO 8601 (começa na segunda; a semana 1 tem a primeira quinta-feira do ano): `2026-W50`. */
export function isoWeek(date) {
  const day = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const weekday = (day.getUTCDay() + 6) % 7; // segunda = 0
  day.setUTCDate(day.getUTCDate() - weekday + 3); // a quinta-feira da semana decide o ano
  const year = day.getUTCFullYear();
  const firstThursday = new Date(Date.UTC(year, 0, 4));
  firstThursday.setUTCDate(firstThursday.getUTCDate() - ((firstThursday.getUTCDay() + 6) % 7) + 3);
  const week = 1 + Math.round((day - firstThursday) / (7 * 86400000));
  return `${year}-W${String(week).padStart(2, '0')}`;
}

/**
 * Última versão de cada pacote e os downloads diários do último ano (o npm fecha o dia com
 * atraso: a série vai até ontem). Sem rede para o npm, a página mostra "sem dado".
 */
async function npmInfo(today) {
  const latest = {};
  const downloads = {};
  const end = new Date(today);
  end.setDate(end.getDate() - 1);
  const start = new Date(end);
  start.setDate(start.getDate() - 364);
  for (const pkg of PACKAGES) {
    try {
      const response = await globalThis.fetch(`https://registry.npmjs.org/${pkg}/latest`);
      if (response.ok) latest[pkg] = (await response.json()).version;
    } catch {
      /* sem versão */
    }
    try {
      const response = await globalThis.fetch(`https://api.npmjs.org/downloads/range/${isoDay(start)}:${isoDay(end)}/${pkg}`);
      if (response.ok) {
        const data = await response.json();
        downloads[pkg] = Object.fromEntries(data.downloads.map((entry) => [entry.day, entry.downloads]));
      }
    } catch {
      /* sem downloads */
    }
  }
  return { latest, downloads };
}

/* ------------------------------------------------------------------ */
/* Principal                                                           */
/* ------------------------------------------------------------------ */

/** Os projetos do grupo a varrer, e os que ficam de fora (de propósito ou vazios). */
export async function listProjects() {
  const all = await paged(
    `/groups/${encodeURIComponent(GROUP)}/projects?include_subgroups=true&archived=false&order_by=id&sort=asc`,
  );
  const skipped = all.filter((project) => SKIP.has(project.path_with_namespace));
  const empty = all.filter((project) => !SKIP.has(project.path_with_namespace) && (project.empty_repo || !project.default_branch));
  const projects = all.filter((project) => !skipped.includes(project) && !empty.includes(project));
  return { all, skipped, empty, projects };
}

export async function main() {
  if (!GITLAB) {
    throw new Error('Falta o GITLAB_URL. Ponha GITLAB_URL=<endereço do GitLab> no arquivo .env.local da raiz do monorepo.');
  }
  if (!TOKEN) {
    throw new Error(
      'Falta o GITLAB_TOKEN. Ponha GITLAB_TOKEN=<seu token read_api> no arquivo .env.local da raiz do monorepo (fora do Git).',
    );
  }
  const today = new Date();
  const week = isoWeek(today);
  console.log(`Métricas do Giro · semana ${week} · grupo ${GROUP} em ${GITLAB}`);

  const { projects } = await listProjects();
  console.log(`${projects.length} projetos para varrer.\n`);

  const using = [];
  progress = createProgress(projects.length);
  for (const project of projects) {
    progress.start(project.path_with_namespace);
    try {
      const result = await scanProject(project);
      if (result) using.push(result);
      progress.finish(result ? `usa o Giro (${Object.keys(result.components).length} componentes)` : undefined);
    } catch (error) {
      progress.finish(`erro: ${error.message}`);
    }
  }
  progress.end();
  progress = null;

  const { latest, downloads } = await npmInfo(today);
  const snapshot = {
    schema: 2,
    week,
    date: isoDay(today),
    collectedAt: today.toISOString(),
    source: { gitlab: GITLAB, group: GROUP },
    projectsScanned: projects.length,
    latest,
    downloads,
    projects: using,
  };

  if (!existsSync(OUT_DIR)) {
    mkdirSync(OUT_DIR, { recursive: true });
    console.warn(`\nCriei ${OUT_DIR}. Ela deve ser o clone do repositório privado das métricas.`);
  }
  const file = join(OUT_DIR, `${week}.json`);
  writeFileSync(file, `${JSON.stringify(snapshot, null, 2)}\n`);

  console.log(`\n${using.length} de ${projects.length} projetos usam o Giro. Retrato gravado em ${file}`);

  if (process.env.GIRO_METRICS_PUSH === '1') {
    const git = (...args) => execFileSync('git', ['-C', OUT_DIR, ...args], { stdio: 'inherit' });
    git('add', `${week}.json`);
    try {
      git('commit', '-m', `Retrato da semana ${week}`);
    } catch {
      console.log('Nada mudou desde o último retrato desta semana: sem commit.');
      return;
    }
    git('pull', '--rebase');
    git('push');
    console.log('Commit e push feitos no repositório das métricas.');
  } else {
    console.log('Para ver: com GIRO_METRICS=1 no apps/hub/.env.local, rode pnpm hub e abra /metricas.');
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`\n${error.message}`);
    process.exit(1);
  });
}

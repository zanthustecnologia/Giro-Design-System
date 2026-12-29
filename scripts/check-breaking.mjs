// Barra mudança incompatível fora de uma major.
//
// Compara a API pública da última versão publicada (a tag do Git) com o código atual:
//   - @giro-ds/react: exports, componentes e props (lidos dos .types.ts pelo gerador do MCP);
//   - @giro-ds/tokens: os nomes das variáveis CSS em build/css.
// Se o plano de release (os changesets) não sobe a major de um pacote com mudança
// incompatível, o script falha e diz o que mudou. Quem escreve o changeset (pessoa ou IA)
// não precisa lembrar da regra: a regra roda sozinha antes do `changeset version`.
//
// Uso:
//   pnpm check:breaking                      compara com a tag da versão atual de cada pacote
//   node scripts/check-breaking.mjs --base @giro-ds/react@12.2.0 --head @giro-ds/react@12.3.0
//                                            compara duas versões quaisquer (só relata)
// Escape: GIRO_BREAKING_OK=1 deixa passar. Use só com a decisão escrita no MR.

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

// ---------- comparação (funções puras, testadas em check-breaking.test.mjs) ----------

/** Valores de uma união só de literais (`'sm' | 'md' | 10`), ou null se o tipo for outro. */
export function literalUnion(type) {
  const parts = type.split('|').map((part) => part.trim()).filter((part) => part && part !== 'undefined');
  if (!parts.length || !parts.every((part) => /^(['"`]).*\1$|^-?\d+(\.\d+)?$|^(true|false|null)$/.test(part))) return null;
  return parts.map((part) => part.replace(/^["`]|["`]$/g, "'"));
}

const isLiteral = (value) => literalUnion(value) !== null;
const normalize = (value) => value.replace(/\s+/g, ' ').replace(/"/g, "'").trim();

/** Compara duas APIs do React no formato do gerador (`{ components, exports }`). */
export function compareReactApi(base, head) {
  const breaking = [];
  const review = [];
  const headExports = new Set(head.exports);

  for (const name of base.exports) {
    if (!headExports.has(name)) breaking.push(`\`${name}\` deixou de ser exportado.`);
  }

  const headComponents = new Map(head.components.map((component) => [component.name, component]));
  for (const before of base.components) {
    const after = headComponents.get(before.name);
    if (!after) continue; // se sumiu dos exports, já entrou acima
    const afterProps = new Map(after.props.map((prop) => [prop.name, prop]));
    const beforeNames = new Set(before.props.map((prop) => prop.name));

    for (const prop of before.props) {
      const now = afterProps.get(prop.name);
      const where = `**${before.name}:** \`${prop.name}\``;
      if (!now) {
        breaking.push(`${where} foi removida.`);
        continue;
      }
      if (!prop.required && now.required) breaking.push(`${where} passou a ser obrigatória.`);

      const oldValues = literalUnion(prop.type);
      const newValues = literalUnion(now.type);
      if (oldValues && newValues) {
        const removed = oldValues.filter((value) => !newValues.includes(value));
        if (removed.length) breaking.push(`${where} não aceita mais ${removed.join(', ')}.`);
      } else if (normalize(prop.type) !== normalize(now.type)) {
        review.push(`${where} mudou de tipo: \`${prop.type}\` → \`${now.type}\`.`);
      }

      const oldDefault = prop.defaultValue;
      const newDefault = now.defaultValue;
      if (oldDefault !== undefined && newDefault !== undefined && normalize(oldDefault) !== normalize(newDefault)) {
        const line = `${where} mudou o valor padrão: \`${oldDefault}\` → \`${newDefault}\`.`;
        (isLiteral(oldDefault) && isLiteral(newDefault) ? breaking : review).push(line);
      }
    }

    for (const prop of after.props) {
      if (!beforeNames.has(prop.name) && prop.required) {
        breaking.push(`**${before.name}:** a prop nova \`${prop.name}\` é obrigatória.`);
      }
    }
  }
  return { breaking, review };
}

export const cssVarNames = (css) => [...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]);
const cssImports = (css) => [...css.matchAll(/@import\s+['"](\.[^'"]+)['"]/g)].map((match) => match[1]);

/** Variáveis que um arquivo entrega a quem o importa, seguindo os @import relativos. */
export function reachableVars(files, path, seen = new Set()) {
  if (seen.has(path) || !(path in files)) return new Set();
  seen.add(path);
  const vars = new Set(cssVarNames(files[path]));
  for (const relative of cssImports(files[path])) {
    const target = join(dirname(path), relative).replace(/\\/g, '/');
    for (const name of reachableVars(files, target, seen)) vars.add(name);
  }
  return vars;
}

/**
 * Compara arquivo por arquivo (`{ caminho: css }`): quem importa um arquivo perde as
 * variáveis que saíram dele, mesmo que elas tenham ido para outro arquivo.
 */
export function compareTokenFiles(base, head) {
  const breaking = [];
  const review = [];
  const list = (vars) => vars.slice(0, 8).map((variable) => `\`${variable}\``).join(', ')
    + (vars.length > 8 ? ` e mais ${vars.length - 8}` : '');
  const definedAtHead = new Set(Object.values(head).flatMap(cssVarNames));

  for (const path of Object.keys(base).sort()) {
    const name = path.replace(/^.*build\//, 'build/');
    if (!(path in head)) {
      breaking.push(`\`${name}\` deixou de existir.`);
      continue;
    }
    const after = reachableVars(head, path);
    const removed = [...reachableVars(base, path)].filter((variable) => !after.has(variable)).sort();
    if (!removed.length) continue;
    // Um tema só sobrescreve valores: deixar de sobrescrever uma variável que continua
    // existindo muda a cor no tema, mas não quebra o código de ninguém.
    if (/\/themes\//.test(path)) {
      const gone = removed.filter((variable) => !definedAtHead.has(variable));
      const kept = removed.filter((variable) => definedAtHead.has(variable));
      if (gone.length) breaking.push(`\`${name}\` não entrega mais ${gone.length} variáveis: ${list(gone)}.`);
      if (kept.length) review.push(`\`${name}\` deixou de sobrescrever ${list(kept)} (a variável continua existindo).`);
      continue;
    }
    breaking.push(`\`${name}\` não entrega mais ${removed.length} variáveis: ${list(removed)}.`);
  }
  return { breaking, review };
}

// ---------- leitura das versões ----------

const git = (args, options = {}) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, ...options });

function refExists(ref) {
  return spawnSync('git', ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], { cwd: root }).status === 0;
}

/** Copia arquivos de uma ref do Git para uma pasta, sem tocar no índice nem na árvore de trabalho. */
function extract(ref, paths, dest, keep = () => true) {
  const entries = git(['ls-tree', '-r', ref, '--', ...paths])
    .split('\n').filter(Boolean)
    .map((line) => { const [meta, path] = line.split('\t'); return { sha: meta.split(' ')[2], path }; })
    .filter(({ path }) => keep(path));
  const out = execFileSync('git', ['cat-file', '--batch'], {
    cwd: root, input: entries.map(({ sha }) => sha).join('\n') + '\n', maxBuffer: 256 * 1024 * 1024,
  });
  let offset = 0;
  for (const { path } of entries) {
    const headerEnd = out.indexOf(10, offset);
    const size = Number(out.subarray(offset, headerEnd).toString().split(' ')[2]);
    const content = out.subarray(headerEnd + 1, headerEnd + 1 + size);
    offset = headerEnd + 1 + size + 1;
    const target = join(dest, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
}

/** API do React numa ref (ou na árvore de trabalho, se ref for null). */
function reactApi(ref) {
  const out = join(root, 'packages/react/node_modules/.giro-api');
  mkdirSync(out, { recursive: true });
  const label = (ref ?? 'worktree').replace(/[^\w.-]/g, '_');
  const json = join(out, `${label}.json`);
  const env = { ...process.env, GIRO_API_JSON: json };
  if (ref) {
    // Dentro de packages/react/node_modules, para os imports (react, radix…) resolverem como no pacote.
    const dir = join(out, label);
    rmSync(dir, { recursive: true, force: true });
    extract(ref, ['packages/react/src', 'packages/react/tsconfig.json'], dir,
      (path) => /\.(tsx?|json)$/.test(path) && !/\.(test|spec|stories)\./.test(path));
    env.GIRO_REACT_DIR = join(dir, 'packages/react');
  } else {
    delete env.GIRO_REACT_DIR;
  }
  // Uma string só: no Windows o pnpm é um .cmd e precisa do shell.
  const run = spawnSync('pnpm exec tsx scripts/generate.ts', { cwd: join(root, 'packages/mcp'), env, encoding: 'utf8', shell: true });
  if (run.status !== 0 || !existsSync(json)) {
    throw new Error(`Não consegui ler a API do React em ${ref ?? 'árvore de trabalho'}:\n${run.stdout}\n${run.stderr}`);
  }
  const skipped = (run.stdout + run.stderr).split('\n').filter((line) => /^(⚠️|❌)/.test(line.trim()));
  return { api: JSON.parse(readFileSync(json, 'utf8')), skipped };
}

/** Os CSS publicados dos tokens numa ref (ou na árvore de trabalho): `{ caminho: conteúdo }`. */
function tokenFiles(ref) {
  const dir = 'packages/tokens/build/css';
  if (!ref) {
    const walk = (path) => readdirSync(join(root, path), { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory() ? walk(`${path}/${entry.name}`) : entry.name.endsWith('.css') ? [`${path}/${entry.name}`] : []);
    return Object.fromEntries(walk(dir).map((path) => [path, readFileSync(join(root, path), 'utf8')]));
  }
  return Object.fromEntries(git(['ls-tree', '-r', '--name-only', ref, '--', dir]).split('\n')
    .filter((path) => path.endsWith('.css')).map((path) => [path, git(['show', `${ref}:${path}`])]));
}

const CHECKS = {
  '@giro-ds/react': (base, head) => {
    const before = reactApi(base);
    const after = reactApi(head);
    const result = compareReactApi(before.api, after.api);
    for (const line of new Set([...before.skipped, ...after.skipped])) result.review.push(`Componente fora da comparação: ${line.trim()}`);
    return result;
  },
  '@giro-ds/tokens': (base, head) => compareTokenFiles(tokenFiles(base), tokenFiles(head)),
};

async function releasePlan() {
  const changesetsRequire = createRequire(require.resolve('@changesets/cli'));
  const getReleasePlan = changesetsRequire('@changesets/get-release-plan').default;
  const { releases } = await getReleasePlan(root);
  return new Map(releases.filter((release) => release.type !== 'none').map((release) => [release.name, release.type]));
}

function print(name, base, head, { breaking, review }) {
  console.log(`\n${name}: ${base} → ${head ?? 'código atual'}`);
  if (!breaking.length && !review.length) console.log('  Nenhuma mudança incompatível encontrada.');
  for (const line of breaking) console.log(`  ✗ ${line}`);
  for (const line of review) console.log(`  ? ${line}`);
}

async function main(argv) {
  const arg = (flag) => { const index = argv.indexOf(flag); return index >= 0 ? argv[index + 1] : undefined; };
  const base = arg('--base');
  const head = arg('--head');

  if (base) {
    const name = base.slice(0, base.lastIndexOf('@'));
    if (!CHECKS[name]) throw new Error(`Sem checagem para ${name}.`);
    print(name, base, head, CHECKS[name](base, head ?? null));
    return 0;
  }

  const plan = await releasePlan();
  let blocked = false;
  for (const name of Object.keys(CHECKS)) {
    const dir = name.replace('@giro-ds/', 'packages/');
    const { version } = JSON.parse(readFileSync(join(root, dir, 'package.json'), 'utf8'));
    const tag = `${name}@${version}`;
    if (!refExists(tag)) {
      console.log(`\n${name}: a tag ${tag} não existe neste clone (busque as tags com git fetch --tags). Pulei.`);
      continue;
    }
    const result = CHECKS[name](tag, null);
    print(name, tag, null, result);
    const bump = plan.get(name);
    if (result.breaking.length && bump !== 'major') {
      blocked = true;
      console.log(bump
        ? `  → O changeset sobe ${name} como ${bump}, mas há mudança incompatível: precisa ser major.`
        : `  → Há mudança incompatível em ${name} e nenhum changeset para ele: crie um changeset major.`);
    }
    if (result.review.length) console.log('  Os itens com ? não bloqueiam: confira se quem usa precisa mudar o código. Se precisar, é major.');
  }

  if (!blocked) return 0;
  console.log(`
Para seguir:
  1. Mude o changeset do pacote para "major".
  2. No texto do changeset, escreva a seção "Mudanças incompatíveis" com o "Como migrar" (docs/changelog.md).
  Se a mudança não quebrar ninguém de verdade, rode de novo com GIRO_BREAKING_OK=1 e explique o porquê no MR.`);
  if (process.env.GIRO_BREAKING_OK === '1') {
    console.log('\nGIRO_BREAKING_OK=1: seguindo mesmo assim.');
    return 0;
  }
  return 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv.slice(2));
}

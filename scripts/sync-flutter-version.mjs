// Leva a versão do flutter_giro, que o changesets muda no packages/flutter/package.json, para o
// pubspec.yaml (o que o pub.dev lê). Roda depois do `changeset version` (pnpm changeset:version).
//
// Também põe a data no título da versão nova do CHANGELOG.md (`## 0.6.0` → `## 0.6.0 - 2026-12-06`):
// o pacote é privado no npm, o changesets não cria tag para ele, e o changelog do Hub tira a
// data da tag ou do título. O teste version_test.dart, no pacote, confere as duas versões.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// Os arquivos podem estar com CRLF (Windows): o \r fica no fim da linha.
const VERSION_LINE = /^version:[ \t]*(\S+)[ \t]*(\r?)$/m;

/** A versão do package.json e a do pubspec.yaml do pacote Flutter. */
function flutterVersions(cwd) {
  const dir = join(cwd, 'packages', 'flutter');
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).version;
  const pubspec = VERSION_LINE.exec(readFileSync(join(dir, 'pubspec.yaml'), 'utf8'))?.[1];
  if (!pkg || !pubspec) throw new Error('packages/flutter: versão faltando no package.json ou no pubspec.yaml.');
  return { pkg, pubspec };
}

/** Copia a versão para o pubspec.yaml e data o título dela no CHANGELOG.md. Diz se mudou algo. */
export function syncFlutterVersion(cwd = root, today = new Date().toISOString().slice(0, 10)) {
  const dir = join(cwd, 'packages', 'flutter');
  const { pkg, pubspec } = flutterVersions(cwd);
  if (pkg === pubspec) return false;

  const pubspecFile = join(dir, 'pubspec.yaml');
  writeFileSync(pubspecFile, readFileSync(pubspecFile, 'utf8').replace(VERSION_LINE, (_, __, cr) => `version: ${pkg}${cr}`));

  const changelogFile = join(dir, 'CHANGELOG.md');
  const heading = new RegExp(`^## ${pkg.replace(/\./g, '\\.')}[ \\t]*(\\r?)$`, 'm');
  const changelog = readFileSync(changelogFile, 'utf8');
  writeFileSync(changelogFile, changelog.replace(heading, (_, cr) => `## ${pkg} - ${today}${cr}`));

  console.log(`[release] flutter_giro ${pubspec} -> ${pkg} (pubspec.yaml e CHANGELOG.md).`);
  return true;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) syncFlutterVersion();

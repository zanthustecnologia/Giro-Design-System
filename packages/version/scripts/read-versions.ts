/**
 * Lê as versões de todos os pacotes em packages/* (package.json ou pubspec.yaml).
 * Compartilhado por generate.ts e activate-generation.ts.
 */
import { existsSync, readFileSync, readdirSync } from 'fs';
import { dirname, join, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const packagesRoot = resolve(__dirname, '../../');
const SELF_PKG = '@giro-ds/version';

export function readPackageVersions(): Record<string, string> {
  const versions: Record<string, string> = {};

  for (const entry of readdirSync(packagesRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dirPath = join(packagesRoot, entry.name);

    // Pacote npm
    const pkgJsonPath = join(dirPath, 'package.json');
    if (existsSync(pkgJsonPath)) {
      try {
        const pkg = JSON.parse(readFileSync(pkgJsonPath, 'utf-8')) as { name?: string; version?: string };
        // 0.0.0 é um pacote que ainda não teve versão: não aparece no Hub nem nas gerações.
        if (pkg.name && pkg.name !== SELF_PKG && pkg.version && pkg.version !== '0.0.0') {
          versions[pkg.name.replace(/^@giro-ds\//, '')] = pkg.version;
        }
      } catch {
        /* package.json inválido: ignora */
      }
      continue;
    }

    // Pacote Dart / Flutter (pubspec.yaml)
    const pubspecPath = join(dirPath, 'pubspec.yaml');
    if (existsSync(pubspecPath)) {
      const pubspec = readFileSync(pubspecPath, 'utf-8');
      const name = pubspec.match(/^name:\s*(.+)/m)?.[1].trim();
      const version = pubspec.match(/^version:\s*(.+)/m)?.[1].trim();
      if (name && version) versions[name] = version;
    }
  }

  return Object.fromEntries(Object.entries(versions).sort(([a], [b]) => a.localeCompare(b)));
}

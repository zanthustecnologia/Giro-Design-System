/**
 * generate.ts — Auto-descobre todos os pacotes em packages/* e grava src/generated/semver.ts
 *
 * Executar após `pnpm changeset:version` (já faz parte desse script) ou quando a versão
 * de um pacote fora do Changesets mudar (ex.: Flutter):
 *   pnpm --filter @giro-ds/version generate
 */
import { mkdirSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

import { readPackageVersions } from './read-versions';

const __dirname = dirname(fileURLToPath(import.meta.url));
const versions = readPackageVersions();

const outputDir = resolve(__dirname, '../src/generated');
const lines = [
  '// AUTO-GENERATED — do not edit manually',
  '// Run: pnpm --filter @giro-ds/version generate',
  'export const PACKAGE_VERSIONS: Record<string, string> = {',
  ...Object.entries(versions).map(([k, v]) => `  ${k}: '${v}',`),
  '};',
  '',
];

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, 'semver.ts'), lines.join('\n'), 'utf-8');

console.log('[@giro-ds/version] semver.ts gerado:');
Object.entries(versions).forEach(([k, v]) => console.log(`  ${k}: ${v}`));

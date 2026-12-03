/**
 * activate-generation.ts — Ativa uma geração no lançamento oficial.
 *
 * Rodar no commit de release, DEPOIS de `pnpm changeset:version` (para as versões já
 * estarem atualizadas):
 *   pnpm --filter @giro-ds/version generation:activate aicher
 *
 * - A geração vigente passa a `past`, com `endedAt` = hoje.
 * - A geração indicada passa a `current`, com `startedAt` = hoje e `inauguralVersions`
 *   = versões atuais de todos os pacotes (as que inauguram o novo ciclo).
 */
import { readFileSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

import { readPackageVersions } from './read-versions';

interface GenerationRecord {
  id: string;
  name: string;
  status: 'past' | 'current' | 'next';
  startedAt: string | null;
  endedAt: string | null;
  inauguralVersions: Record<string, string> | null;
  [key: string]: unknown;
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const file = resolve(__dirname, '../src/generations.json');
const id = process.argv[2];

if (!id) {
  console.error('Uso: pnpm --filter @giro-ds/version generation:activate <id>   (ex.: aicher)');
  process.exit(1);
}

const generations = JSON.parse(readFileSync(file, 'utf-8')) as GenerationRecord[];
const target = generations.find((g) => g.id === id);

if (!target) {
  console.error(`Geração "${id}" não encontrada. Disponíveis: ${generations.map((g) => g.id).join(', ')}`);
  process.exit(1);
}
if (target.status === 'current') {
  console.error(`A geração "${target.name}" já é a vigente.`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);

for (const generation of generations) {
  if (generation.status === 'current') {
    generation.status = 'past';
    generation.endedAt = today;
  }
}

target.status = 'current';
target.startedAt = today;
target.endedAt = null;
target.inauguralVersions = readPackageVersions();

writeFileSync(file, `${JSON.stringify(generations, null, 2)}\n`, 'utf-8');

console.log(`[@giro-ds/version] Geração ${target.name} ativada em ${today}. Versões inaugurais:`);
Object.entries(target.inauguralVersions).forEach(([k, v]) => console.log(`  ${k}: ${v}`));

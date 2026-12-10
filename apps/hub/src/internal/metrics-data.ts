/**
 * Lê os retratos semanais das métricas (AAAA-Www.json) da pasta GIRO_METRICS_DIR, no servidor de
 * desenvolvimento. Lido a cada visita: depois de uma coleta nova, basta recarregar a página.
 * Fica em src/internal porque só a página interna /metricas usa (integrations/metrics.mjs).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { Snapshot } from '../lib/metrics';

/** Padrão: giro-metricas, ao lado do monorepo. */
const DEFAULT_DIR = fileURLToPath(new URL('../../../../../giro-metricas/', import.meta.url));

export const metricsDir = () => resolve(process.env.GIRO_METRICS_DIR || DEFAULT_DIR);

export interface SnapshotRead {
  dir: string;
  exists: boolean;
  snapshots: Snapshot[];
  /** Arquivos que não puderam ser lidos, com o motivo. */
  problems: string[];
}

export function readSnapshots(): SnapshotRead {
  const dir = metricsDir();
  if (!existsSync(dir)) return { dir, exists: false, snapshots: [], problems: [] };

  const snapshots: Snapshot[] = [];
  const problems: string[] = [];
  for (const file of readdirSync(dir).filter((name) => /^\d{4}-W\d{2}\.json$/.test(name)).sort()) {
    try {
      const data = JSON.parse(readFileSync(join(dir, file), 'utf8')) as Snapshot;
      if (data.schema !== 2 || !Array.isArray(data.projects)) throw new Error('formato desconhecido');
      snapshots.push(data);
    } catch (error) {
      problems.push(`${file}: ${(error as Error).message}`);
    }
  }
  return { dir, exists: true, snapshots, problems };
}

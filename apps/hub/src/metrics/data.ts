/** Métricas do Giro: lê os retratos da pasta dos dados, a cada visita. Ver README.md. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { Snapshot } from './metrics';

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

/** As pastas dos componentes do pacote React deste monorepo. */
const REACT_DIR = fileURLToPath(new URL('../../../../packages/react/src/components/', import.meta.url));

interface CatalogName {
  name: string;
  storybook?: string;
}

/**
 * Pasta do pacote → nome no catálogo do Hub, quando são diferentes. A coleta registra a pasta
 * de onde vem cada import (`TableV2`), e o Storybook do componente tem o nome dela (Table).
 */
export function folderNames(items: CatalogName[]): Record<string, string> {
  const names: Record<string, string> = {};
  for (const item of items) {
    const folder = item.storybook?.replace(/\s+/g, '');
    if (folder && folder !== item.name) names[folder] = item.name;
  }
  return names;
}

/** Os retratos com os componentes pelo nome do catálogo. */
export function withCatalogNames(snapshots: Snapshot[], names: Record<string, string>): Snapshot[] {
  return snapshots.map((snapshot) => ({
    ...snapshot,
    projects: snapshot.projects.map((project) => {
      const components: Record<string, number> = {};
      for (const [name, files] of Object.entries(project.components)) {
        const key = names[name] ?? name;
        components[key] = Math.max(components[key] ?? 0, files);
      }
      return { ...project, components };
    }),
  }));
}

/**
 * Componentes que o pacote usa por dentro de outro (Calendar → DatePicker), pelos imports entre
 * as pastas. Um componente assim pode não ser importado por nenhum projeto e ainda estar em uso.
 */
export function usedInside(names: Record<string, string>): Record<string, string[]> {
  if (!existsSync(REACT_DIR)) return {};
  const folders = readdirSync(REACT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name);
  const inside: Record<string, Set<string>> = {};
  for (const folder of folders) {
    const files = (readdirSync(join(REACT_DIR, folder), { recursive: true }) as string[]).filter(
      (file) => /\.tsx?$/.test(file) && !/(\.test\.|\.stories\.|__tests__)/.test(file),
    );
    for (const file of files) {
      const path = join(REACT_DIR, folder, file);
      for (const [, spec] of readFileSync(path, 'utf8').matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)) {
        const target = relative(REACT_DIR, resolve(dirname(path), spec)).split(sep)[0];
        if (target && target !== folder && folders.includes(target)) {
          const used = names[target] ?? target;
          (inside[used] ??= new Set()).add(names[folder] ?? folder);
        }
      }
    }
  }
  return Object.fromEntries(Object.entries(inside).map(([name, by]) => [name, [...by].sort()]));
}

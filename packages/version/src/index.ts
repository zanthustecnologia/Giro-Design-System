import generationsData from './generations.json';
import { PACKAGE_VERSIONS } from './generated/semver.js';

/**
 * O Giro tem duas dimensões de versionamento, independentes:
 *
 * - Geracional: grandes ciclos de evolução conceitual, técnica e arquitetural, nomeados em
 *   homenagem a personalidades da história do design (Moholy-Nagy, Aicher…).
 * - Pacotes: cada pacote segue o SemVer pelo Changesets, com o seu próprio número.
 *
 * Os pacotes não precisam compartilhar a mesma versão numérica para pertencer a uma geração.
 */

export type GenerationStatus = 'past' | 'current' | 'next';

export interface Generation {
  /** Identificador estável, ex.: `aicher`. */
  id: string;
  /** Nome da geração, ex.: `Aicher`. */
  name: string;
  status: GenerationStatus;
  honoree: {
    name: string;
    years: string;
    school: string;
    about: string;
  };
  /** Conceito central, ex.: `Sistematização`. */
  concept: string;
  principles: string[];
  /** Síntese conceitual. */
  synthesis: string;
  summary: string;
  /** Principais conceitos da evolução técnica da geração. */
  highlights: string[];
  /** Data do lançamento oficial (AAAA-MM-DD); `null` enquanto não lançada. */
  startedAt: string | null;
  endedAt: string | null;
  /** Versões dos pacotes que inauguram a geração; `null` enquanto não lançada. */
  inauguralVersions: Record<string, string> | null;
}

/** Todas as gerações, da mais antiga para a mais nova. */
export const generations = generationsData as Generation[];

/** Geração vigente. */
export const currentGeneration: Generation = generations.find((g) => g.status === 'current')!;

/** Próxima geração, já anunciada e ainda não lançada (se houver). */
export const nextGeneration: Generation | undefined = generations.find((g) => g.status === 'next');

/**
 * Versão oficial do Giro Design System.
 *
 * @example
 * giroVersion.generation       // "Moholy-Nagy"
 * giroVersion.packages.react   // "12.8.1"
 */
export const giroVersion = {
  system: 'Giro',
  generation: currentGeneration.name,
  /** @deprecated Use `generation`. Mantido por compatibilidade. */
  conceptual: currentGeneration.name,
  packages: PACKAGE_VERSIONS,
} as const;

export type GiroVersion = typeof giroVersion;

/**
 * Nome oficial do Giro: só a geração, porque ela não depende do número de nenhum pacote.
 * Passe `package` para incluir a versão de um pacote específico.
 *
 * @example
 * formatGiroVersion()                       // "Giro · Moholy-Nagy"
 * formatGiroVersion({ package: 'react' })   // "Giro · Moholy-Nagy · react 12.8.1"
 */
export function formatGiroVersion(options: { package?: string } = {}): string {
  const base = `${giroVersion.system} · ${giroVersion.generation}`;
  const version = options.package ? PACKAGE_VERSIONS[options.package] : undefined;
  return version ? `${base} · ${options.package} ${version}` : base;
}

/**
 * Catálogo de componentes (fonte única da página /componentes e do llms.txt).
 *
 * O nome é o oficial: igual no Figma e no React. No Flutter, o componente do Giro leva o
 * prefixo `Giro` (`GiroButton`). Um componente só do Flutter (`flutterOnly` no components.json) não
 * tem Storybook.
 *
 * O nome, o resumo e a story de cada componente ficam em `components.json`, ao lado deste arquivo. É
 * JSON porque o Widgetbook também lê o resumo (apps/widgetbook-flutter/scripts/generate-docs.mjs).
 *
 * A situação no Flutter vem de `packages/flutter/components.json`, ao lado do código (um teste do
 * pacote confere o arquivo). `giro` (componente próprio) e `theme` (Material com o tema do Giro)
 * contam como disponível; `material` (Material sem o visual do Giro) e `missing` não.
 */
import entries from './components.json';
import flutterData from '../../../../packages/flutter/components.json';

export type FlutterStatus = 'giro' | 'theme' | 'material' | 'missing';

export interface CatalogEntry {
  /** Nome oficial (Figma e React). */
  name: string;
  /** Uma frase sobre para que serve, para o card. */
  summary: string;
  /** Título da story no Storybook, sem `Components/`. Não há no componente só do Flutter. */
  storybook?: string;
  flutter: {
    status: FlutterStatus;
    /** Widget que o produto usa hoje. */
    widget?: string;
    /** Caminho do caso de uso no Widgetbook. */
    widgetbook?: string;
    /** Componente do Giro que só existe no Flutter. */
    flutterOnly?: boolean;
  };
}

const ENTRIES: Omit<CatalogEntry, 'flutter'>[] = entries;

const flutter = flutterData.components as Record<string, CatalogEntry['flutter']>;

// Os dois lados têm os mesmos componentes: um nome a mais ou a menos quebra o build.
const missing = ENTRIES.filter((entry) => !flutter[entry.name]).map((entry) => entry.name);
const extra = Object.keys(flutter).filter((name) => !ENTRIES.some((entry) => entry.name === name));
if (missing.length || extra.length) {
  throw new Error(
    `packages/flutter/components.json fora do catálogo. Faltam: ${missing.join(', ') || 'nenhum'}. Sobram: ${extra.join(', ') || 'nenhum'}.`,
  );
}

// Só o componente só do Flutter fica sem Storybook.
const storybookMismatch = ENTRIES.filter((entry) => !entry.storybook !== Boolean(flutter[entry.name].flutterOnly));
if (storybookMismatch.length) {
  throw new Error(
    `Storybook e flutterOnly não batem em: ${storybookMismatch.map((entry) => entry.name).join(', ')}. Só o componente só do Flutter fica sem storybook.`,
  );
}

export const CATALOG: CatalogEntry[] = ENTRIES.map((entry) => ({ ...entry, flutter: flutter[entry.name] }));

/** Widgets do Material que só existem no Flutter e o Giro ainda vai integrar. */
export const FLUTTER_ONLY: string[] = flutterData.flutterOnly;

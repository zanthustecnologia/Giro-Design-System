/**
 * Catálogo de componentes: junta os dados de data/components.ts com os links do
 * Storybook, do Widgetbook e da página de tokens de cada componente.
 */
import { components as tokenContracts } from '@/lib/componentTokens';
import { CATALOG, type CatalogEntry } from '@/data/components';

/** `/storybook/?path=/docs/components-date-picker--docs` */
const storybookHref = (title: string) =>
  `/storybook/?path=/docs/components-${title.toLowerCase().replace(/\s+/g, '-')}--docs`;

export interface CatalogItem extends CatalogEntry {
  /** No Flutter com o visual do Giro: componente próprio ou Material com o tema. */
  flutterAvailable: boolean;
  /** Componente do Giro que só existe no Flutter: não tem React nem Storybook. */
  flutterOnly: boolean;
  storybookHref?: string;
  widgetbookHref?: string;
  tokensHref?: string;
}

export const catalog: CatalogItem[] = CATALOG.map((entry) => {
  const tokenName = entry.name.charAt(0).toLowerCase() + entry.name.slice(1);
  return {
    ...entry,
    flutterAvailable: entry.flutter.status === 'giro' || entry.flutter.status === 'theme',
    flutterOnly: entry.flutter.flutterOnly === true,
    storybookHref: entry.storybook ? storybookHref(entry.storybook) : undefined,
    widgetbookHref: entry.flutter.widgetbook ? `/widgetbook/#/?path=${entry.flutter.widgetbook}` : undefined,
    tokensHref: tokenContracts.find((contract) => contract.name === tokenName)?.href,
  };
});

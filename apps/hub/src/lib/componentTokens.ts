/**
 * Contratos de tokens por componente (camada component), para as páginas de
 * Tokens de componente. Tudo derivado dos JSON do pacote.
 */
import { componentNames, group, type Token } from './tokens';

/** `datePicker` → `Date picker`. */
export const componentLabel = (name: string) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/^./, (char) => char.toUpperCase());

/** `datePicker` → `date-picker` (endereço). */
export const componentSlug = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

export interface TokenGroup {
  /** Nome da parte (`filled`, `helper`…); `null` para os tokens gerais. */
  part: string | null;
  tokens: Token[];
}

/**
 * Agrupa os tokens de um componente pela parte (o segundo nível do nome). Tokens soltos
 * na raiz e partes com um token só ficam no grupo "Geral", primeiro.
 */
function groupByPart(name: string, tokens: Token[]): TokenGroup[] {
  const parts = new Map<string, Token[]>();
  tokens.forEach((token) => {
    const segments = token.path.split('.');
    const part = segments.length > 2 ? segments[1] : '';
    parts.set(part, [...(parts.get(part) ?? []), token]);
  });
  const general: Token[] = [];
  const named: TokenGroup[] = [];
  parts.forEach((list, part) => {
    if (!part || list.length === 1) general.push(...list);
    else named.push({ part, tokens: list });
  });
  return general.length ? [{ part: null, tokens: general }, ...named] : named;
}

export const components = componentNames.map((name) => {
  const tokens = group('component', name);
  return {
    name,
    label: componentLabel(name),
    slug: componentSlug(name),
    href: `/fundamentos/componentes/${componentSlug(name)}`,
    count: tokens.length,
    groups: groupByPart(name, tokens),
  };
});

export type ComponentContract = (typeof components)[number];

import { GENERATED_CORE_TOKEN_NAMES, GENERATED_LEGACY_TOKEN_NAMES, GENERATED_TOKENS } from './tokens.generated.js';

import type { DesignToken } from '../types.js';

/**
 * TOKENS é a fonte de dados usada pelo MCP para list-giro-tokens e resolve-giro-token: os
 * tokens semânticos, os que o produto usa. Os nomes core e legados servem só para a revisão
 * de CSS apontar quando eles aparecem.
 *
 * Os tokens são gerados automaticamente a partir de @giro-ds/tokens via:
 *   pnpm --filter @giro-ds/mcp generate:tokens
 *
 * Se precisar sobrescrever ou adicionar um token manualmente antes da próxima geração,
 * adicione-o ao array MANUAL_OVERRIDES abaixo. Tokens com o mesmo nome que os gerados
 * substituem o valor gerado; tokens novos são adicionados ao final.
 */
const MANUAL_OVERRIDES: DesignToken[] = [
  // Exemplo:
  // { name: '--meu-novo-token', value: '#ff0000', category: 'color-brand' },
];

const overrideMap = new Map(MANUAL_OVERRIDES.map((t) => [t.name, t]));

export const TOKENS: DesignToken[] = [
  ...GENERATED_TOKENS.map((t) => overrideMap.get(t.name) ?? t),
  ...MANUAL_OVERRIDES.filter((t) => !GENERATED_TOKENS.some((g) => g.name === t.name)),
];

export const TOKEN_CATEGORIES = [...new Set(TOKENS.map((t) => t.category))];

/** Tokens core: base dos semânticos. No CSS do produto, só o contrato de marca, em :root. */
export const CORE_TOKEN_NAMES = new Set(GENERATED_CORE_TOKEN_NAMES);

/** Tokens legados (tokens.css): continuam publicados, mas não acompanham tema nem marca. */
export const LEGACY_TOKEN_NAMES = new Set(GENERATED_LEGACY_TOKEN_NAMES);

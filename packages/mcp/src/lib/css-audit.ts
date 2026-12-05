import { CORE_TOKEN_NAMES, LEGACY_TOKEN_NAMES, TOKENS } from '../data/react/tokens.js';

import type { GuidelineId } from '../data/guidelines.js';
import type { DesignToken } from '../types.js';

/** One CSS issue and the guideline it breaks (data/guidelines.ts). */
export interface CssFinding {
  guideline: Extract<GuidelineId, 'token-color' | 'token-length' | 'token-semantic'>;
  text: string;
}

/**
 * CSS audit shared by review-giro-css and review-giro-file.
 *
 * Product CSS uses semantic tokens, picked by role. The CSS property tells the role
 * (`color` → text, `padding` → inset or container…), so suggestions come from the token
 * categories of that role. When the property is unknown, every token with the same value
 * is listed and the AI picks by role. Legacy and core tokens are flagged too: they do not
 * follow the dark theme or the product brand.
 */

const MAX_CANDIDATES = 4;
const MIGRATION_HINT = 'see "Instruções para assistentes de IA" in @giro-ds/tokens/MIGRATION.md';
const MONO = (name: string) => `\`var(${name})\``;

/** Categories of the role, by CSS property. */
const COLOR_ROLES: Array<[RegExp, string[]]> = [
  [/^color$/, ['color-text']],
  [/^(fill|stroke)$/, ['color-icon']],
  [/^background(-color)?$/, ['color-background', 'color-surface', 'color-interactive']],
  [/^(border|outline)(-(top|right|bottom|left))?(-color)?$/, ['color-border', 'color-focus']],
];

const LENGTH_ROLES: Array<[RegExp, string[]]> = [
  [/^padding/, ['space-inset', 'space-container']],
  [/^(gap|row-gap|column-gap)$/, ['space-gap']],
  [/^margin/, ['space-stack']],
  [/radius$/, ['radius']],
  [/^(border|outline)(-(top|right|bottom|left))?(-width)?$/, ['border-width']],
  [/^(width|height|min-width|min-height|max-width|max-height|inline-size|block-size)$/, ['size']],
  [/^(font-size|line-height)$/, ['typography']],
];

const isColor = (token: DesignToken) => token.category.startsWith('color-');
const isLength = (token: DesignToken) => token.value.endsWith('px');

function rolesFor(property: string, table: Array<[RegExp, string[]]>): string[] | undefined {
  return table.find(([pattern]) => pattern.test(property))?.[1];
}

function list(tokens: DesignToken[]): string {
  const names = tokens.slice(0, MAX_CANDIDATES).map((token) => MONO(token.name));
  return names.join(', ') + (tokens.length > MAX_CANDIDATES ? ', …' : '');
}

function inRole(tokens: DesignToken[], roles: string[] | undefined): DesignToken[] {
  return roles ? tokens.filter((token) => roles.includes(token.category)) : tokens;
}

function auditColor(property: string, raw: string): string {
  const roles = rolesFor(property, COLOR_ROLES);
  const same = TOKENS.filter((token) => isColor(token) && token.value.toLowerCase() === raw.toLowerCase());
  const sameInRole = inRole(same, roles);

  if (roles && sameInRole.length === 1) return `⚠️ \`${property}: ${raw}\` → use ${MONO(sameInRole[0].name)}.`;
  if (sameInRole.length > 0) {
    return `⚠️ \`${property}: ${raw}\`. Same value as ${list(sameInRole)}: pick the one for the role.`;
  }
  const hint = roles ? roles.map((role) => `\`--${role}-*\``).join(', ') : '`--color-text-*`, `--color-surface-*`, `--color-border-*`…';
  return `⚠️ \`${property}: ${raw}\` is not a Giro color${same.length > 0 && roles ? ' for this role' : ''}. Use the semantic token for its role: ${hint}.`;
}

function auditLength(property: string, amount: string, unit: string): string | null {
  const raw = `${amount}${unit}`;
  const px = unit === 'rem' ? parseFloat(amount) * 16 : parseFloat(amount);
  if (px === 0) return null;

  const roles = rolesFor(property, LENGTH_ROLES);
  const candidates = inRole(TOKENS.filter(isLength), roles);
  const exact = candidates.filter((token) => parseFloat(token.value) === px);
  const near = candidates.filter((token) => Math.abs(parseFloat(token.value) - px) <= 4);

  if (roles && exact.length === 1) return `⚠️ \`${property}: ${raw}\` → use ${MONO(exact[0].name)}.`;
  if (exact.length > 0) return `⚠️ \`${property}: ${raw}\`. Same value as ${list(exact)}: pick the one for the role.`;
  if (near.length > 0) {
    const closest = near.slice(0, MAX_CANDIDATES).map((token) => `${MONO(token.name)} (${token.value})`);
    return `⚠️ \`${property}: ${raw}\` has no exact token. Closest: ${closest.join(', ')}.`;
  }
  const hint = roles ? roles.map((role) => `\`--${role}-*\``).join(', ') : '`--space-*`, `--radius-*` and `--size-*`';
  return `⚠️ \`${property}: ${raw}\` has no close token. Check ${hint}.`;
}

/** Every CSS issue, with the guideline it breaks. */
export function auditCssFindings(code: string): CssFinding[] {
  const issues: CssFinding[] = [];

  // 1. Legacy and core tokens
  for (const [, name] of code.matchAll(/var\(\s*(--[\w-]+)/g)) {
    if (LEGACY_TOKEN_NAMES.has(name)) {
      issues.push({
        guideline: 'token-semantic',
        text: `🔄 \`${name}\` is a legacy token: it does not follow the dark theme or the product brand. Replace it with the semantic token for its role (${MIGRATION_HINT}).`,
      });
    } else if (CORE_TOKEN_NAMES.has(name)) {
      issues.push({
        guideline: 'token-semantic',
        text: `🔄 \`${name}\` is a core token. Product CSS uses semantic tokens by role; core tokens are only overridden in \`:root\` for the product brand (${MIGRATION_HINT}).`,
      });
    }
  }

  // 2. Hardcoded colors and lengths, declaration by declaration (CSS, SCSS or inline style
  //    objects). The value stops at a comma outside parentheses, so { a: 1, b: 2 } splits.
  for (const [, rawProperty, value] of code.matchAll(/([\w-]+)['"]?\s*:\s*((?:[^;{}\n,(]|\([^)]*\))+)/g)) {
    // Inline styles use camelCase: backgroundColor → background-color.
    const property = rawProperty.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    if (property.startsWith('--')) continue;

    const color = value.match(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\([^)]*\)/);
    if (color) issues.push({ guideline: 'token-color', text: auditColor(property, color[0]) });

    const length = value.match(/(?:^|[\s'"(,])(\d+(?:\.\d+)?)(px|rem)\b/);
    if (length) {
      const issue = auditLength(property, length[1], length[2]);
      if (issue) issues.push({ guideline: 'token-length', text: issue });
    }
  }

  return [...new Map(issues.map((issue) => [issue.text, issue])).values()];
}

/** Every CSS issue, as text (review-giro-css, review-giro-file). */
export function auditCss(code: string): string[] {
  return auditCssFindings(code).map((issue) => issue.text);
}

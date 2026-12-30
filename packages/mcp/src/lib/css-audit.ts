import { CORE_TOKEN_NAMES, LEGACY_TOKEN_NAMES, TOKENS } from '../data/react/tokens.js';

import type { GuidelineId } from '../data/guidelines.js';
import type { DesignToken } from '../types.js';

/** One CSS issue and the guideline it breaks (data/guidelines.ts). */
export interface CssFinding {
  guideline: Extract<GuidelineId, 'token-color' | 'token-length' | 'token-semantic' | 'api-exists'>;
  text: string;
}

/**
 * CSS audit shared by review-giro-css and review-giro-file.
 *
 * Product CSS uses semantic tokens, picked by role. The CSS property tells the role
 * (`color` → text, `padding` → inset or container…), so suggestions come from the token
 * categories of that role. When the property is unknown, every token with the same value
 * is listed and the AI picks by role. Legacy and core tokens are flagged too: they do not
 * follow the dark theme or the product brand. So is a name that looks like a Giro token and
 * does not exist.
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

/** Every token name the Giro has, and the first word of each (`color`, `space`, `font`…). */
const TOKEN_NAMES = new Set([...TOKENS.map((token) => token.name), ...CORE_TOKEN_NAMES, ...LEGACY_TOKEN_NAMES]);
const TOKEN_FAMILIES = new Set([...TOKEN_NAMES].map((name) => name.split('-')[2]));

/** CSS properties whose number has no unit in React's inline styles; in the others, it is px. */
const UNITLESS = new Set(
  (
    'animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup ' +
    'boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow ' +
    'gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp ' +
    'lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity ' +
    'strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth WebkitLineClamp WebkitBoxFlex'
  ).split(' '),
);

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

/** `raw` is the value as written: a number in an inline style has no unit. */
function auditLength(property: string, amount: string, unit: string, raw = `${amount}${unit}`): string | null {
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

/**
 * A `var(--x)` that looks like a Giro token and does not exist. It looks like one when its first
 * word is of a token family (`--color-…`, `--space-…`) and the code itself does not declare it.
 * Any other name is a variable of the product.
 */
function auditUnknownToken(name: string, declared: Set<string>): string | null {
  if (TOKEN_NAMES.has(name) || declared.has(name) || !TOKEN_FAMILIES.has(name.split('-')[2])) return null;
  // The closest family with tokens: `--color-text-danger` → `--color-text-*`.
  const words = name.split('-');
  let close: DesignToken[] = [];
  while (!close.length && words.length > 4) {
    words.pop();
    close = TOKENS.filter((token) => token.name.startsWith(`${words.join('-')}-`));
  }
  const use = close.length ? `one that exists, like ${list(close)}` : 'the semantic token for its role';
  return `❌ \`${name}\` is not a Giro token. Use ${use}. If it is a variable of the product, give it another prefix.`;
}

/** The variables the code declares, in CSS or in a style object. */
const declaredVariables = (code: string) =>
  new Set([...code.matchAll(/(--[\w-]+)['"`]?(?:\s+as\s+\w+)?\s*\]?\s*:|setProperty\(\s*['"`](--[\w-]+)/g)].map((match) => match[1] ?? match[2]));

/** The content of every `style={{…}}`, without comments. */
function inlineStyles(code: string): string[] {
  return [...code.matchAll(/style=\{\{/g)].map((match) => {
    const start = (match.index ?? 0) + match[0].length;
    let depth = 1;
    let end = start;
    for (; end < code.length && depth > 0; end += 1) depth += code[end] === '{' ? 1 : code[end] === '}' ? -1 : 0;
    return code.slice(start, end - 1).replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');
  });
}

/** `backgroundColor` → `background-color`. */
const kebab = (property: string) => property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** Every CSS issue, with the guideline it breaks. */
export function auditCssFindings(code: string): CssFinding[] {
  const issues: CssFinding[] = [];

  // 1. Legacy, core and unknown tokens
  const declared = declaredVariables(code);
  for (const [, name, after] of code.matchAll(/var\(\s*(--[\w-]+)\s*(.?)/g)) {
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
    } else if (after === ')' || after === ',') {
      // Another character means a name built in the code: `var(--color-${tone})`.
      const issue = auditUnknownToken(name, declared);
      if (issue) issues.push({ guideline: 'api-exists', text: issue });
    }
  }

  // 2. Hardcoded colors and lengths, declaration by declaration (CSS, SCSS or inline style
  //    objects). The value stops at a comma outside parentheses, so { a: 1, b: 2 } splits.
  for (const [, rawProperty, value] of code.matchAll(/([\w-]+)['"]?\s*:\s*((?:[^;{}\n,(]|\([^)]*\))+)/g)) {
    // Inline styles use camelCase: backgroundColor → background-color.
    const property = kebab(rawProperty);
    if (property.startsWith('--')) continue;

    const color = value.match(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\([^)]*\)/);
    if (color) issues.push({ guideline: 'token-color', text: auditColor(property, color[0]) });

    const length = value.match(/(?:^|[\s'"(,])(\d+(?:\.\d+)?)(px|rem)\b/);
    if (length) {
      const issue = auditLength(property, length[1], length[2]);
      if (issue) issues.push({ guideline: 'token-length', text: issue });
    }
  }

  // 3. Numbers in inline styles: `padding: 12` is 12px. Only inside `style={{…}}`, since
  //    `{ width: 12 }` elsewhere can be any data.
  for (const style of inlineStyles(code)) {
    for (const [, property, amount] of style.matchAll(/(?:^|,)\s*['"]?([A-Za-z]+)['"]?\s*:\s*(\d+(?:\.\d+)?)\s*(?=,|$)/g)) {
      const issue = UNITLESS.has(property) ? null : auditLength(kebab(property), amount, 'px', amount);
      if (issue) issues.push({ guideline: 'token-length', text: issue });
    }
  }

  return [...new Map(issues.map((issue) => [issue.text, issue])).values()];
}

/** Every CSS issue, as text (review-giro-css, review-giro-file). */
export function auditCss(code: string): string[] {
  return auditCssFindings(code).map((issue) => issue.text);
}

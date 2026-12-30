import { CORE_TOKEN_NAMES, LEGACY_TOKEN_NAMES, TOKENS } from '../data/react/tokens.js';

import { branches, splitCommas } from './jsx.js';

import type { GuidelineId } from '../data/guidelines.js';
import type { DesignToken } from '../types.js';

/** One CSS issue and the guideline it breaks (data/guidelines.ts). */
export interface CssFinding {
  guideline: Extract<GuidelineId, 'token-color' | 'token-length' | 'token-semantic' | 'api-exists'>;
  text: string;
  /** The same text in Portuguese (review-giro-file and the Hub). */
  textPt: string;
}

/** A notice in the two languages of the audit. */
type Notice = Pick<CssFinding, 'text' | 'textPt'>;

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
const MIGRATION_GUIDE = '"Instruções para assistentes de IA"';
const MIGRATION_HINT = `see ${MIGRATION_GUIDE} in @giro-ds/tokens/MIGRATION.md`;
const MIGRATION_HINT_PT = `veja ${MIGRATION_GUIDE} no MIGRATION.md do @giro-ds/tokens`;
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

function list(tokens: DesignToken[], show: (token: DesignToken) => string = (token) => MONO(token.name)): string {
  const names = tokens.slice(0, MAX_CANDIDATES).map(show);
  return names.join(', ') + (tokens.length > MAX_CANDIDATES ? ', …' : '');
}

function inRole(tokens: DesignToken[], roles: string[] | undefined): DesignToken[] {
  return roles ? tokens.filter((token) => roles.includes(token.category)) : tokens;
}

function auditColor(property: string, raw: string): Notice {
  const roles = rolesFor(property, COLOR_ROLES);
  const same = TOKENS.filter((token) => isColor(token) && token.value.toLowerCase() === raw.toLowerCase());
  const sameInRole = inRole(same, roles);
  const where = `⚠️ \`${property}: ${raw}\``;

  if (roles && sameInRole.length === 1) {
    const token = MONO(sameInRole[0].name);
    return { text: `${where} → use ${token}.`, textPt: `${where} → use ${token}.` };
  }
  if (sameInRole.length > 0) {
    return {
      text: `${where}. Same value as ${list(sameInRole)}: pick the one for the role.`,
      textPt: `${where}. Mesmo valor de ${list(sameInRole)}: escolha pelo papel.`,
    };
  }
  const hint = roles ? roles.map((role) => `\`--${role}-*\``).join(', ') : '`--color-text-*`, `--color-surface-*`, `--color-border-*`…';
  const inOtherRole = same.length > 0 && roles;
  return {
    text: `${where} is not a Giro color${inOtherRole ? ' for this role' : ''}. Use the semantic token for its role: ${hint}.`,
    textPt: `${where} não é uma cor do Giro${inOtherRole ? ' para este papel' : ''}. Use o token semântico do papel: ${hint}.`,
  };
}

/**
 * `raw` is the value as written: a number in an inline style has no unit. A negative length uses
 * the token of the same size, negated in a `calc()`.
 */
function auditLength(property: string, amount: string, unit: string, raw = `${amount}${unit}`): Notice | null {
  const written = unit === 'rem' ? parseFloat(amount) * 16 : parseFloat(amount);
  const px = Math.abs(written);
  if (px === 0) return null;

  const show = (token: DesignToken) => (written < 0 ? `\`calc(var(${token.name}) * -1)\`` : MONO(token.name));
  const roles = rolesFor(property, LENGTH_ROLES);
  const candidates = inRole(TOKENS.filter(isLength), roles);
  const exact = candidates.filter((token) => parseFloat(token.value) === px);
  const near = candidates.filter((token) => Math.abs(parseFloat(token.value) - px) <= 4);
  const where = `⚠️ \`${property}: ${raw}\``;

  if (roles && exact.length === 1) return { text: `${where} → use ${show(exact[0])}.`, textPt: `${where} → use ${show(exact[0])}.` };
  if (exact.length > 0) {
    return {
      text: `${where}. Same value as ${list(exact, show)}: pick the one for the role.`,
      textPt: `${where}. Mesmo valor de ${list(exact, show)}: escolha pelo papel.`,
    };
  }
  if (near.length > 0) {
    const closest = near.slice(0, MAX_CANDIDATES).map((token) => `${show(token)} (${token.value})`).join(', ');
    return { text: `${where} has no exact token. Closest: ${closest}.`, textPt: `${where} não tem token exato. Mais próximos: ${closest}.` };
  }
  const hint = roles ? roles.map((role) => `\`--${role}-*\``).join(', ') : '`--space-*`, `--radius-*`, `--size-*`';
  return { text: `${where} has no close token. Check ${hint}.`, textPt: `${where} não tem token próximo. Confira ${hint}.` };
}

/**
 * A `var(--x)` that looks like a Giro token and does not exist. It looks like one when its first
 * word is of a token family (`--color-…`, `--space-…`) and the code itself does not declare it.
 * Any other name is a variable of the product.
 */
function auditUnknownToken(name: string, declared: Set<string>): Notice | null {
  if (TOKEN_NAMES.has(name) || declared.has(name) || !TOKEN_FAMILIES.has(name.split('-')[2])) return null;
  // The closest family with tokens: `--color-text-danger` → `--color-text-*`.
  const words = name.split('-');
  let close: DesignToken[] = [];
  while (!close.length && words.length > 4) {
    words.pop();
    close = TOKENS.filter((token) => token.name.startsWith(`${words.join('-')}-`));
  }
  const use = close.length ? `one that exists, like ${list(close)}` : 'the semantic token for its role';
  const usePt = close.length ? `um que existe, como ${list(close)}` : 'o token semântico do papel';
  return {
    text: `❌ \`${name}\` is not a Giro token. Use ${use}. If it is a variable of the product, give it another prefix.`,
    textPt: `❌ \`${name}\` não é um token do Giro. Use ${usePt}. Se for uma variável do produto, dê a ela outro prefixo.`,
  };
}

/** The variables the code declares, in CSS or in a style object. */
const declaredVariables = (code: string) =>
  new Set([...code.matchAll(/(--[\w-]+)['"`]?(?:\s+as\s+\w+)?\s*\]?\s*:|setProperty\(\s*['"`](--[\w-]+)/g)].map((match) => match[1] ?? match[2]));

/** Where the bracket opened before `start` closes. */
function closingIndex(code: string, start: number): number {
  let depth = 1;
  let quote = '';
  for (let index = start; index < code.length; index += 1) {
    const char = code[index];
    if (quote) quote = char === quote ? '' : quote;
    else if (char === '"' || char === "'" || char === '`') quote = char;
    else if (char === '{') depth += 1;
    else if (char === '}') depth -= 1;
    if (depth === 0) return index;
  }
  return code.length;
}

/** Every `style={…}` with an object in it (also in a ternary), and its declarations, without comments. */
function inlineStyles(code: string): { source: string; declarations: [property: string, value: string][] }[] {
  return [...code.matchAll(/\bstyle=\{/g)].map((match) => {
    const start = (match.index ?? 0) + match[0].length;
    const source = code.slice(start, closingIndex(code, start));
    const objects = branches(source.replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/[^\n]*/g, '')).filter((part) => part.startsWith('{'));
    const declarations = objects
      .flatMap((object) => splitCommas(object.slice(1, closingIndex(object, 1))))
      .flatMap((entry): [string, string][] => {
        const [, property, value] = entry.match(/^['"]?([A-Za-z][\w-]*)['"]?\s*:\s*([\s\S]+)$/) ?? [];
        return property ? [[property, value]] : [];
      });
    return { source, declarations };
  });
}

/** `backgroundColor` → `background-color`. */
const kebab = (property: string) => property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** Every CSS issue, with the guideline it breaks. */
export function auditCssFindings(code: string): CssFinding[] {
  const issues: CssFinding[] = [];
  const inline = inlineStyles(code);

  /** The fixed color and length of a value: of each side, when it is a ternary. */
  const auditValue = (rawProperty: string, value: string) => {
    // Inline styles use camelCase: backgroundColor → background-color.
    const property = kebab(rawProperty);
    for (const part of branches(value)) {
      const color = part.match(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\([^)]*\)/);
      if (color) issues.push({ guideline: 'token-color', ...auditColor(property, color[0]) });

      const length = part.match(/(?:^|[\s'"`(,])(-?\d+(?:\.\d+)?)(px|rem)\b/);
      const issue = length && auditLength(property, length[1], length[2]);
      if (issue) issues.push({ guideline: 'token-length', ...issue });
    }
  };

  // 1. Legacy, core and unknown tokens
  const declared = declaredVariables(code);
  for (const [, name, after] of code.matchAll(/var\(\s*(--[\w-]+)\s*(.?)/g)) {
    if (LEGACY_TOKEN_NAMES.has(name)) {
      issues.push({
        guideline: 'token-semantic',
        text: `🔄 \`${name}\` is a legacy token: it does not follow the dark theme or the product brand. Replace it with the semantic token for its role (${MIGRATION_HINT}).`,
        textPt: `🔄 \`${name}\` é um token legado: não acompanha o tema escuro nem a marca do produto. Troque pelo token semântico do papel (${MIGRATION_HINT_PT}).`,
      });
    } else if (CORE_TOKEN_NAMES.has(name)) {
      issues.push({
        guideline: 'token-semantic',
        text: `🔄 \`${name}\` is a core token. Product CSS uses semantic tokens by role; core tokens are only overridden in \`:root\` for the product brand (${MIGRATION_HINT}).`,
        textPt: `🔄 \`${name}\` é um token core. O CSS do produto usa tokens semânticos, pelo papel; os core só mudam em \`:root\`, para a marca do produto (${MIGRATION_HINT_PT}).`,
      });
    } else if (after === ')' || after === ',') {
      // Another character means a name built in the code: `var(--color-${tone})`.
      const issue = auditUnknownToken(name, declared);
      if (issue) issues.push({ guideline: 'api-exists', ...issue });
    }
  }

  // 2. Hardcoded colors and lengths, declaration by declaration (CSS, SCSS or style objects). The
  //    value stops at a comma outside parentheses, so { a: 1, b: 2 } splits.
  const rest = inline.reduce((text, style) => text.replace(style.source, ''), code);
  for (const [, property, value] of rest.matchAll(/([\w-]+)['"]?\s*:\s*((?:[^;{}\n,(]|\([^)]*\))+)/g)) {
    if (!property.startsWith('--')) auditValue(property, value);
  }

  // 3. Inline styles, where a number is also a length: `padding: 12` is 12px. Only inside
  //    `style={…}`, since `{ width: 12 }` elsewhere can be any data.
  for (const { declarations } of inline) {
    for (const [property, value] of declarations) {
      auditValue(property, value);
      if (UNITLESS.has(property)) continue;
      for (const amount of branches(value).filter((part) => /^-?\d+(?:\.\d+)?$/.test(part))) {
        const issue = auditLength(kebab(property), amount, 'px', amount);
        if (issue) issues.push({ guideline: 'token-length', ...issue });
      }
    }
  }

  return [...new Map(issues.map((issue) => [issue.text, issue])).values()];
}

/** Every CSS issue, as text (review-giro-css, review-giro-file). */
export function auditCss(code: string): string[] {
  return auditCssFindings(code).map((issue) => issue.text);
}

import { FLUTTER_COMPONENTS, FLUTTER_HIDDEN } from '../data/flutter/components.js';
import { TOKENS } from '../data/react/tokens.js';

import type { GuidelineId } from '../data/guidelines.js';
import type { DesignToken } from '../types.js';

/** One Dart issue and the guideline it breaks (data/guidelines.ts). */
export interface DartFinding {
  guideline: Extract<GuidelineId, 'token-color' | 'token-length' | 'icons-fluent' | 'flutter-theme' | 'flutter-giro-widget'>;
  text: string;
}

/**
 * Dart audit shared by review-giro-dart, review-giro-file (.dart) and the Hub console.
 *
 * The same rules as the CSS audit, for flutter_giro: colors from GiroColorScheme, lengths from
 * GiroTokens (the Dart name of each token comes from packages/tokens/build/dart/names.json),
 * Fluent icons, the Giro theme on the MaterialApp, only flutter_giro imported and no Material widget
 * that flutter_giro hides.
 */

const MAX_CANDIDATES = 4;
const MONO = (text: string) => `\`${text}\``;

/** Material widgets that a Giro component replaces: `replaces` of each entry in components.json. */
const GIRO_REPLACES: Array<[string, string]> = Object.values(FLUTTER_COMPONENTS).flatMap((entry) =>
  (entry.widget ? (entry.replaces ?? []) : []).map(
    (material) => [material, entry.replacedBy?.[material] ?? entry.widget] as [string, string],
  ),
);

/** A widget call, `Name(`, `Name.named(` or `Name<T>(`. */
const calls = (code: string, widget: string) =>
  new RegExp(String.raw`(?<![\w.])${widget}(?:\.\w+)?(?:<[^>]*>)?\(`).test(code);

/** Token categories by the Dart parameter or constructor that takes the length. */
const LENGTH_ROLES: Array<[RegExp, string[], string]> = [
  [/^EdgeInsets/, ['space-inset', 'space-container'], 'padding'],
  [/^SizedBox\.height$/, ['space-stack'], 'vertical space'],
  [/^SizedBox\.width$/, ['space-gap'], 'horizontal space'],
  [/^(spacing|runSpacing|mainAxisSpacing|crossAxisSpacing)$/, ['space-gap'], 'gap'],
  [/Radius/, ['radius'], 'radius'],
  [/^fontSize$/, ['typography'], 'font size'],
];

const dartTokens = TOKENS.filter((token): token is DesignToken & { dart: string } => Boolean(token.dart));
const isColor = (token: DesignToken) => token.category.startsWith('color-');
const isLength = (token: DesignToken) => token.value.endsWith('px');
const fontSize = (token: DesignToken) => token.category !== 'typography' || token.name.startsWith('--font-size-');

function list(tokens: Array<{ dart: string }>): string {
  const names = tokens.slice(0, MAX_CANDIDATES).map((token) => MONO(token.dart));
  return names.join(', ') + (tokens.length > MAX_CANDIDATES ? ', …' : '');
}

function auditColor(raw: string, hex: string | undefined): string {
  const same = hex ? dartTokens.filter((token) => isColor(token) && token.value.toLowerCase() === hex) : [];
  if (same.length === 1) return `⚠️ ${MONO(raw)} → use ${MONO(same[0].dart)}.`;
  if (same.length > 1) return `⚠️ ${MONO(raw)}. Same value as ${list(same)}: pick the one for the role.`;
  return `⚠️ ${MONO(raw)} is not a Giro color. Use the role in \`GiroColorScheme.of(context)\` (textPrimary, surfaceDefault, borderDefault…): it follows the dark theme and the brand.`;
}

function auditLength(where: string, amount: number, context: string): string | null {
  if (amount === 0) return null;
  const role = LENGTH_ROLES.find(([pattern]) => pattern.test(context));
  const candidates = dartTokens.filter((token) => isLength(token) && fontSize(token) && (!role || role[1].includes(token.category)));
  const exact = candidates.filter((token) => parseFloat(token.value) === amount);
  if (exact.length === 1) return `⚠️ ${MONO(where)} → use ${MONO(exact[0].dart)}.`;
  if (exact.length > 1) return `⚠️ ${MONO(where)}. Same value as ${list(exact)}: pick the one for the role.`;
  const near = candidates.filter((token) => Math.abs(parseFloat(token.value) - amount) <= 4);
  if (near.length > 0) {
    const closest = near.slice(0, MAX_CANDIDATES).map((token) => `${MONO(token.dart)} (${token.value})`);
    return `⚠️ ${MONO(where)} has no exact token. Closest: ${closest.join(', ')}.`;
  }
  return `⚠️ ${MONO(where)} has no close token${role ? ` for the ${role[2]}` : ''}. Check \`GiroTokens\`.`;
}

/** `Color(0xFFB4052F)` → `#b4052f` (opaque only; a translucent color has no token value to match). */
function hexOf(argb: string): string | undefined {
  const digits = argb.padStart(8, '0').toLowerCase();
  return digits.startsWith('ff') ? `#${digits.slice(2)}` : undefined;
}

const NUMBER = String.raw`(\d+(?:\.\d+)?)`;

/** Every Dart issue, with the guideline it breaks. */
export function auditDart(code: string): DartFinding[] {
  const issues: DartFinding[] = [];

  // 1. Colors
  for (const [raw, argb] of code.matchAll(/\bColor\(\s*0x([0-9a-fA-F]{6,8})\s*\)/g)) {
    issues.push({ guideline: 'token-color', text: auditColor(raw, hexOf(argb)) });
  }
  for (const [raw] of code.matchAll(/\bColor\.from(?:ARGB|RGBO)\([^)]*\)/g)) {
    issues.push({ guideline: 'token-color', text: auditColor(raw, undefined) });
  }
  for (const [raw, name] of code.matchAll(/\bColors\.(\w+)/g)) {
    if (name !== 'transparent') issues.push({ guideline: 'token-color', text: auditColor(raw, undefined) });
  }

  // 2. Lengths: padding, spaces, radius and font size written as numbers
  // Each match gives [amount, context for the role, the snippet to quote].
  const lengths: Array<[RegExp, (m: RegExpMatchArray) => Array<[string, string, string]>]> = [
    // EdgeInsets.all(16), .symmetric(horizontal: 12), .only(left: 8), .fromLTRB(8, 4, 8, 4)
    [
      /\bEdgeInsets(?:Directional)?\.(\w+)\(([^)]*)\)/g,
      (m) =>
        [...m[2].matchAll(new RegExp(String.raw`(?:^|[\s,])(?:(\w+)\s*:\s*)?${NUMBER}(?=\s*(?:,|$))`, 'g'))].map((n) => [
          n[2],
          'EdgeInsets',
          n[1] ? `EdgeInsets.${m[1]}(${n[1]}: ${n[2]})` : m[0],
        ]),
    ],
    [/\bSizedBox\(\s*(height|width)\s*:\s*(\d+(?:\.\d+)?)\s*[,)]/g, (m) => [[m[2], `SizedBox.${m[1]}`, `SizedBox(${m[1]}: ${m[2]})`]]],
    [/\b(BorderRadius\.circular|Radius\.circular)\(\s*(\d+(?:\.\d+)?)\s*\)/g, (m) => [[m[2], m[1], m[0]]]],
    [/\b(fontSize|spacing|runSpacing|mainAxisSpacing|crossAxisSpacing)\s*:\s*(\d+(?:\.\d+)?)\s*[,)]/g, (m) => [[m[2], m[1], `${m[1]}: ${m[2]}`]]],
  ];
  for (const [pattern, values] of lengths) {
    for (const match of code.matchAll(pattern)) {
      for (const [amount, context, where] of values(match)) {
        const issue = auditLength(where, parseFloat(amount), context);
        if (issue) issues.push({ guideline: 'token-length', text: issue });
      }
    }
  }

  // 3. Material icons
  for (const [raw] of code.matchAll(/(?<!Fluent)\bIcons\.\w+/g)) {
    issues.push({
      guideline: 'icons-fluent',
      text: `⚠️ ${MONO(raw)} is a Material icon. Use the Fluent one (\`FluentIcons.*\`, from \`fluentui_system_icons\`).`,
    });
  }

  // 4. Material imported directly, and Material widgets that flutter_giro hides
  if (/import\s+['"]package:flutter\/material\.dart['"]/.test(code)) {
    issues.push({
      guideline: 'flutter-giro-widget',
      text: "⚠️ `package:flutter/material.dart` imported directly. Import only `package:flutter_giro/flutter_giro.dart`: it re-exports Material without the widgets the Giro replaces or doesn't use.",
    });
  }
  for (const [material, giro] of GIRO_REPLACES) {
    if (calls(code, material)) {
      issues.push({
        guideline: 'flutter-giro-widget',
        text: `⚠️ ${MONO(material)} isn't in flutter_giro: the Giro has ${MONO(giro)}. Use it.`,
      });
    }
  }
  for (const material of FLUTTER_HIDDEN) {
    if (calls(code, material)) {
      issues.push({
        guideline: 'flutter-giro-widget',
        text: `⚠️ ${MONO(material)} isn't part of the Giro: flutter_giro doesn't export it.`,
      });
    }
  }

  // 5. MaterialApp without the Giro theme
  if (/\bMaterialApp(?:\.router)?\(/.test(code) && !/\bapplyGiroTheme\(/.test(code)) {
    issues.push({
      guideline: 'flutter-theme',
      text: '⚠️ `MaterialApp` without `applyGiroTheme`: use `theme: applyGiroTheme(ThemeData.light())` and `darkTheme: applyGiroTheme(ThemeData.dark())`.',
    });
  }

  return [...new Map(issues.map((issue) => [issue.text, issue])).values()];
}

/**
 * Whether a snippet is Dart (Flutter) code rather than JSX or CSS. A Giro widget call counts,
 * with type arguments too (`GiroAutocomplete<String>(`).
 */
export function looksLikeDart(code: string): boolean {
  return /import\s+'package:|\bWidget\s+build\s*\(|\b(?:StatelessWidget|StatefulWidget|MaterialApp|Scaffold|EdgeInsets|BuildContext|GiroTokens|GiroColorScheme)\b|\bconst\s+[A-Z]\w*\(|(?<![<\w])Giro[A-Z]\w*(?:<[\w\s,<>?]*>)?(?:\.\w+)?\(|\b(?:Fluent)?Icons\.\w+/.test(code);
}

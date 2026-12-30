import { flutterOf } from '../data/flutter/components.js';
import { HUB_SITE } from '../data/guidelines.js';
import { requirementsOf } from './requirements.js';

import type { ComponentMetadata, ComponentProp, DesignToken } from '../types.js';

// ── Props table ──────────────────────────────────────────────────────────────

/** A table cell: `|` would end the cell, even inside code (`'sm' | 'lg'`). */
const cell = (text: string) => text.replace(/\|/g, '\\|').replace(/\n/g, ' ');

export function formatPropsTable(props: ComponentProp[]): string {
  if (props.length === 0) return '_No props documented._';
  return props
    .map(
      (p) =>
        `| \`${p.name}\` | \`${cell(p.type)}\` | ${p.required ? '✅ required' : 'optional'} | ${
          p.defaultValue ? `\`${cell(p.defaultValue)}\`` : '—'
        } | ${cell(p.description)} |`,
    )
    .join('\n');
}

/** The props that need another one, after the table: TypeScript rejects the code without it. */
function formatRequirements(props: ComponentProp[]): string {
  const lines = requirementsOf(props).map(({ when, prop }) => `- \`${when}\` requires \`${prop}\`.`);
  return lines.length ? `\n\nProps that need another one:\n\n${lines.join('\n')}` : '';
}

const TABLE_HEAD = `| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|`;

// ── Component metadata block ─────────────────────────────────────────────────

const WIDGETBOOK = `${HUB_SITE}/widgetbook/#/?path=`;

/** Situação do componente no Flutter (de packages/flutter/components.json), numa linha. */
export function formatFlutter(name: string): string | undefined {
  const f = flutterOf(name);
  if (!f) return undefined;
  const widget = f.widget ? `\`${f.widget}\`` : '';
  const text = {
    giro: `${widget}, the Giro component (\`package:flutter_giro/flutter_giro.dart\`).`,
    theme: `the Material ${widget}, styled by the Giro theme (\`applyGiroTheme\`). No Giro widget needed.`,
    material: `not in Giro yet. The Material ${widget} works, without the Giro look.`,
    missing: 'not available yet.',
  }[f.status];
  const story = f.widgetbook ? ` [Widgetbook](${WIDGETBOOK}${f.widgetbook})` : '';
  return `**Flutter:** ${text}${story}`;
}

/** Os exemplos do componente: os do React (tsx) e, quando há, o do Flutter (dart, do README do pacote). */
export function formatExamples(c: ComponentMetadata): string {
  const react = c.examples.map((e) => `\`\`\`tsx\n${e}\n\`\`\``).join('\n\n');
  const dart = flutterOf(c.name)?.example;
  return dart ? `${react}\n\nFlutter:\n\n\`\`\`dart\n${dart}\n\`\`\`` : react;
}

export function formatComponentBlock(c: ComponentMetadata): string {
  const propsTable = formatPropsTable(c.props);
  const examples = formatExamples(c);
  const inherits = c.extends?.length
    ? `\n\nAlso accepts the native attributes of: ${c.extends.map((e) => `\`${e}\``).join(', ')}.`
    : '';
  const types = (c.types ?? [])
    .map((t) => `### ${t.name}\n\n${t.description ? `${t.description}\n\n` : ''}${TABLE_HEAD}\n${formatPropsTable(t.props)}${formatRequirements(t.props)}`)
    .join('\n\n');

  const flutter = formatFlutter(c.name);

  return `# ${c.name}

**Category:** ${c.category}

${c.description}
${flutter ? `\n${flutter}\n` : ''}
## Props

${TABLE_HEAD}
${propsTable}${formatRequirements(c.props)}${inherits}
${types ? `\n## Types used by the props\n\n${types}\n` : ''}
## Examples

${examples}`;
}

// ── Token table ───────────────────────────────────────────────────────────────

/**
 * Returns a markdown table or grouped markdown sections for a list of tokens.
 * When `grouped` is true, groups tokens by category.
 */
/** Nome no Flutter, para a célula da tabela (— quando o token não existe no Dart). */
export const dartCell = (token: DesignToken) => (token.dart ? `\`${token.dart}\`` : '—');

export function formatTokensGrouped(tokens: DesignToken[]): string {
  const categorized = tokens.reduce<Record<string, DesignToken[]>>((acc, t) => {
    if (!acc[t.category]) acc[t.category] = [];
    acc[t.category].push(t);
    return acc;
  }, {});

  return Object.entries(categorized)
    .map(([cat, toks]) => {
      const rows = toks.map((t) => `| \`${t.name}\` | \`${t.value}\` | ${dartCell(t)} |`).join('\n');
      return `## ${cat}\n\n| Token (CSS) | Value | Flutter |\n|-------|-------|-------|\n${rows}`;
    })
    .join('\n\n---\n\n');
}

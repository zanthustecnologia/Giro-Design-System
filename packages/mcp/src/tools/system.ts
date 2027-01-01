import { z } from 'zod';
import type { ToolResult } from '../types.js';
import { COMPONENTS } from '../data/react/components.js';
import { TOKENS, TOKEN_CATEGORIES } from '../data/react/tokens.js';
import { MIGRATION_GUIDE, DEPRECATED_PROPS } from '../data/react/migration.js';
import { GUIDELINES, guidelineLine } from '../data/guidelines.js';
import { requirementsOf } from '../lib/requirements.js';

// ── Schemas ──────────────────────────────────────────────────────────────────

export const migrationGuideSchema = {};

export const changelogSchema = {
  component: z
    .string()
    .optional()
    .describe(
      'Filter by component name (e.g. "Dialog", "Avatar"). Omit to get all.',
    ),
};

export const systemPromptSchema = {
  format: z
    .enum(['full', 'compact'])
    .optional()
    .describe(
      '"full" includes all props; "compact" includes only required props. Default: "compact"',
    ),
};

// ── Handlers ─────────────────────────────────────────────────────────────────

export async function handleMigrationGuide(): Promise<ToolResult> {
  return { content: [{ type: 'text', text: MIGRATION_GUIDE }] };
}

export async function handleChangelog({
  component,
}: {
  component?: string;
}): Promise<ToolResult> {
  const entries = component
    ? DEPRECATED_PROPS.filter(
        (d) => d.component.toLowerCase() === component.toLowerCase(),
      )
    : DEPRECATED_PROPS;

  if (entries.length === 0) {
    return {
      content: [
        {
          type: 'text',
          text: component
            ? `No deprecations found for "${component}". Components with known deprecations: ${[
                ...new Set(DEPRECATED_PROPS.map((d) => d.component)),
              ].join(', ')}`
            : 'No deprecation data available.',
        },
      ],
    };
  }

  const rows = entries
    .map((d) => {
      const removed = d.removedIn ? ` — **removed in ${d.removedIn}**` : '';
      const replacement = d.replacement ? `\n  → Replace with: \`${d.replacement}\`` : '';
      return `### ${d.component}: \`${d.prop}\`\nDeprecated since **${d.since}**${removed}\n${d.note}${replacement}`;
    })
    .join('\n\n');

  return {
    content: [
      {
        type: 'text',
        text: `# Giro DS Deprecated APIs (${entries.length})\n\n${rows}\n\nFor full migration steps, use \`giro-migration-guide\`.`,
      },
    ],
  };
}

export async function handleSystemPrompt({
  format = 'compact',
}: {
  format?: 'full' | 'compact';
}): Promise<ToolResult> {
  const componentSummaries = COMPONENTS.map((c) => {
    const props =
      format === 'full'
        ? c.props
        : c.props.filter((p) => p.required || p.defaultValue);

    const propList = props
      .map((p) => {
        const dep = p.deprecated ? ` [DEPRECATED since ${p.deprecated}]` : '';
        const def = p.defaultValue ? ` = ${p.defaultValue}` : '';
        return `  ${p.name}${p.required ? '' : '?'}: ${p.type}${def}${dep}`;
      })
      .join('\n');

    const deprecated = c.props.filter((p) => p.deprecated);
    const deprecatedNote = deprecated.length
      ? `\n  // Deprecated: ${deprecated.map((p) => `${p.name} (${p.deprecated})`).join(', ')}`
      : '';

    const requirements = requirementsOf(c.props).map(({ when, prop }) => `${when} requires ${prop}`);
    const requirementsNote = requirements.length ? `\n  // ${requirements.join('; ')}` : '';

    return `### ${c.name}\n${c.description}\n\`\`\`tsx\n<${c.name}\n${propList}\n/>${deprecatedNote}${requirementsNote}\n\`\`\``;
  }).join('\n\n');

  const tokenSummary = TOKEN_CATEGORIES.map((cat) => {
    const catTokens = TOKENS.filter((t) => t.category === cat).slice(0, 6);
    const hasMore = TOKENS.filter((t) => t.category === cat).length > 6;
    return `**${cat}**: ${catTokens.map((t) => `\`${t.name}\``).join(', ')}${hasMore ? ', ...' : ''}`;
  }).join('\n');

  const prompt = `You are working with @giro-ds/react — a React design system.
IMPORTANT: Only use components and props documented below. Do not invent props or components.

## Available Components (${COMPONENTS.length})

${componentSummaries}

## Design Tokens

Use semantic tokens as CSS variables, never hardcoded hex/px values. They follow the dark theme and the product brand.
${tokenSummary}

Usage: \`color: var(--color-text-primary); background: var(--color-surface-default); padding: var(--space-inset-md);\`

Pick the token by role, not by value:
- background → \`--color-background-*\` (page), \`--color-surface-*\` (components and panels) or \`--color-interactive-*\` (clickable actions)
- text → \`--color-text-*\`; icon → \`--color-icon-*\`; border → \`--color-border-*\`; focus outline → \`--color-focus-ring-default\` with \`--border-width-focus\`
- padding → \`--space-inset-*\` (component) or \`--space-container-*\` (card, modal, section); gap → \`--space-gap-*\`; margin between stacked blocks → \`--space-stack-*\`
- border radius → \`--radius-*\`; border width → \`--border-width-*\`; font → \`--font-*\` of the same role

## Rules
- Load the styles once, in the app entry: \`import '@giro-ds/tokens/build/css/giro-tokens.css'\` and \`import '@giro-ds/react/dist/styles.css'\`
- Import components from \`@giro-ds/react\`: \`import { Button, TextField } from '@giro-ds/react'\`
- Icons are the Fluent ones, from the \`@fluentui/react-icons\` package (\`pnpm add @fluentui/react-icons\`): \`import { Add20Regular } from '@fluentui/react-icons'\`
- Never use props marked as DEPRECATED
- Never use core tokens (\`--color-neutral-900\`, \`--color-brand-primary-500\`, \`--spacing-16\`) or legacy tokens (\`--color-brand-primary-default\`, \`--color-neutral-low-default\`, \`--border-radius-8\`) in product CSS
- Never override semantic or component tokens. The only allowed override is the product brand contract, in \`:root\`
- Dark theme: \`document.documentElement.dataset.theme = 'dark'\`

## Guidelines checked in code

The Giro guidelines, in Portuguese like the product UI. \`review-giro-usage\`, \`review-giro-css\` and \`review-giro-file\` check them.

${GUIDELINES.map((entry) => `- ${guidelineLine(entry)}`).join('\n')}
`;

  return { content: [{ type: 'text', text: prompt }] };
}

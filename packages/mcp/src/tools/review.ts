import { z } from 'zod';
import { readFileSync, existsSync } from 'fs';
import { resolve, extname, basename } from 'path';
import type { ToolResult } from '../types.js';
import { COMPONENTS, COMPONENT_NAMES } from '../data/react/components.js';
import { auditCssFindings } from '../lib/css-audit.js';
import { auditDart, type DartFinding } from '../lib/dart-audit.js';
import { auditUsage, type UsageFinding } from '../lib/usage-audit.js';
import { auditGuidelines, type GuidelineFinding } from '../lib/guideline-audit.js';
import { guideline, HUB_SITE } from '../data/guidelines.js';
import { DEPRECATED_PROPS } from '../data/react/migration.js';
import { autoFixed, missingDependency, noGiro, reviewCounts, reviewed } from '../data/voice.js';
import type { PropDeprecation } from '../data/migration.js';

// ── Schemas ──────────────────────────────────────────────────────────────────

export const reviewUsageSchema = {
  code: z
    .string()
    .describe('JSX/TSX code snippet that uses @giro-ds/react components'),
};

export const reviewCssSchema = {
  code: z.string().describe('CSS, SCSS, or JSX inline style snippet to audit'),
};

// ── Handlers ─────────────────────────────────────────────────────────────────

/** A usage finding in English (review-giro-usage). */
function usageIssue(finding: UsageFinding): string {
  switch (finding.kind) {
    case 'unknown-import':
      return `❌ \`${finding.name}\` is not exported by @giro-ds/react.`;
    case 'unknown-prop':
      return `❌ \`<${finding.component}>\`: prop \`${finding.prop}\` is not in the component API. Known props: ${finding.known.join(', ')}`;
    case 'invalid-value':
      return `❌ \`<${finding.component}>\`: \`${finding.prop}\` does not accept \`${finding.value}\`. Accepted values: ${finding.accepted.map((value) => `\`${value}\``).join(', ')}`;
    case 'missing-prop':
      return `⚠️ \`<${finding.component}>\`: required prop \`${finding.prop}\` (${finding.type}) appears to be missing.`;
    case 'missing-dependency':
      return `❌ \`<${finding.component}>\`: ${finding.requiredBy.map((name) => `\`${name}\``).join(' and ')} ${finding.requiredBy.length > 1 ? 'require' : 'requires'} \`${finding.prop}\`, which is missing.`;
    case 'deprecated-prop': {
      const since = finding.since ? ` since ${finding.since}` : '';
      const use = finding.replacement ? ` Use \`${finding.replacement}\`.` : '';
      return `🔄 \`<${finding.component}>\`: prop \`${finding.prop}\` is deprecated${since}.${use} ${finding.note}`;
    }
  }
}

/** A usage finding in Portuguese (review-giro-file). */
function usageIssuePt(finding: UsageFinding): string {
  switch (finding.kind) {
    case 'unknown-import':
      return `❌ \`${finding.name}\` não é exportado pelo @giro-ds/react`;
    case 'unknown-prop':
      return `❌ \`<${finding.component}>\`: prop \`${finding.prop}\` não existe na API`;
    case 'invalid-value':
      return `❌ \`<${finding.component}>\`: \`${finding.prop}\` não aceita \`${finding.value}\`. Valores aceitos: ${finding.accepted.map((value) => `\`${value}\``).join(', ')}`;
    case 'missing-prop':
      return `⚠️ \`<${finding.component}>\`: prop obrigatória \`${finding.prop}\` (${finding.type}) parece ausente`;
    case 'missing-dependency':
      return `❌ \`<${finding.component}>\`: ${missingDependency(finding)}`;
    case 'deprecated-prop': {
      const since = finding.since ? ` desde ${finding.since}` : '';
      const use = finding.replacement ? `; use \`${finding.replacement}\`` : '';
      return `🔄 \`<${finding.component}>\`: prop \`${finding.prop}\` obsoleta${since}${use}`;
    }
  }
}

/** A guideline finding: where, the rule and its page. The rules are in Portuguese, like the UI. */
function guidelineIssue(finding: GuidelineFinding): string {
  const entry = guideline(finding.guideline);
  const use = finding.suggestion ? ` → \`${finding.suggestion}\`` : '';
  return `📐 \`${finding.where}\`${use}: ${entry.title}. ${entry.rule} ${HUB_SITE}${entry.page.path}`;
}

export async function handleReviewUsage({
  code,
}: {
  code: string;
}): Promise<ToolResult> {
  const { components: used, findings } = auditUsage(code);
  const issues = findings.map(usageIssue);
  const guidelineFindings = auditGuidelines(code);
  const guidelineIssues = guidelineFindings.map(guidelineIssue);
  const suggestions: string[] = [];

  // An import that does not exist still counts, even with no component in the JSX.
  if (used.length === 0 && findings.length === 0) {
    return {
      content: [
        {
          type: 'text',
          text: `${noGiro}\n\nNo Giro DS components detected in the provided code.\n\nAvailable components: ${COMPONENT_NAMES.join(', ')}`,
        },
      ],
    };
  }

  if (used.includes('Button') && /style=\{/.test(code)) {
    suggestions.push(
      `💡 \`<Button>\`: avoid inline \`style\` prop — use \`variant\`, \`size\`, and token-based className instead.`,
    );
  }
  if (used.includes('TextField') && /onChange.*setState/.test(code)) {
    suggestions.push(
      `💡 \`<TextField>\`: consider using \`useForm\` or controlled patterns recommended by the design system.`,
    );
  }

  const detectedList = used.length ? used.map((name) => `- \`<${name}>\``).join('\n') : '- none';
  const issueSection =
    issues.length > 0
      ? `\n\n## Issues\n\n${issues.join('\n')}`
      : '\n\n## Issues\n\n✅ No issues found.';
  const suggestionSection =
    suggestions.length > 0 ? `\n\n## Suggestions\n\n${suggestions.join('\n')}` : '';
  const guidelineSection =
    guidelineIssues.length > 0 ? `\n\n## Guidelines\n\n${guidelineIssues.join('\n')}` : '';

  return {
    content: [
      {
        type: 'text',
        text: `# Giro DS Usage Review\n\n${reviewed(reviewCounts(findings, [], guidelineFindings.length))}\n\n**Detected components:**\n${detectedList}${issueSection}${guidelineSection}${suggestionSection}`,
      },
    ],
  };
}

// ── review-giro-dart ─────────────────────────────────────────────────────────

export const reviewDartSchema = {
  code: z.string().describe('Dart (Flutter) code snippet that uses flutter_giro'),
};

const isTokenFinding = (finding: DartFinding): finding is DartFinding & { guideline: 'token-color' | 'token-length' } =>
  finding.guideline === 'token-color' || finding.guideline === 'token-length';

/** A Dart finding, with the page of the rule when it is not a token one. */
function dartIssue(finding: DartFinding): string {
  if (isTokenFinding(finding)) return finding.text;
  return `${finding.text} ${HUB_SITE}${guideline(finding.guideline).page.path}`;
}

/** The Dart review as markdown (review-giro-dart, and review-giro-file on a .dart file). */
function dartReport(title: string, findings: DartFinding[]): string {
  const tokens = findings.filter(isTokenFinding);
  const voice = reviewed(reviewCounts([], tokens, findings.length - tokens.length));
  if (findings.length === 0) return `# ${title}\n\n${voice}\n\n✅ Nenhum problema encontrado.`;
  return `# ${title}\n\n${voice}\n\n${findings.map(dartIssue).join('\n')}\n\nNo Flutter, cores de \`GiroColorScheme.of(context)\` e medidas de \`GiroTokens\`: seguem o tema escuro e a marca do produto.`;
}

export async function handleReviewDart({ code }: { code: string }): Promise<ToolResult> {
  return { content: [{ type: 'text', text: dartReport('Giro DS — Review Dart', auditDart(code)) }] };
}

export async function handleReviewCss({ code }: { code: string }): Promise<ToolResult> {
  const findings = auditCssFindings(code);
  const issues = findings.map((finding) => finding.text);

  if (issues.length === 0) {
    return {
      content: [
        {
          type: 'text',
          text: `${reviewed(reviewCounts([], [], 0))}\n\n✅ No hardcoded values, unknown, legacy or core tokens found.`,
        },
      ],
    };
  }

  return {
    content: [
      {
        type: 'text',
        text: `# Giro DS CSS Audit\n\n${reviewed(reviewCounts([], findings, 0))}\n\n${issues.length} issue(s) found:\n\n${issues.join('\n')}\n\nUse semantic tokens, picked by role: \`var(--color-text-primary)\`, \`var(--space-inset-md)\`. They follow the dark theme and the product brand.`,
      },
    ],
  };
}

// ── review-giro-file ─────────────────────────────────────────────────────────

export const reviewFileSchema = {
  filePath: z
    .string()
    .describe(
      'Absolute or relative path to a .tsx, .jsx, .ts, .js, .css, .scss or .dart file to review (auto-fix only for React)',
    ),
};

/** Prop renames that are safe to apply automatically (simple identifier → identifier). */
function buildSafeRenames(deprecations: PropDeprecation[]): Array<{ from: string; to: string; component: string; since: string }> {
  return deprecations
    .filter((d) => /^\w+$/.test(d.prop) && d.replacement && /^\w+$/.test(d.replacement))
    .map((d) => ({ from: d.prop, to: d.replacement!, component: d.component, since: d.since }));
}

/** Apply auto-fixable changes to source code. Returns fixed code and a log of applied changes. */
function applyAutoFixes(
  code: string,
  deprecations: PropDeprecation[],
): { fixed: string; appliedFixes: string[] } {
  let fixed = code;
  const appliedFixes: string[] = [];

  // Build a lookup of valid props per component so we don't rename to a prop that doesn't exist
  const componentPropMap = new Map(
    COMPONENTS.map((c) => [c.name, new Set(c.props.map((p) => p.name))]),
  );

  for (const { from, to, component, since } of buildSafeRenames(deprecations)) {
    // Only apply the rename if the target prop actually exists in the current component API
    const knownProps = componentPropMap.get(component);
    if (!knownProps?.has(to)) continue;

    const regex = new RegExp(`(?<=[\\s<])${from}=`, 'g');
    const updated = fixed.replace(regex, `${to}=`);
    if (updated !== fixed) {
      appliedFixes.push(
        `\`${from}\` → \`${to}\` (${component}, deprecated since ${since})`,
      );
      fixed = updated;
    }
  }

  return { fixed, appliedFixes };
}

export async function handleReviewFile({
  filePath,
}: {
  filePath: string;
}): Promise<ToolResult> {
  // Resolve path relative to cwd
  const absPath = resolve(process.cwd(), filePath);

  if (!existsSync(absPath)) {
    return {
      content: [{ type: 'text', text: `Arquivo não encontrado: \`${absPath}\`` }],
    };
  }

  const allowed = ['.tsx', '.jsx', '.ts', '.js', '.css', '.scss', '.dart'];
  if (!allowed.includes(extname(absPath))) {
    return {
      content: [{ type: 'text', text: `Extensão não suportada. Arquivos aceitos: ${allowed.join(', ')}` }],
    };
  }

  const originalCode = readFileSync(absPath, 'utf-8');
  const fileName = basename(absPath);

  // Flutter: the Dart review, without auto-fix.
  if (extname(absPath) === '.dart') {
    return { content: [{ type: 'text', text: dartReport(`Giro DS — Review: ${fileName}`, auditDart(originalCode)) }] };
  }

  // 1. Auto-fix deprecated props
  const { fixed: fixedCode, appliedFixes } = applyAutoFixes(originalCode, DEPRECATED_PROPS);

  // 2. Detect component usage issues on the FIXED code so already-corrected props aren't re-reported
  const codeToAnalyze = fixedCode;
  const usageFindings = auditUsage(codeToAnalyze).findings;
  const usageIssues = usageFindings.map(usageIssuePt);
  const guidelineFindings = auditGuidelines(codeToAnalyze);
  const guidelineIssues = guidelineFindings.map(guidelineIssue);

  // 3. Detect CSS issues (on original — values haven't been auto-fixed)
  const cssFindings = auditCssFindings(originalCode);
  const cssIssues = cssFindings.map((finding) => finding.textPt);

  // ── Build response ──────────────────────────────────────────────────────────
  const remainingIssues = usageIssues.length + guidelineIssues.length + cssIssues.length;
  const hasChanges = appliedFixes.length > 0;

  const summaryParts = [];
  if (hasChanges) summaryParts.push(`${appliedFixes.length} corrigido(s) automaticamente`);
  if (remainingIssues > 0) summaryParts.push(`${remainingIssues} requer(em) atenção manual`);
  if (!hasChanges && remainingIssues === 0) summaryParts.push('nenhum problema encontrado');
  const summaryLine = summaryParts.join(' · ');
  // A voz da personalidade (data/voice.ts), a mesma do console do Hub.
  const voice = [
    remainingIssues > 0 || !hasChanges
      ? reviewed(reviewCounts(usageFindings, cssFindings, guidelineFindings.length))
      : '',
    hasChanges ? autoFixed(appliedFixes.length) : '',
  ]
    .filter(Boolean)
    .join(' ');

  const autoFixSection = hasChanges
    ? `\n\n## Corrigido automaticamente\n\n${appliedFixes.map((f) => `- ${f}`).join('\n')}`
    : '';

  const usageSection =
    usageIssues.length > 0
      ? `\n\n## Uso de componentes\n\n${usageIssues.join('\n')}`
      : '';

  const guidelineSection =
    guidelineIssues.length > 0
      ? `\n\n## Diretrizes\n\n${guidelineIssues.join('\n')}`
      : '';

  const cssSection =
    cssIssues.length > 0
      ? `\n\n## CSS e tokens\n\n${cssIssues.join('\n')}`
      : '';

  const noIssues =
    !hasChanges && remainingIssues === 0
      ? '\n\n✅ Nenhum problema encontrado.'
      : '';

  const codeSection = hasChanges
    ? `\n\n## Código corrigido\n\n\`\`\`tsx\n${fixedCode}\n\`\`\``
    : '';

  const text =
    `# Giro DS — Review: ${fileName}\n\n${voice}\n\n**${summaryLine}**` +
    autoFixSection +
    usageSection +
    guidelineSection +
    cssSection +
    noIssues +
    codeSection;

  return { content: [{ type: 'text', text }] };
}

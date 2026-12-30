/**
 * Confere o código que a IA gerou, quando a pessoa cola no painel Giro para IA. Usa as mesmas
 * conferências do Giro MCP (review-giro-usage, review-giro-css e, no Flutter, review-giro-dart),
 * que rodam no navegador: componentes, props e valores do @giro-ds/react, props obsoletas, valores
 * fixos no lugar de tokens, tokens que não existem e as diretrizes executáveis (packages/mcp/src/data/guidelines.ts), como o
 * texto dos botões, os ícones Fluent e o tema do Giro no Flutter.
 *
 * O painel carrega este módulo só quando a tarefa parece código (`looksLikeCode`, em
 * ai/ai-intent.ts): ele traz as props de todos os componentes e todos os tokens.
 */
import { FLUTTER_COMPONENTS } from '../../../../packages/mcp/src/data/flutter/components';
import { guideline } from '../../../../packages/mcp/src/data/guidelines';
import { missingDependency, reviewCounts, type ReviewCounts } from '../../../../packages/mcp/src/data/voice';
import { auditCssFindings } from '../../../../packages/mcp/src/lib/css-audit';
import { auditDart, looksLikeDart, type DartFinding } from '../../../../packages/mcp/src/lib/dart-audit';
import { auditGuidelines, type GuidelineFinding } from '../../../../packages/mcp/src/lib/guideline-audit';
import { auditUsage, type UsageFinding } from '../../../../packages/mcp/src/lib/usage-audit';

/** O que a conferência achou, por tipo: a personalidade resume com estes números (os mesmos do Giro MCP). */
export type { ReviewCounts };

export interface CodeReview {
  /** A plataforma do código: Dart é Flutter; o resto, React. */
  platform: 'react' | 'flutter';
  /** Componentes do Giro usados no código (no Flutter, o nome do widget). */
  components: string[];
  /** Cada ponto a corrigir, numa linha, para o texto copiado. */
  lines: string[];
  counts: ReviewCounts;
}

const line = (finding: UsageFinding) => {
  switch (finding.kind) {
    case 'unknown-import':
      return `\`${finding.name}\` não existe no @giro-ds/react.`;
    case 'unknown-prop':
      return `\`<${finding.component}>\`: a prop \`${finding.prop}\` não existe. Props do componente: ${finding.known.map((name) => name.replace(/'/g, '')).join(', ')}.`;
    case 'invalid-value':
      return `\`<${finding.component}>\`: \`${finding.prop}\` não aceita \`${finding.value}\`. Valores aceitos: ${finding.accepted.map((value) => `\`${value}\``).join(', ')}.`;
    case 'missing-prop':
      return `\`<${finding.component}>\`: falta a prop obrigatória \`${finding.prop}\` (${finding.type}).`;
    case 'missing-dependency':
      return `\`<${finding.component}>\`: ${missingDependency(finding)}`;
    case 'deprecated-prop':
      return `\`<${finding.component}>\`: a prop \`${finding.prop}\` está obsoleta${finding.since ? ` desde a ${finding.since}` : ''}${finding.replacement ? `; use \`${finding.replacement}\`` : ''}.`;
  }
};

/** Uma diretriz não seguida: o trecho, a troca (quando há) e a regra. */
const guidelineLine = (finding: GuidelineFinding) => {
  const rule = guideline(finding.guideline);
  const swap = finding.suggestion ? ` Troque por ${finding.suggestion}.` : '';
  return `${finding.where}: ${rule.title}. ${rule.rule}${swap}`;
};

/** Dart (Flutter): as regras do review-giro-dart do Giro MCP. */
function reviewDart(code: string): CodeReview {
  const findings = auditDart(code);
  const isToken = (finding: DartFinding): finding is DartFinding & { guideline: 'token-color' | 'token-length' } =>
    finding.guideline === 'token-color' || finding.guideline === 'token-length';
  const tokens = findings.filter(isToken);
  const giro = Object.values(FLUTTER_COMPONENTS).flatMap((entry) => (entry.status === 'giro' && entry.widget ? [entry.widget] : []));
  return {
    platform: 'flutter',
    components: giro.filter((widget) => new RegExp(`\\b${widget}\\b`).test(code)),
    // Sem o ícone na frente; nas diretrizes, a regra junto, como nas do React.
    lines: findings.map((finding) => {
      const text = finding.text.replace(/^\S+\s+/, '');
      if (isToken(finding)) return text;
      const rule = guideline(finding.guideline);
      return `${text} ${rule.title}: ${rule.rule}`;
    }),
    counts: reviewCounts([], tokens, findings.length - tokens.length),
  };
}

/** Os imports são conferidos com tudo o que o @giro-ds/react exporta (gerado pelo Giro MCP). */
export function reviewCode(code: string): CodeReview {
  if (looksLikeDart(code)) return reviewDart(code);
  const usage = auditUsage(code);
  const css = auditCssFindings(code);
  const guidelines = auditGuidelines(code);
  return {
    platform: 'react',
    components: usage.components,
    // As linhas de CSS vêm do MCP com um ícone na frente; no texto copiado, sem ele.
    lines: [...usage.findings.map(line), ...guidelines.map(guidelineLine), ...css.map((issue) => issue.textPt.replace(/^\S+\s+/, ''))],
    counts: reviewCounts(usage.findings, css, guidelines.length),
  };
}

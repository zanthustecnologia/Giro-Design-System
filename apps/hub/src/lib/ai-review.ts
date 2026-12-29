/**
 * Confere o código que a IA gerou, quando a pessoa cola no painel Giro para IA. Usa as mesmas
 * conferências do Giro MCP (review-giro-usage e review-giro-css), que rodam no navegador:
 * componentes e props do @giro-ds/react, props obsoletas, valores fixos no lugar de tokens e
 * as diretrizes executáveis (packages/mcp/src/data/guidelines.ts), como o texto dos botões.
 *
 * O painel carrega este módulo só quando a tarefa parece código (`looksLikeCode`, em
 * lib/ai-intent.ts): ele traz as props de todos os componentes e todos os tokens.
 */
import { guideline } from '../../../../packages/mcp/src/data/guidelines';
import { reviewCounts, type ReviewCounts } from '../../../../packages/mcp/src/data/voice';
import { auditCssFindings } from '../../../../packages/mcp/src/lib/css-audit';
import { auditGuidelines, type GuidelineFinding } from '../../../../packages/mcp/src/lib/guideline-audit';
import { auditUsage, type UsageFinding } from '../../../../packages/mcp/src/lib/usage-audit';

/** O que a conferência achou, por tipo: a personalidade resume com estes números (os mesmos do Giro MCP). */
export type { ReviewCounts };

export interface CodeReview {
  /** Componentes do Giro usados no código. */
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
    case 'missing-prop':
      return `\`<${finding.component}>\`: falta a prop obrigatória \`${finding.prop}\` (${finding.type}).`;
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

/** Os imports são conferidos com tudo o que o @giro-ds/react exporta (gerado pelo Giro MCP). */
export function reviewCode(code: string): CodeReview {
  const usage = auditUsage(code);
  const css = auditCssFindings(code);
  const guidelines = auditGuidelines(code);
  return {
    components: usage.components,
    // As linhas de CSS vêm do MCP com um ícone na frente; no texto copiado, sem ele.
    lines: [...usage.findings.map(line), ...guidelines.map(guidelineLine), ...css.map((issue) => issue.text.replace(/^\S+\s+/, ''))],
    counts: reviewCounts(usage.findings, css, guidelines.length),
  };
}

/**
 * Confere o código que a IA gerou, quando a pessoa cola no painel Giro para IA. Usa as mesmas
 * conferências do Giro MCP (review-giro-usage e review-giro-css), que rodam no navegador:
 * componentes e props do @giro-ds/react, props obsoletas e valores fixos no lugar de tokens.
 *
 * O painel carrega este módulo só quando a tarefa parece código (`looksLikeCode`, em
 * lib/ai-intent.ts): ele traz as props de todos os componentes e todos os tokens.
 */
import { auditCss } from '../../../../packages/mcp/src/lib/css-audit';
import { auditUsage, type UsageFinding } from '../../../../packages/mcp/src/lib/usage-audit';

/** O que a conferência achou, por tipo: a personalidade resume com estes números. */
export interface ReviewCounts {
  imports: number;
  props: number;
  required: number;
  deprecated: number;
  tokens: number;
}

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

/** `exported`: tudo o que o @giro-ds/react exporta (do /ai/index.json). */
export function reviewCode(code: string, exported: string[]): CodeReview {
  // Os apelidos `G_Button` valem como `Button`.
  const names = new Set(exported.flatMap((name) => [name, `G_${name}`]));
  const usage = auditUsage(code, names.size ? names : undefined);
  const css = auditCss(code);
  const count = (kind: UsageFinding['kind']) => usage.findings.filter((finding) => finding.kind === kind).length;
  return {
    components: usage.components,
    // As linhas de CSS vêm do MCP com um ícone na frente; no texto copiado, sem ele.
    lines: [...usage.findings.map(line), ...css.map((issue) => issue.replace(/^\S+\s+/, ''))],
    counts: {
      imports: count('unknown-import'),
      props: count('unknown-prop'),
      required: count('missing-prop'),
      deprecated: count('deprecated-prop'),
      tokens: css.length,
    },
  };
}

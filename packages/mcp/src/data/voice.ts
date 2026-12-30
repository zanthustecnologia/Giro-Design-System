/**
 * A voz da personalidade do Giro para IA na conferência do código. O Giro MCP abre a
 * resposta com estas frases, e o console do Hub (apps/hub/src/ai/persona/persona-voice.ts) usa as
 * mesmas: no editor e no Hub, ela diz a mesma coisa do mesmo código.
 *
 * Como ela fala: em primeira pessoa, em frases curtas, dizendo o que achou.
 */
import type { CssFinding } from '../lib/css-audit.js';
import type { UsageFinding } from '../lib/usage-audit.js';

/** "A, B e C". */
export const listNames = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}`;

/** "1 prop obsoleta", "2 props obsoletas"; zero não diz nada. */
const plural = (count: number, one: string, many: string) => (count === 0 ? '' : `${count} ${count === 1 ? one : many}`);

/** O que a conferência achou, por tipo. */
export interface ReviewCounts {
  imports: number;
  props: number;
  /** Valores que a prop não aceita. */
  values: number;
  required: number;
  deprecated: number;
  /** Valores fixos (hex, px) no lugar de um token. */
  tokens: number;
  /** Tokens legados ou core no lugar de um semântico. */
  legacy: number;
  /** Tokens que não existem no Giro. */
  unknownTokens: number;
  /** Diretrizes executáveis não seguidas: texto de botão, rótulo, nome acessível. */
  guidelines: number;
}

/** Conta os achados das conferências (usage-audit, css-audit e guideline-audit). */
export function reviewCounts(usage: UsageFinding[], css: Pick<CssFinding, 'guideline'>[], guidelines: number): ReviewCounts {
  const count = (kind: UsageFinding['kind']) => usage.filter((finding) => finding.kind === kind).length;
  const token = (id: CssFinding['guideline']) => css.filter((finding) => finding.guideline === id).length;
  return {
    imports: count('unknown-import'),
    props: count('unknown-prop'),
    values: count('invalid-value'),
    required: count('missing-prop') + count('missing-dependency'),
    deprecated: count('deprecated-prop'),
    tokens: token('token-color') + token('token-length'),
    legacy: token('token-semantic'),
    unknownTokens: token('api-exists'),
    guidelines,
  };
}

/**
 * O que ela achou, numa frase: "Conferi: 1 import inexistente e 2 props obsoletas." Sem achados,
 * ela não diz que o código está certo: só que não achou problemas no que consegue conferir.
 */
export function reviewed(counts: ReviewCounts) {
  const parts = [
    plural(counts.imports, 'import inexistente', 'imports inexistentes'),
    plural(counts.props, 'prop inválida', 'props inválidas'),
    plural(counts.values, 'valor de prop inválido', 'valores de prop inválidos'),
    plural(counts.required, 'prop obrigatória faltando', 'props obrigatórias faltando'),
    plural(counts.deprecated, 'prop obsoleta', 'props obsoletas'),
    plural(counts.tokens, 'valor sem token', 'valores sem token'),
    plural(counts.legacy, 'token legado ou core', 'tokens legados ou core'),
    plural(counts.unknownTokens, 'token inexistente', 'tokens inexistentes'),
    plural(counts.guidelines, 'diretriz não seguida', 'diretrizes não seguidas'),
  ].filter(Boolean);
  return parts.length ? `Conferi: ${listNames(parts)}.` : 'Não encontrei problemas no que consigo conferir.';
}

/** A prop que falta porque outras precisam dela: "`iconOnly` exige `icon`, que falta." */
export const missingDependency = ({ prop, requiredBy }: { prop: string; requiredBy: string[] }) =>
  `${listNames(requiredBy.map((name) => `\`${name}\``))} ${requiredBy.length > 1 ? 'exigem' : 'exige'} \`${prop}\`, que falta.`;

/** As props obsoletas que o review-giro-file já trocou no código corrigido. */
export const autoFixed = (count: number) =>
  `Já troquei ${plural(count, 'prop obsoleta', 'props obsoletas')} no código corrigido, abaixo.`;

export const noGiro = 'Não achei componentes do Giro neste código.';

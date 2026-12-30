/** As props no /ai/index.json: o que uma IA precisa para escrever a prop certa sem abrir a página. */
import type { ComponentProp } from '../../../../packages/mcp/src/types';

export interface AiIndexProp {
  name: string;
  /** A primeira linha da descrição: o console mostra só ela. */
  description: string;
  /** O tipo, como está no código. */
  type: string;
  required: boolean;
  /** Os valores aceitos, quando o tipo é uma lista fechada deles. */
  values?: (string | number)[];
  /** Prop obsoleta: o que usar no lugar. Só aparece nas obsoletas. */
  deprecated?: string;
}

/** `'sm' | 8` → `['sm', 8]`. Com qualquer outra coisa na união, a lista não é fechada: sem valores. */
const valuesOf = (type: string) => {
  const parts = type.replace(/^\((.*)\)$/, '$1').match(/'[^']*'|[^|]+/g)?.map((part) => part.trim()).filter(Boolean) ?? [];
  const closed = parts.length > 0 && parts.every((part) => /^(?:'[^']*'|-?\d+(?:\.\d+)?)$/.test(part));
  return closed ? parts.map((part) => (part.startsWith("'") ? part.slice(1, -1) : Number(part))) : undefined;
};

/**
 * Uma prop como ela vai no índice.
 * @param prop - A prop lida do código pelo Giro MCP.
 * @returns O nome, a descrição, o tipo, se é obrigatória e, quando houver, os valores e o aviso de obsoleta.
 */
export const indexProp = (prop: ComponentProp): AiIndexProp => {
  const values = valuesOf(prop.type);
  return {
    name: prop.name,
    description: prop.description.split(/\r?\n/)[0].trim(),
    type: prop.type,
    required: prop.required,
    ...(values && { values }),
    ...(prop.deprecated && { deprecated: prop.deprecated.replace(/\s*\n\s*/g, ' ').trim() }),
  };
};

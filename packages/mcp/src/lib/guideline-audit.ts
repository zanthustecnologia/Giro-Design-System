import { COMPONENTS } from '../data/react/components.js';

import { tagsInUse } from './jsx.js';

import type { UsageFinding } from './usage-audit.js';
import type { GuidelineId } from '../data/guidelines.js';

/**
 * Conferência das diretrizes executáveis que o código mostra (data/guidelines.ts): o texto dos
 * botões, a pontuação de rótulos e títulos, o rótulo dos campos e o nome dos botões só com
 * ícone. Roda no Giro MCP e no console do Hub (no navegador: nada de APIs do Node aqui).
 *
 * Só lê o que está escrito no código (texto e atributos com string literal). Um texto que vem
 * de variável ou de tradução não é conferido: melhor deixar passar que apontar errado.
 */
export interface GuidelineFinding {
  guideline: GuidelineId;
  /** O trecho, como aparece no código: `<Button>Ok</Button>`. */
  where: string;
  /** A troca, quando dá para dizer: `Excluir`. */
  suggestion?: string;
}

/** A diretriz de cada achado da conferência de API (lib/usage-audit.ts). */
export const USAGE_GUIDELINES: Record<UsageFinding['kind'], GuidelineId> = {
  'unknown-import': 'api-exists',
  'unknown-prop': 'api-exists',
  'invalid-value': 'api-exists',
  'missing-prop': 'api-required',
  'missing-dependency': 'api-required',
  'deprecated-prop': 'api-deprecated',
};

/** Palavras fora do vocabulário do Giro e a que se usa (Escrita, pares de palavras). */
const WORDS: Record<string, string> = {
  logar: 'Entrar',
  deslogar: 'Sair',
  deletar: 'Excluir',
  inserir: 'Cadastrar',
  alterar: 'Editar',
  modificar: 'Editar',
};

/** Respostas que não dizem a ação. */
const NOT_ACTIONS = new Set(['ok', 'sim', 'nao']);

/** Campos que precisam de rótulo. O Search fica de fora: o placeholder é o rótulo dele. */
const FIELDS = ['TextField', 'TextArea', 'Select', 'DatePicker'];

/** Atributos que dão nome acessível, além do rótulo visível. */
const NAMED_BY = ['ariaLabel', 'aria-label', 'aria-labelledby'];

/** Textos que são rótulo ou título: não terminam em ponto, exclamação ou dois-pontos. */
const LABEL_ATTRIBUTES = ['label', 'title', 'textPrimaryAction', 'textSecondaryAction'];

interface Element {
  name: string;
  /** Atributo → texto (string literal) ou `true` (sem valor ou com expressão). */
  attributes: Map<string, string | true>;
  /** O texto entre as tags, quando é só texto. */
  text?: string;
  spreads: boolean;
}

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/**
 * Cada elemento `name` do código, com os atributos e o texto. Lê caractere a caractere, então
 * `=>` e `>` dentro de `{…}` ou de aspas não fecham a tag.
 */
function elements(code: string, name: string): Element[] {
  const found: Element[] = [];
  for (const match of code.matchAll(new RegExp(`<${name}(?=[\\s/>])`, 'g'))) {
    let depth = 0;
    let quote = '';
    let flat = '';
    let expression = '';
    const expressions: string[] = [];
    let index = (match.index ?? 0) + match[0].length;
    for (; index < code.length; index += 1) {
      const char = code[index];
      if (quote) {
        if (depth === 0) flat += char;
        else expression += char;
        if (char === quote) quote = '';
        continue;
      }
      if (char === '"' || char === "'" || char === '`') {
        quote = char;
        if (depth === 0) flat += char;
        else expression += char;
      } else if (char === '{') {
        if (depth > 0) expression += char;
        depth += 1;
      } else if (char === '}') {
        depth -= 1;
        if (depth === 0) {
          flat += `{#${expressions.length}}`;
          expressions.push(expression.trim());
          expression = '';
        } else expression += char;
      } else if (char === '>' && depth === 0) break;
      else if (depth === 0) flat += char;
      else expression += char;
    }
    const selfClosing = flat.trimEnd().endsWith('/');
    const attributes = new Map<string, string | true>();
    for (const [, key, double, single, ref] of flat.matchAll(/([A-Za-z][\w-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|\{#(\d+)\}))?/g)) {
      // `iconOnly={false}` é como não ter.
      if (ref !== undefined && expressions[Number(ref)] === 'false') continue;
      const value = double ?? single ?? (ref !== undefined ? literal(expressions[Number(ref)]) : undefined);
      attributes.set(key, value ?? true);
    }
    const spreads = /(?:^|\s)\{#(\d+)\}/.test(flat) && expressions.some((text) => text.startsWith('...'));
    let text: string | undefined;
    if (!selfClosing) {
      const content = code.slice(index + 1, code.indexOf('<', index + 1)).replace(/\s+/g, ' ').trim();
      text = content && !/[{}]/.test(content) ? content : undefined;
    }
    found.push({ name, attributes, text, spreads });
  }
  return found;
}

/** `'Salvar'`, `"Salvar"` ou `` `Salvar` `` (sem `${}`) → `Salvar`. Outra expressão → undefined. */
function literal(expression = '') {
  const match = expression.match(/^(["'`])([^"'`]*)\1$/);
  return match && !(match[1] === '`' && match[2].includes('${')) ? match[2] : undefined;
}

/** O texto de um botão: confere o verbo e o vocabulário. */
function buttonText(label: string, where: string): GuidelineFinding[] {
  const first = normalize(label).match(/^[a-z]+/)?.[0];
  if (!first) return [];
  if (WORDS[first]) return [{ guideline: 'action-words', where, suggestion: WORDS[first] }];
  // Infinitivo: termina em -ar, -er, -ir ou -or (pôr).
  if (NOT_ACTIONS.has(first) || !/(ar|er|ir|or)$/.test(first)) return [{ guideline: 'button-verb', where }];
  return [];
}

/** Rótulo, título ou botão que termina em ponto, exclamação ou dois-pontos (reticências podem). */
const endsWithPunctuation = (text: string) => /[.!:]$/.test(text.trim()) && !/(\.\.\.|…)$/.test(text.trim());

const has = (element: Element, names: string[]) => names.some((name) => element.attributes.has(name));

export function auditGuidelines(code: string): GuidelineFinding[] {
  const findings: GuidelineFinding[] = [];

  for (const { component, tags } of tagsInUse(code, COMPONENTS)) {
    for (const element of tags.flatMap((name) => elements(code, name))) {
      // Textos de botão: o conteúdo do Button e as ações do Dialog.
      if (component.name === 'Button' && element.text) {
        findings.push(...buttonText(element.text, `<Button>${element.text}</Button>`));
        if (endsWithPunctuation(element.text)) findings.push({ guideline: 'label-punctuation', where: `<Button>${element.text}</Button>` });
      }
      for (const key of LABEL_ATTRIBUTES) {
        const value = element.attributes.get(key);
        if (typeof value !== 'string' || !value.trim()) continue;
        const where = `<${component.name} ${key}="${value}" />`;
        if (key.startsWith('text')) findings.push(...buttonText(value, where));
        if (endsWithPunctuation(value)) findings.push({ guideline: 'label-punctuation', where });
      }
      if (element.spreads) continue;
      // Campo sem rótulo.
      if (FIELDS.includes(component.name) && !has(element, ['label', ...NAMED_BY])) {
        const placeholder = element.attributes.get('placeholder');
        findings.push({
          guideline: 'field-label',
          where: `<${component.name}${typeof placeholder === 'string' ? ` placeholder="${placeholder}"` : ''} />`,
          suggestion: typeof placeholder === 'string' ? `label="${placeholder}"` : undefined,
        });
      }
      // Botão só com ícone, sem nome.
      if (component.name === 'Button' && element.attributes.has('iconOnly') && !has(element, [...NAMED_BY, 'title'])) {
        findings.push({ guideline: 'icon-button-name', where: '<Button iconOnly … />' });
      }
    }
  }

  const unique = new Map(findings.map((finding) => [JSON.stringify(finding), finding]));
  return [...unique.values()];
}

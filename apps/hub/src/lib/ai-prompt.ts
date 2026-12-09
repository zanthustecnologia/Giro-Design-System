/**
 * O texto que o painel "Giro para IA" copia. Fica separado de lib/ai.ts para o painel
 * (que roda no navegador) não carregar os componentes e os tokens: só os endereços e o
 * pedido. lib/ai.ts reexporta daqui.
 */
import { HUB_SITE } from '../../../../packages/mcp/src/data/guidelines';
import { FOUNDATION_PAGES, foundationHref } from '../data/foundations';

/**
 * Endereço público do Hub. Os links do markdown saem absolutos: a IA lê fora do site. Vem do
 * Giro MCP, que aponta as mesmas diretrizes.
 */
export const SITE = HUB_SITE;

export const AI_FILES = {
  instructions: '/ai/instrucoes.md',
  tokens: '/ai/tokens.md',
  everything: '/ai/giro-completo.md',
  index: '/ai/index.json',
};

/** Como a pessoa leva o Giro para a IA. */
export type AiMode = 'link' | 'text';

/** Uma página do Giro que se aplica à tarefa (componente ou diretriz), com o markdown dela. */
export interface AiFocus {
  title: string;
  /** Caminho do markdown no Hub (`/ai/componentes/text-field.md`). */
  markdown: string;
}

/**
 * Os fundamentos que valem para qualquer interface. No modo texto, a IA não abre links: estas
 * páginas vão sempre completas, além das da tarefa.
 */
export const AI_CORE_PAGES: AiFocus[] = ['cores', 'espacamento', 'acessibilidade'].map((slug) => {
  const page = FOUNDATION_PAGES.find((entry) => entry.slug === slug && entry.ready);
  if (!page) throw new Error(`[ai-prompt] Fundamento principal sem página: ${slug}`);
  return { title: page.label, markdown: `${foundationHref(slug)}.md` };
});

/** As páginas que vão completas no modo texto: as da tarefa e, depois, as principais que faltam. */
export const textPages = (focus: AiFocus[]) => [
  ...focus,
  ...AI_CORE_PAGES.filter((core) => !focus.some((page) => page.markdown === core.markdown)),
];

/** `['A', 'B', 'C']` → `A, B e C`. */
const listOf = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} e ${items.at(-1)}` : items.join(''));

/**
 * O pedido colado na IA. No modo link, a IA abre as instruções e começa pelas páginas do
 * foco; se não conseguir abrir um link, diz isso em vez de supor. No modo texto, vão junto
 * as instruções (`instructions`) e, inteiras, as páginas de `textPages(focus)` (`appendix`): as
 * do foco e os fundamentos principais, para a IA que
 * não abre links ter as props de cada componente da tarefa. `missing` é o que a tarefa pede e
 * o Giro não tem: a IA é avisada para não inventar e perguntar. `answers` são as respostas diretas
 * que o console já achou (o token, a prop, a situação no Flutter), para a IA usar as mesmas.
 * `platform` avisa quando o código é Flutter; `excerpt` é o trecho que a pessoa selecionou na
 * página, que vai como contexto.
 */
export function aiPrompt({
  task,
  mode,
  instructions = '',
  focus = [],
  appendix = [],
  missing = [],
  answers = [],
  platform,
  excerpt,
}: {
  task: string;
  mode: AiMode;
  instructions?: string;
  focus?: AiFocus[];
  appendix?: string[];
  missing?: string[];
  answers?: string[];
  platform?: 'react' | 'flutter';
  excerpt?: { text: string; page?: string };
}) {
  const goal = task.trim() ? `Tarefa: ${task.trim()}` : 'Aguarde a minha tarefa.';
  const start = focus.length
    ? ['', 'Para esta tarefa, comece por estas páginas:', ...focus.map((page) => `- ${page.title}: ${SITE}${page.markdown}`)]
    : [];
  const gaps = missing.length
    ? [`O Giro não tem: ${missing.join(', ')}. Não crie esses componentes; se a tarefa precisar deles, me diga e proponha uma saída com o que existe no Giro.`]
    : [];
  // As páginas dos componentes já vêm do Flutter; uma do React só sobra quando o componente não
  // existe no Flutter, e aí a IA é avisada.
  const reactPages = focus.some((page) => page.markdown.startsWith('/ai/componentes/'));
  const flutter =
    platform === 'flutter'
      ? [
          '',
          `Plataforma: Flutter, com o pacote flutter_giro e applyGiroTheme. Use o widget do Giro quando ele existir; senão, o do Material com o tema do Giro.${reactPages ? ' As páginas em /ai/componentes/ são do React: no Flutter, confira o widget.' : ''}`,
        ]
      : [];
  const selected = excerpt?.text.trim()
    ? ['', `Trecho que selecionei${excerpt.page ? ` em ${excerpt.page}` : ''}:`, ...excerpt.text.trim().split('\n').map((line) => `> ${line}`)]
    : [];
  const known = answers.length ? ['', 'O Giro já responde:', ...answers.map((line) => `- ${line}`)] : [];
  if (mode === 'link') {
    return [
      'Siga o Giro Design System em tudo o que gerar nesta conversa.',
      `Antes de responder, leia as instruções: ${SITE}${AI_FILES.instructions}`,
      'Use só os componentes, as props e os tokens que estão lá e nas páginas indicadas. Não invente nenhum.',
      ...gaps,
      `Se não conseguir abrir um link, me diga e peça o arquivo completo (${SITE}${AI_FILES.everything}). Não suponha o conteúdo.`,
      ...flutter,
      ...known,
      ...start,
      ...selected,
      '',
      goal,
    ].join('\n');
  }
  return [
    'Siga o Giro Design System em tudo o que gerar nesta conversa, conforme as instruções abaixo.',
    `As páginas de ${listOf(textPages(focus).map((page) => page.title))} vão completas no fim.`,
    ...gaps,
    ...flutter,
    ...known,
    ...selected,
    '',
    goal,
    '',
    '---',
    '',
    instructions.trim(),
    ...appendix.map((page) => `\n---\n\n${page.trim()}`),
  ].join('\n');
}

/**
 * A tarefa de corrigir o código colado: o que a conferência achou e o código. Vai como
 * `task` no `aiPrompt`, com os componentes usados no foco. Sem `findings`, a conferência não
 * rodou (ainda conferindo, ou falhou): o texto não diz que estava tudo certo.
 */
export function reviewTask(code: string, findings?: string[], platform?: 'react' | 'flutter') {
  const found = !findings
    ? ['Revise o código abaixo para seguir o Giro. A conferência automática não rodou; confira os componentes, as props, os tokens e as diretrizes.']
    : findings.length
      ? ['Corrija o código abaixo para seguir o Giro. Conferi e achei:', ...findings.map((finding) => `- ${finding}`)]
      : ['Revise o código abaixo para seguir o Giro. A conferência automática não achou problemas; confira o que ela não vê (diretrizes, textos, estados).'];
  // A linguagem do bloco: Dart no Flutter, TSX no React; sem a conferência, nenhuma.
  const fence = platform === 'flutter' ? 'dart' : platform === 'react' ? 'tsx' : '';
  return [...found, '', `\`\`\`${fence}`, code.trim(), '```'].join('\n');
}

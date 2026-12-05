/**
 * Lê a tarefa que a pessoa escreveu e encontra, no índice do Giro (/ai/index.json), os
 * componentes e as diretrizes que se aplicam. Só aponta o que existe no índice: nada é
 * inventado. Compara radicais das palavras ("formulário" encontra "Formulários") com o
 * nome e o resumo de cada item; o nome vale mais que o resumo.
 */
import { PIN_PAGE } from './ai-pin';

import type { AiFocus, AiMode } from './ai-prompt';

export interface AiIndexEntry {
  title: string;
  /** Nome e apelidos: valem mais. */
  names: string;
  /** Resumo ou descrição. */
  text: string;
  markdown: string;
  kind: 'component' | 'page';
  /** Grupo da página no índice. */
  group?: string;
  /** Diretrizes e padrões: os componentes que a página cita, do mais citado ao menos. */
  related?: string[];
}

/** Palavras que não dizem nada sobre a tarefa. */
const STOPWORDS = new Set(
  'a ao aos as com como da das de do dos e em entre na nas no nos o os ou para pela pelo por que se sem sobre um uma uns umas meu minha quero preciso fazer criar crie faca gere gerar tela pagina app sistema novo nova usando usar uso usa cada mais produto produtos cliente clientes escolher escolha quando onde qual quais mostrar vou tem ter isso esse essa este esta todo toda todos algo componente componentes giro'.split(
    ' ',
  ),
);

/**
 * Como as pessoas chamam cada componente (o nome oficial é em inglês) e cada diretriz, quando
 * o resumo não usa a palavra. Manual: um item novo pode ganhar uma linha aqui; sem ela, ele
 * ainda é encontrado pelo nome e pelo resumo.
 */
const ALSO_KNOWN_AS: Record<string, string> = {
  Avatar: 'foto perfil',
  Badge: 'contador',
  Button: 'botão botões',
  Card: 'cartão',
  Checkbox: 'caixa de seleção',
  Chips: 'etiqueta tag',
  DatePicker: 'data',
  Dialog: 'confirmação diálogo',
  Drawer: 'gaveta lateral',
  FileUpload: 'arquivo anexo upload',
  Filter: 'filtro filtros',
  ListItem: 'lista',
  Modal: 'janela',
  Quantity: 'quantidade',
  Search: 'busca pesquisa',
  Select: 'seleção dropdown combo',
  Switch: 'interruptor',
  TableV2: 'tabela tabelas grade',
  TextArea: 'observação comentário',
  TextField: 'campo campos input email senha',
  Toast: 'notificação aviso',
  Tooltip: 'dica',
  VerificationCode: 'código',
  'Ações destrutivas': 'excluir exclusão apagar remover descartar',
  Formulários: 'cadastro cadastrar',
  'Tabelas e filtros': 'listagem',
  'Fixe o Giro na sua IA': 'fixar fixo gem gems',
  'Giro e IA': 'assistente assistentes mcp',
};

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/** `TextField` → `text field`, para o nome do componente também casar. */
const splitName = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2');

/** Começos que juntam palavras diferentes: "confi" é configurar e confirmar. Neles, 6 letras. */
const AMBIGUOUS = new Set(['confi']);

/** Radical simples: as primeiras 5 letras (o suficiente para plural, gênero e verbo). */
const stems = (text: string) =>
  normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 3 && !STOPWORDS.has(word))
    .map((word) => word.slice(0, AMBIGUOUS.has(word.slice(0, 5)) ? 6 : 5));

/** Monta as entradas do índice para a leitura. */
export function intentEntries(index: {
  pages: { title: string; description: string; group: string; markdown: string; components?: string[] }[];
  components: { name: string; summary: string; markdown: string }[];
}): AiIndexEntry[] {
  return [
    ...index.components.map((component) => ({
      title: component.name,
      names: `${splitName(component.name)} ${ALSO_KNOWN_AS[component.name] ?? ''}`,
      text: component.summary,
      markdown: component.markdown,
      kind: 'component' as const,
    })),
    // Os contratos de tokens repetem os componentes; ficam de fora da leitura.
    ...index.pages
      .filter((page) => page.group !== 'Tokens de componente')
      .map((page) => ({
        title: page.title,
        names: `${page.title} ${ALSO_KNOWN_AS[page.title] ?? ''}`,
        text: page.description,
        markdown: page.markdown,
        kind: 'page' as const,
        group: page.group,
        related: page.components ?? [],
      })),
  ];
}

/** Os componentes e as diretrizes que mais se aplicam à tarefa. */
export function readIntent(task: string, entries: AiIndexEntry[], limits = { components: 4, pages: 2 }): AiFocus[] {
  const words = new Set(stems(task));
  if (!words.size) return [];
  const scored = entries
    .map((entry) => {
      const title = new Set(stems(entry.names));
      const text = new Set(stems(entry.text));
      let score = 0;
      for (const word of words) score += title.has(word) ? 3 : text.has(word) ? 1 : 0;
      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
  // Fica o que pontua pelo menos metade do melhor achado do mesmo tipo: uma palavra que só
  // aparece de passagem no resumo de outro componente não entra.
  const pick = (kind: AiIndexEntry['kind'], limit: number) => {
    const ofKind = scored.filter((item) => item.entry.kind === kind);
    const floor = (ofKind[0]?.score ?? 0) / 2;
    return ofKind.filter((item) => item.score >= floor).slice(0, limit);
  };
  const { components, pages } = withRelated(pick('component', limits.components), pick('page', limits.pages), entries, limits);
  return [...components, ...pages].map((entry) => ({ title: entry.title, markdown: entry.markdown }));
}

/** Componentes que uma diretriz traz para o foco: os dois que ela mais cita. */
const RELATED_PER_PAGE = 2;
/** Pontos de quem a tarefa chama pelo nome (ver `readIntent`). */
const NAMED = 3;

/**
 * Completa o foco pelo mapa de relações, que o build gera do texto das páginas
 * (integrations/ai-context.mjs): a diretriz encontrada traz os componentes que mais cita,
 * e o componente encontrado traz o padrão em que é o mais citado ("confirmação" acha Dialog,
 * que traz Ações destrutivas). Só puxa o que a tarefa chamou pelo nome, e o que foi puxado
 * não puxa mais nada: assim uma palavra de passagem não enche o foco.
 */
function withRelated(
  foundComponents: { entry: AiIndexEntry; score: number }[],
  foundPages: { entry: AiIndexEntry; score: number }[],
  entries: AiIndexEntry[],
  limits: { components: number; pages: number },
) {
  const components = foundComponents.map((item) => item.entry);
  const pages = foundPages.map((item) => item.entry);
  const named = (items: { entry: AiIndexEntry; score: number }[]) => items.filter((item) => item.score >= NAMED).map((item) => item.entry);
  const component = (name: string) => entries.find((entry) => entry.kind === 'component' && entry.title === name);
  for (const page of named(foundPages)) {
    for (const name of (page.related ?? []).slice(0, RELATED_PER_PAGE)) {
      const entry = component(name);
      if (entry && components.length < limits.components && !components.includes(entry)) components.push(entry);
    }
  }
  const patterns = entries.filter((entry) => entry.group === 'Padrões');
  for (const entry of named(foundComponents)) {
    if (pages.length >= limits.pages) break;
    const pattern = patterns.find((page) => page.related?.[0] === entry.title);
    if (pattern && !pages.includes(pattern)) pages.push(pattern);
  }
  return { components, pages };
}

/* ---------- O que o Giro não tem ---------- */

/**
 * O que as pessoas pedem e o Giro não tem. Manual, mas se confere sozinho: quando um
 * componente com um dos `names` entra no índice, o aviso some. `page` é a diretriz do Giro
 * que cobre o assunto, quando há uma (abas → Navegação, gráfico → Visualização de dados).
 */
export const GAPS: { label: string; words: string[]; names: string[]; page?: string }[] = [
  { label: 'abas', words: ['aba', 'abas', 'tab', 'tabs'], names: ['Tabs', 'Tab'], page: 'Navegação' },
  { label: 'acordeão', words: ['acordeao', 'accordion', 'sanfona'], names: ['Accordion'] },
  { label: 'carrossel', words: ['carrossel', 'carousel'], names: ['Carousel'] },
  { label: 'etapas', words: ['stepper', 'etapa', 'etapas', 'wizard'], names: ['Stepper', 'Steps'], page: 'Navegação' },
  { label: 'controle deslizante', words: ['slider', 'deslizante', 'range'], names: ['Slider'] },
  { label: 'barra de progresso', words: ['progresso', 'progress'], names: ['Progress', 'ProgressBar'] },
  { label: 'trilha de navegação', words: ['breadcrumb', 'breadcrumbs', 'migalhas'], names: ['Breadcrumb'], page: 'Navegação' },
  { label: 'árvore', words: ['arvore', 'tree', 'treeview'], names: ['Tree', 'TreeView'] },
  { label: 'linha do tempo', words: ['timeline'], names: ['Timeline'] },
  {
    label: 'componente de gráfico',
    words: ['grafico', 'graficos', 'chart', 'charts'],
    names: ['Chart'],
    page: 'Visualização de dados',
  },
];

const words = (text: string) => new Set(normalize(text).split(/[^a-z0-9]+/));

/** O que a tarefa pede e não existe no Giro (conferido nos componentes do índice). */
export function readGaps(task: string, entries: AiIndexEntry[]) {
  const said = words(task);
  const names = new Set(entries.filter((entry) => entry.kind === 'component').map((entry) => entry.title));
  return GAPS.filter((gap) => gap.words.some((word) => said.has(word)) && !gap.names.some((name) => names.has(name))).map(
    (gap) => ({ label: gap.label, page: entries.find((entry) => entry.kind === 'page' && entry.title === gap.page) }),
  );
}

/* ---------- A IA que a pessoa usa ---------- */

/** As IAs pelo nome e o modo que serve a cada uma: quem não abre links recebe o texto. */
export const ASSISTANTS: { name: string; words: string[]; mode: AiMode }[] = [
  { name: 'Copilot', words: ['copilot'], mode: 'text' },
  { name: 'Adapta', words: ['adapta'], mode: 'text' },
  { name: 'ChatGPT', words: ['chatgpt', 'gpt'], mode: 'link' },
  { name: 'Claude', words: ['claude'], mode: 'link' },
  { name: 'Gemini', words: ['gemini'], mode: 'link' },
];

/** A IA citada na tarefa ("vou usar no Copilot"), se houver. */
export function readAssistant(task: string) {
  const said = words(task);
  return ASSISTANTS.find((assistant) => assistant.words.some((word) => said.has(word)));
}

/* ---------- A página aberta ---------- */

/** Grupos de página que viram contexto da tarefa: quem está nelas está estudando o assunto. */
const CONTEXT_GROUPS = ['Estilos', 'Temas e tokens', 'Diretrizes', 'Padrões'];

/** A página aberta, se ela é uma diretriz, um padrão ou um estilo do índice. */
export const readContext = (markdown: string | undefined, entries: AiIndexEntry[]) =>
  entries.find((entry) => entry.kind === 'page' && entry.markdown === markdown && CONTEXT_GROUPS.includes(entry.group ?? ''));

/* ---------- Código colado ---------- */

/**
 * A tarefa é código (a pessoa colou o que a IA gerou)? Tags com maiúscula, import/export,
 * ou linhas que terminam em `;`, `{` ou `}`: uma frase em português não faz isso.
 */
export const looksLikeCode = (text: string) =>
  /<[A-Z]\w*[\s/>]|^\s*(import|export|const|function|return)\b|[;{}]\s*$/m.test(text);

/* ---------- A leitura inteira ---------- */

/**
 * Tudo o que ela tira de uma tarefa escrita: o foco (componentes e diretrizes, com a página
 * aberta e as diretrizes das lacunas) e o que o Giro não tem. O console e a avaliação
 * (scripts/ai-eval.ts) usam esta função, então a nota mede o que a pessoa vê.
 */
export function readTask(task: string, entries: AiIndexEntry[], context?: AiIndexEntry) {
  const gaps = readGaps(task, entries);
  const focus = readIntent(task, entries);
  // Cita a IA e não pede nada do Giro ("como uso o Giro no Copilot?"): o guia de fixar.
  const pin = !focus.length && !gaps.length && readAssistant(task) ? entries.find((entry) => entry.markdown === `${PIN_PAGE}.md`) : undefined;
  if (task.trim()) {
    for (const entry of [...gaps.map((gap) => gap.page), context, pin]) {
      if (entry && !focus.some((item) => item.markdown === entry.markdown)) focus.push({ title: entry.title, markdown: entry.markdown });
    }
  }
  return { focus, gaps };
}

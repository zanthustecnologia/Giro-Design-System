/**
 * Páginas de Fundamentos (fonte única do menu lateral, do menu do topo, da visão geral e
 * do "anterior / próximo"). A visão geral fica sozinha; as outras páginas, em grupos.
 * A ordem aqui é a ordem de leitura.
 */
export type FoundationGroupId = 'estilos' | 'temas-e-tokens' | 'diretrizes' | 'padroes';

export interface FoundationGroup {
  id: FoundationGroupId;
  label: string;
  description: string;
}

export interface FoundationPage {
  /** Parte final do endereço; vazio é a visão geral (`/fundamentos`). */
  slug: string;
  label: string;
  description: string;
  /** Grupo da página. A visão geral não tem grupo. */
  group?: FoundationGroupId;
  /** Página já publicada. As outras aparecem no menu como "em breve". */
  ready: boolean;
}

export const FOUNDATIONS_TITLE = 'Fundamentos';

export const FOUNDATION_GROUPS: FoundationGroup[] = [
  { id: 'estilos', label: 'Estilos', description: 'A linguagem visual, token por token.' },
  {
    id: 'temas-e-tokens',
    label: 'Temas e tokens',
    description: 'As camadas de tokens, os temas e a marca de cada produto.',
  },
  { id: 'diretrizes', label: 'Diretrizes', description: 'Como projetar, além do visual.' },
  { id: 'padroes', label: 'Padrões', description: 'Componentes combinados para tarefas que se repetem.' },
];

export const FOUNDATION_PAGES: FoundationPage[] = [
  {
    slug: '',
    label: 'Visão geral',
    description: 'O que são os design tokens, as três camadas e como os nomes são formados.',
    ready: true,
  },
  {
    slug: 'cores',
    label: 'Cores',
    description: 'Onde cada cor é usada e o valor dela nos temas claro e escuro.',
    group: 'estilos',
    ready: true,
  },
  {
    slug: 'tipografia',
    label: 'Tipografia',
    description: 'Cinco papéis de texto, cada um com três tamanhos.',
    group: 'estilos',
    ready: true,
  },
  {
    slug: 'espacamento',
    label: 'Espaçamento e tamanho',
    description: 'Escala de 4px, organizada pela intenção: inset, gap, stack e container.',
    group: 'estilos',
    ready: true,
  },
  {
    slug: 'forma',
    label: 'Forma e elevação',
    description: 'Raio, borda, sombra e opacidade.',
    group: 'estilos',
    ready: true,
  },
  {
    slug: 'vidro',
    label: 'Vidro',
    description: 'A superfície do que flutua sobre o conteúdo: o padrão e as variações.',
    group: 'estilos',
    ready: true,
  },
  {
    slug: 'movimento',
    label: 'Movimento',
    description: 'Duração e easing das transições.',
    group: 'estilos',
    ready: true,
  },
  {
    slug: 'icones',
    label: 'Ícones',
    description: 'Fluent System Icons: estilos, tamanhos e quando usar.',
    group: 'estilos',
    ready: true,
  },
  {
    slug: 'temas',
    label: 'Temas e marca',
    description: 'Tema claro e escuro, e como cada produto aplica a própria marca.',
    group: 'temas-e-tokens',
    ready: true,
  },
  {
    slug: 'primitivos',
    label: 'Primitivos',
    description: 'Paletas e escalas que servem de base aos tokens semânticos.',
    group: 'temas-e-tokens',
    ready: true,
  },
  {
    slug: 'componentes',
    label: 'Tokens de componente',
    description: 'O contrato de tokens de cada componente.',
    group: 'temas-e-tokens',
    ready: true,
  },
  {
    slug: 'acessibilidade',
    label: 'Acessibilidade',
    description: 'WCAG 2.2 AA: contraste, teclado, foco, área de toque e nomes acessíveis.',
    group: 'diretrizes',
    ready: true,
  },
  {
    slug: 'usabilidade',
    label: 'Usabilidade',
    description: 'Hierarquia, uma ação principal, prevenção de erros e eficiência no uso diário.',
    group: 'diretrizes',
    ready: true,
  },
  {
    slug: 'espacamento-na-pratica',
    label: 'Espaçamento na prática',
    description: 'Como aplicar os tokens de espaço: agrupar, alinhar e manter o ritmo, na vertical e na horizontal.',
    group: 'diretrizes',
    ready: true,
  },
  {
    slug: 'layout',
    label: 'Layout e responsividade',
    description: 'Larguras de referência, grade, margens e regiões da página, do celular ao monitor.',
    group: 'diretrizes',
    ready: true,
  },
  {
    slug: 'toque-e-densidade',
    label: 'Toque e densidade',
    description: 'Tamanho dos controles para toque e para mouse, a prop scale e o uso em terminais com toque.',
    group: 'diretrizes',
    ready: true,
  },
  {
    slug: 'escrita',
    label: 'Escrita',
    description: 'Tom de voz, gramática e estilo, e como escrever botões, campos e mensagens.',
    group: 'diretrizes',
    ready: true,
  },
  {
    slug: 'navegacao',
    label: 'Navegação',
    description: 'Menu, níveis, Drawer, Modal ou página, abas e etapas: onde estou e como volto.',
    group: 'padroes',
    ready: true,
  },
  {
    slug: 'formularios',
    label: 'Formulários',
    description: 'Layout, rótulos, validação e ações de um formulário, do primeiro campo ao envio.',
    group: 'padroes',
    ready: true,
  },
  {
    slug: 'mensagens',
    label: 'Mensagens e notificações',
    description: 'Quando usar Toast, Callout, Dialog, Badge ou o erro no campo.',
    group: 'padroes',
    ready: true,
  },
  {
    slug: 'estados',
    label: 'Vazio, carregando e erro',
    description: 'O que mostrar enquanto carrega, quando não há nada e quando algo falha.',
    group: 'padroes',
    ready: true,
  },
  {
    slug: 'tabelas-e-filtros',
    label: 'Tabelas e filtros',
    description: 'Colunas, busca, filtros, seleção e ações em lote para encontrar e agir sobre registros.',
    group: 'padroes',
    ready: true,
  },
  {
    slug: 'visualizacao-de-dados',
    label: 'Visualização de dados',
    description: 'Forma, cor e rótulos de gráficos e números em destaque nos painéis.',
    group: 'padroes',
    ready: true,
  },
  {
    slug: 'acoes-destrutivas',
    label: 'Ações destrutivas',
    description: 'Quando desfazer, quando confirmar e como escrever e posicionar a confirmação.',
    group: 'padroes',
    ready: true,
  },
];

export const foundationHref = (slug: string) => (slug ? `/fundamentos/${slug}` : '/fundamentos');

/** A visão geral (sem grupo). */
export const FOUNDATION_OVERVIEW = FOUNDATION_PAGES.find((page) => !page.group) as FoundationPage;

/** Os grupos com as páginas de cada um, na ordem de leitura. */
export const FOUNDATION_SECTIONS = FOUNDATION_GROUPS.map((group) => ({
  ...group,
  pages: FOUNDATION_PAGES.filter((page) => page.group === group.id),
}));

/** A seção para o SectionLayout (menu lateral, trilha e "anterior / próximo"). */
export const FOUNDATION_SECTION = {
  title: FOUNDATIONS_TITLE,
  pages: FOUNDATION_PAGES,
  groups: FOUNDATION_GROUPS,
  href: foundationHref,
};

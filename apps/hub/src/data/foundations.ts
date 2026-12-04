/**
 * Páginas de Fundamentos (fonte única do menu lateral, da visão geral e do
 * "anterior / próximo"). A ordem aqui é a ordem de leitura.
 */
export interface FoundationPage {
  /** Parte final do endereço; vazio é a visão geral (`/fundamentos`). */
  slug: string;
  label: string;
  description: string;
  /** Página já publicada. As outras aparecem no menu como "em breve". */
  ready: boolean;
}

export const FOUNDATIONS_TITLE = 'Fundamentos';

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
    ready: true,
  },
  {
    slug: 'tipografia',
    label: 'Tipografia',
    description: 'Cinco papéis de texto, cada um com três tamanhos.',
    ready: true,
  },
  {
    slug: 'espacamento',
    label: 'Espaçamento e tamanho',
    description: 'Escala de 4px, organizada pela intenção: inset, gap, stack e container.',
    ready: true,
  },
  {
    slug: 'forma',
    label: 'Forma e elevação',
    description: 'Raio, borda, sombra e opacidade.',
    ready: true,
  },
  {
    slug: 'movimento',
    label: 'Movimento',
    description: 'Duração e easing das transições.',
    ready: true,
  },
  {
    slug: 'icones',
    label: 'Ícones',
    description: 'Fluent System Icons: estilos, tamanhos e quando usar.',
    ready: true,
  },
  {
    slug: 'acessibilidade',
    label: 'Acessibilidade',
    description: 'WCAG 2.2 AA: contraste, teclado, foco, área de toque e nomes acessíveis.',
    ready: true,
  },
  {
    slug: 'temas',
    label: 'Temas e marca',
    description: 'Tema claro e escuro, e como cada produto aplica a própria marca.',
    ready: true,
  },
  {
    slug: 'primitivos',
    label: 'Primitivos',
    description: 'Paletas e escalas que servem de base aos tokens semânticos.',
    ready: true,
  },
  {
    slug: 'componentes',
    label: 'Tokens de componente',
    description: 'O contrato de tokens de cada componente.',
    ready: true,
  },
];

export const foundationHref = (slug: string) => (slug ? `/fundamentos/${slug}` : '/fundamentos');

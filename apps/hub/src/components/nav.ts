/** Menu do topo e do celular (fonte única). */
import { DOCS, FIGMA, GITHUB, HUB } from './links';
import { FOUNDATION_PAGES, foundationHref } from '../data/foundations';

export interface NavLink {
  label: string;
  href: string;
  /** Uma linha sobre a página, mostrada no menu. */
  description?: string;
  external?: boolean;
}

/** Um item do topo: um link direto (`href`) ou um grupo que abre num Popover (`items`). */
export interface NavGroup {
  label: string;
  href?: string;
  items?: NavLink[];
  /** Duas colunas no Popover (listas longas, como Fundamentos). */
  columns?: 2;
}

/**
 * Tudo o que existe no Hub, em grupos. Só o que é de rodapé fica fora daqui: npm e
 * GitHub (este também como ícone no topo).
 */
export const NAV_MENU: NavGroup[] = [
  {
    label: 'Comece aqui',
    items: [
      { label: 'Comece aqui', href: HUB.start, description: 'Instale e use o Giro no React e no Flutter.' },
      { label: 'Princípios', href: '/principios', description: 'O que guia as decisões do Giro.' },
      { label: 'Guia de migração', href: DOCS.migration, description: 'Dos tokens antigos para os novos.' },
      { label: 'Contribua', href: HUB.contribute, description: 'Sugira, reporte um problema ou envie código.' },
    ],
  },
  {
    label: 'Fundamentos',
    columns: 2,
    items: FOUNDATION_PAGES.filter((page) => page.ready).map((page) => ({
      label: page.label,
      href: foundationHref(page.slug),
      description: page.description,
    })),
  },
  {
    label: 'Componentes',
    items: [
      { label: 'Catálogo', href: HUB.components, description: 'Todos os componentes, no React e no Flutter.' },
      { label: 'Storybook', href: '/storybook/', description: 'Props e exemplos no React.' },
      { label: 'Widgetbook', href: '/widgetbook/', description: 'Os widgets no Flutter.' },
      { label: 'Biblioteca no Figma', href: FIGMA, description: 'Componentes e estilos para o design.', external: true },
    ],
  },
  {
    label: 'Recursos',
    items: [
      { label: 'Playground de temas', href: '/temas', description: 'Crie e teste o tema de um produto.' },
      { label: 'Giro e IA', href: HUB.ai, description: 'O Giro dentro do assistente de código.' },
      { label: 'Changelog', href: HUB.changelog, description: 'O que mudou em cada versão.' },
      { label: 'Gerações', href: HUB.generations, description: 'Os grandes ciclos do Giro.' },
    ],
  },
  { label: 'Blog', href: '/blog' },
];

/** GitHub no topo, como ícone. */
export const NAV_GITHUB: NavLink = { label: 'GitHub', href: GITHUB, external: true };

/** A página atual: a própria (`'page'`) ou uma página dentro da seção (`'true'`). */
export const currentOf = (href: string, pathname: string): 'page' | 'true' | undefined => {
  if (href.startsWith('http') || href.includes('?')) return undefined;
  const path = pathname.replace(/\/$/, '') || '/';
  const target = href.replace(/\/$/, '') || '/';
  if (path === target) return 'page';
  return target !== '/' && path.startsWith(`${target}/`) ? 'true' : undefined;
};

/** O grupo da página atual (inclusive páginas dentro dele, como um post do blog). */
export const isCurrentGroup = (group: NavGroup, pathname: string) =>
  [group.href, ...(group.items ?? []).map((item) => item.href)].some(
    (href) => href !== undefined && currentOf(href, pathname) !== undefined,
  );

/**
 * @deprecated Use NAV_MENU (menu do topo e do celular) e NAV_GITHUB. Era a lista antiga do
 * topo: Temas, Blog, GitHub e Figma.
 */
export const NAV_LINKS: NavLink[] = [
  { label: 'Temas', href: '/temas' },
  { label: 'Blog', href: '/blog' },
  { label: 'GitHub', href: GITHUB, external: true },
  { label: 'Figma', href: FIGMA, external: true },
];

export const FEEDBACK_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSecghffIsNo6ux2Op5lgTLzJ62ZQyyNpRRg5vYmiH4F5aAjvA/viewform?usp=dialog';

/** Chave do tema no localStorage (lida também pelo script inline do Layout). */
export const THEME_KEY = 'giro-hub-theme';

/** Chave do tamanho do texto no localStorage (lida também pelo script inline do Layout). */
export const TEXT_SIZE_KEY = 'giro-hub-text-size';

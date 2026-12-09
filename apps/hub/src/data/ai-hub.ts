/**
 * Giro e IA (/ia): as páginas do sub-hub de IA, em grupos. Fonte única do menu lateral, do
 * menu do topo, do "anterior / próximo" e das páginas que a IA lê (lib/ai.ts). Mesmo formato
 * de data/foundations.ts. A ordem aqui é a ordem de leitura.
 */
import type { SectionGroup, SectionPage } from '../layouts/section';

export type AiHubGroupId = 'levar' | 'trabalhar' | 'referencia';

/** Uma página do sub-hub; os caminhos para levar o Giro dizem para quem são. */
export type AiHubPage = SectionPage<AiHubGroupId> & { audience?: string };

export const AI_HUB_TITLE = 'Giro e IA';

export const AI_HUB_GROUPS: SectionGroup<AiHubGroupId>[] = [
  {
    id: 'levar',
    label: 'Leve o Giro para a IA',
    description: 'Três caminhos: do chat, sem instalar nada, ao editor de código.',
  },
  {
    id: 'trabalhar',
    label: 'Trabalhe com IA',
    description: 'Como pedir e como conferir o que a IA gera.',
  },
  {
    id: 'referencia',
    label: 'Referência',
    description: 'O que o Giro entrega às IAs e a personalidade que leva o Giro até elas.',
  },
];

export const AI_HUB_PAGES: AiHubPage[] = [
  {
    slug: '',
    label: 'Visão geral',
    description:
      'O Giro é feito para ser usado com IA: qualquer assistente, do chat ao editor, cria só com o que existe.',
    ready: true,
  },
  {
    slug: 'usar-com-ia',
    label: 'Usar com IA',
    description:
      'O botão Leve o Giro para a sua IA, no canto de todas as páginas: escreva a tarefa e cole na sua IA o texto com o que se aplica do Giro.',
    group: 'levar',
    audience: 'Qualquer chat',
    ready: true,
  },
  {
    slug: 'fixar',
    label: 'Fixe o Giro na sua IA',
    description:
      'O texto fixo e o arquivo, uma vez, nas instruções da IA que você usa: toda conversa nova já segue o Giro.',
    group: 'levar',
    audience: 'Sua IA de sempre',
    ready: true,
  },
  {
    slug: 'mcp',
    label: 'Giro MCP',
    description:
      'O servidor do Giro para assistentes de código: consulta componentes, props e tokens e revisa o que gera.',
    group: 'levar',
    audience: 'Editor de código',
    ready: true,
  },
  {
    slug: 'pedidos',
    label: 'Peça à IA',
    description: 'Como descrever a tarefa para a IA acertar de primeira, com exemplos para criar, revisar e migrar.',
    group: 'trabalhar',
    ready: true,
  },
  {
    slug: 'revisar',
    label: 'Revise o que a IA gera',
    description: 'A IA acelera; a revisão continua sendo de quem desenvolve. O que conferir e com quais ferramentas.',
    group: 'trabalhar',
    ready: true,
  },
  {
    slug: 'arquivos',
    label: 'Arquivos para IA',
    description:
      'O Giro em texto: as instruções, os tokens, cada componente e cada página em markdown, num endereço só.',
    group: 'referencia',
    ready: true,
  },
  {
    slug: 'personalidade',
    label: 'Personalidade',
    description: 'A marca, os estados, o movimento, a voz e o que a personalidade do Giro para IA sabe.',
    group: 'referencia',
    ready: true,
  },
];

export const aiHubHref = (slug: string) => (slug ? `/ia/${slug}` : '/ia');

export const AI_HUB_SECTION = {
  title: AI_HUB_TITLE,
  tab: 'IA',
  pages: AI_HUB_PAGES,
  groups: AI_HUB_GROUPS,
  href: aiHubHref,
};

export const AI_HUB_OVERVIEW = AI_HUB_PAGES.find((page) => !page.group) as AiHubPage;

export const AI_HUB_SECTIONS = AI_HUB_GROUPS.map((group) => ({
  ...group,
  pages: AI_HUB_PAGES.filter((page) => page.group === group.id),
}));

/**
 * Endereços antigos de /ia (as seções da página única), para quem tem o link salvo.
 * A visão geral leva cada âncora para a página nova.
 */
export const AI_HUB_OLD_ANCHORS: Record<string, string> = {
  'giro-mcp': aiHubHref('mcp'),
  instrucoes: aiHubHref('pedidos'),
  'giro-para-ia': aiHubHref('usar-com-ia'),
  revise: aiHubHref('revisar'),
};

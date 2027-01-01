/**
 * Giro para IA: a fonte única do que o Hub entrega a assistentes de IA.
 *
 * Junta as páginas do Hub, os componentes (props geradas do código pelo Giro MCP), os
 * tokens semânticos e as regras. Daqui saem /ai/instrucoes.md, /ai/tokens.md,
 * /ai/componentes/*.md, /ai/index.json e o /llms.txt. O markdown de cada página é gerado
 * do HTML no fim do build (integrations/ai-context.mjs), que também confere se nada
 * falta e se nenhum link leva a um arquivo que não existe.
 */
import { storybookDocs } from './ai-docs';
import { AI_FILES, SITE } from './ai-prompt';
import flutterPubspec from '../../../../packages/flutter/pubspec.yaml?raw';
import { COMPONENTS as GENERATED } from '../../../../packages/mcp/src/data/components.generated';
import reactPackage from '../../../../packages/react/package.json';
import tokensPackage from '../../../../packages/tokens/package.json';

import { AI_HUB_PAGES, AI_HUB_TITLE, aiHubHref } from '@/data/ai-hub';
import { CATALOG, type CatalogEntry } from '@/data/components';
import { FOUNDATION_GROUPS, FOUNDATION_PAGES, foundationHref } from '@/data/foundations';
import { components as tokenContracts } from '@/lib/componentTokens';
import { DOCS, HUB } from '@/lib/links';
import { cssVar, describe, resolvedValue, tokens } from '@/lib/tokens';

export { AI_FILES, SITE };

/** Versão do flutter_giro, do pubspec.yaml (o build para se não achar). */
const flutterVersion = /^version:\s*(\S+)/m.exec(flutterPubspec)?.[1];
if (!flutterVersion) throw new Error('Sem versão em packages/flutter/pubspec.yaml.');

export const VERSIONS = { react: reactPackage.version, tokens: tokensPackage.version, flutter: flutterVersion };

/** `TextField` → `text-field`. */
const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/* ---------- Páginas ---------- */

export interface AiPage {
  /** Caminho da página, sem barra final (`/fundamentos/cores`). */
  path: string;
  title: string;
  description: string;
  /** Grupo, para o mapa. */
  group: string;
}

/** Endereço do markdown de uma página: o mesmo caminho com `.md`. */
export const pageMarkdown = (path: string) => `${path}.md`;

const foundationGroupLabel = (id?: string) =>
  FOUNDATION_GROUPS.find((group) => group.id === id)?.label ?? 'Fundamentos';

export const AI_PAGES: AiPage[] = [
  { path: HUB.start, title: 'Comece aqui', description: 'Instalação em React ou Flutter e o primeiro componente.', group: 'Comece aqui' },
  { path: '/principios', title: 'Princípios', description: 'Os princípios que guiam as decisões do Giro.', group: 'Comece aqui' },
  ...FOUNDATION_PAGES.filter((page) => page.ready).map((page) => ({
    path: foundationHref(page.slug),
    title: page.label,
    description: page.description,
    group: page.group ? foundationGroupLabel(page.group) : 'Fundamentos',
  })),
  ...tokenContracts.map((contract) => ({
    path: contract.href,
    title: `Tokens de ${contract.label}`,
    description: `O contrato de tokens do componente ${contract.label}.`,
    group: 'Tokens de componente',
  })),
  { path: HUB.components, title: 'Catálogo de componentes', description: 'Nome oficial e situação de cada componente no React e no Flutter.', group: 'Componentes' },
  { path: HUB.changelog, title: 'Changelog', description: 'O que mudou em cada versão dos pacotes do Giro.', group: 'Versões' },
  { path: HUB.generations, title: 'Gerações', description: 'Os grandes ciclos de evolução do Giro.', group: 'Versões' },
  ...AI_HUB_PAGES.filter((page) => page.ready).map((page) => ({
    path: aiHubHref(page.slug),
    title: page.slug ? page.label : AI_HUB_TITLE,
    description: page.description,
    group: AI_HUB_TITLE,
  })),
  { path: HUB.contribute, title: 'Contribua', description: 'Como pedir um componente ou uma mudança no Giro.', group: 'Comece aqui' },
];

/** A página do índice neste endereço, com ou sem barra final. Sem página: ela não tem markdown. */
export const aiPageOf = (pathname: string) => AI_PAGES.find((page) => page.path === pathname.replace(/\/$/, ''));

/* ---------- Componentes ---------- */

export interface AiComponent {
  name: string;
  slug: string;
  summary: string;
  /** Nomes exportados pelo pacote além do componente (provider, hook…). */
  alsoExports: string[];
  props: (typeof GENERATED)[number]['props'];
  /** Atributos nativos que o componente também aceita, como escritos no código. */
  extends: string[];
  /** Tipos citados pelas props (itens, props aninhadas), com os campos. */
  types: NonNullable<(typeof GENERATED)[number]['types']>;
  /** Exemplos de uso, do `@example` no código (gerados pelo Giro MCP). */
  examples: string[];
  /** Uso, variações e o que fazer e não fazer, do MDX do Storybook, em markdown. */
  docs?: string;
  /** Página do contrato de tokens no Hub, quando o componente tem um. */
  tokensPath?: string;
  storybook?: string;
  /** Situação no Flutter (catálogo de componentes). */
  flutter?: CatalogEntry['flutter'];
}

/** Exports que acompanham um componente e precisam aparecer na página dele. */
const COMPANIONS: Record<string, string[]> = {
  Toast: ['ToastProvider', 'ToastContainer', 'useToast'],
  TableV2: ['createTableColumnHelper', 'TableColumnDefinition'],
};

/** Contrato de tokens por componente React (a TableV2 usa o contrato `table`). */
const TOKEN_ALIASES: Record<string, string> = { TableV2: 'table' };

export const AI_COMPONENTS: AiComponent[] = GENERATED.map((component) => {
  const catalog = CATALOG.find((entry) => entry.name === component.name || entry.storybook === component.name);
  const tokenSlug = TOKEN_ALIASES[component.name] ?? kebab(component.name);
  const contract = tokenContracts.find((c) => c.slug === tokenSlug);
  const storybookId = catalog?.storybook?.toLowerCase().replace(/\s+/g, '-');
  return {
    name: component.name,
    slug: kebab(component.name),
    summary: catalog?.summary ?? component.description,
    alsoExports: COMPANIONS[component.name] ?? [],
    props: component.props,
    extends: component.extends ?? [],
    types: component.types ?? [],
    examples: component.examples ?? [],
    docs: storybookDocs(component.name),
    tokensPath: contract?.href,
    storybook: storybookId ? `/storybook/?path=/docs/components-${storybookId}--docs` : undefined,
    flutter: catalog?.flutter,
  };
}).sort((a, b) => a.name.localeCompare(b.name));

export const componentMarkdown = (component: AiComponent) => `/ai/componentes/${component.slug}.md`;

/* ---------- Tokens ---------- */

export const AI_TOKENS = tokens.semantic.map((token) => ({
  name: cssVar(token.path),
  path: token.path,
  light: resolvedValue(token.path, 'light'),
  dark: resolvedValue(token.path, 'dark'),
  description: describe(token.path),
  category: token.path.split('.').slice(0, 2).join('.'),
}));

/* ---------- Regras ---------- */

/** O que a IA deve fazer para não supor nem inventar. */
export const BEHAVIOR = [
  'Siga o Giro em tudo o que gerar nesta conversa. Use só o que está neste texto e nas páginas indicadas.',
  `Antes de usar um componente, abra a página dele (${SITE}/ai/componentes/…). Use só as props listadas lá.`,
  `Se não conseguir abrir um link, diga isso à pessoa e peça que ela anexe o arquivo completo: ${SITE}/ai/giro-completo.md. Não suponha o conteúdo.`,
  'Se o Giro não tem o que a tarefa pede, diga que não tem e proponha uma solução com os componentes e tokens que existem. Nunca crie um componente, prop ou token com nome do Giro.',
  'Se duas regras parecerem conflitar, pergunte antes de seguir.',
];

/** Regras de código (as mesmas do /llms.txt e do Giro MCP). */
export const CODE_RULES = [
  'React: `pnpm add @giro-ds/react @giro-ds/tokens`. Importe uma vez, na entrada do app: `@giro-ds/tokens/build/css/giro-tokens.css` e `@giro-ds/react/dist/styles.css`.',
  "Componentes vêm de `@giro-ds/react`: `import { Button, TextField } from '@giro-ds/react'`.",
  "React: os ícones são os do Fluent, do pacote `@fluentui/react-icons` (`pnpm add @fluentui/react-icons`): `import { Add20Regular } from '@fluentui/react-icons'`.",
  'Nunca use props marcadas como descontinuadas.',
  'No CSS do produto, use só tokens semânticos, escolhidos pelo papel: `var(--color-text-primary)`, `var(--space-container-md)`, `var(--radius-lg)`.',
  'Não use valores fixos (hex, px), tokens core (`--color-neutral-900`, `--color-brand-primary-500`, `--spacing-16`) nem os tokens legados (`--color-brand-primary-default`, `--color-neutral-low-default`, `--border-radius-8`).',
  'Não sobrescreva tokens semânticos nem de componente. A única sobrescrita permitida é o contrato de marca do produto, no `:root`.',
  "Tema escuro: `document.documentElement.dataset.theme = 'dark'`.",
  'Flutter: `flutter pub add flutter_giro`. No `MaterialApp`, `theme: applyGiroTheme(ThemeData.light())` e `darkTheme: applyGiroTheme(ThemeData.dark())`; a marca do produto entra em `brand:`. Importe só `package:flutter_giro/flutter_giro.dart`: ele reexporta o Material sem os widgets que o Giro substitui ou não usa.',
  'Flutter: use o componente do Giro quando ele existir (`GiroButton`, inclusive só com ícone, `GiroTextField`, `GiroSelect`, `GiroDialog`, a folha de baixo com `showGiroBottomSheet`, o menu de ações com `GiroMenu`); nos outros, o widget do Material que o `flutter_giro` exporta, que recebe o visual do tema. A situação de cada componente no Flutter está no catálogo.',
  'Flutter: cores de `GiroColorScheme.of(context)` (seguem claro, escuro e marca) e medidas de `GiroTokens`, com o nome do token em camelCase (`--space-inset-md` → `GiroTokens.spaceInsetMd`). Nada de `Color(0x...)` nem número solto. Ícones Fluent (`FluentIcons`), nunca os `Icons.` do Material.',
];

/** Como escolher o token pelo papel. */
export const TOKEN_ROLES = [
  'Fundo da página → `--color-background-*`; componentes e painéis → `--color-surface-*`; ações clicáveis → `--color-interactive-*`.',
  'Texto → `--color-text-*`; ícone → `--color-icon-*`; borda → `--color-border-*`; contorno de foco → `--color-focus-ring-default` com `--border-width-focus`.',
  'Espaço interno de componente → `--space-inset-*`; de card, modal ou seção → `--space-container-*`; entre itens lado a lado → `--space-gap-*`; entre blocos empilhados → `--space-stack-*`.',
  'Raio → `--radius-*`; espessura de borda → `--border-width-*`; tipografia → `--font-*` do mesmo papel.',
  'Nas páginas de Fundamentos, os tokens aparecem com pontos (`color.text.primary`). No CSS, viram variáveis com hífens: `--color-text-primary`.',
];

/* ---------- Índice ---------- */

/** Links de apoio para humanos (o Storybook não é legível para IA: monta a página com JavaScript). */
export const HUMAN_LINKS = { storybook: DOCS.components };

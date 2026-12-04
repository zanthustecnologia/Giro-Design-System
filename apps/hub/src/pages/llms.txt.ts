import { DOCS, GITHUB, HUB } from '../components/links';
import { FOUNDATION_PAGES, foundationHref } from '../data/foundations';
import { components } from '../lib/componentTokens';

import type { APIContext } from 'astro';

/*
 * /llms.txt (https://llmstxt.org): o mapa do Giro Hub para assistentes de IA.
 * As listas vêm das mesmas fontes do menu, então acompanham as páginas novas.
 */
export function GET(context: APIContext) {
  const site = (context.site?.href ?? 'https://giro.design/').replace(/\/$/, '');
  const link = (label: string, path: string, description?: string) =>
    `- [${label}](${path.startsWith('http') ? path : site + path})${description ? `: ${description}` : ''}`;

  const foundations = FOUNDATION_PAGES.filter((page) => page.ready).map((page) =>
    link(page.label, foundationHref(page.slug), page.description),
  );

  const text = `# Giro Design System

> Design system da Zanthus e da Neos para React e Flutter: design tokens, componentes, acessibilidade e um servidor MCP para assistentes de código. Documentação em português.

Regras para gerar código com o Giro:

- React: \`pnpm add @giro-ds/react @giro-ds/tokens\`. Importe uma vez \`@giro-ds/tokens/build/css/giro-tokens.css\` e \`@giro-ds/react/dist/styles.css\`.
- No CSS do produto, use só tokens semânticos, escolhidos pelo papel: \`var(--color-text-primary)\`, \`var(--space-container-md)\`, \`var(--radius-lg)\`. Não use valores fixos, tokens core nem os tokens legados de \`tokens.css\`.
- Tema escuro: \`document.documentElement.dataset.theme = 'dark'\`. A marca do produto é definida só no \`:root\`.
- Flutter: \`flutter pub add flutter_giro\` e \`applyGiroTheme(ThemeData.light())\`.
- Para consultar componentes, props e tokens, use o Giro MCP (\`npx -y @giro-ds/mcp\`).

## Comece aqui

${link('Comece aqui', HUB.start, 'instalação em React ou Flutter e o primeiro componente')}
${link('Giro e IA', HUB.ai, 'o Giro MCP, as instruções para assistentes e a revisão do que a IA gera')}
${link('Guia de migração dos tokens', `${GITHUB}/blob/developer/packages/tokens/MIGRATION.md`, 'de tokens legados para semânticos, com instruções para assistentes de IA')}

## Fundamentos

${foundations.join('\n')}

## Componentes

${link('Catálogo de componentes', HUB.components, 'nome oficial e situação de cada componente no React e no Flutter')}
${link('Componentes React (Storybook)', DOCS.components, 'props, estados e exemplos de cada componente')}
${link('Componentes Flutter (Widgetbook)', '/widgetbook/')}
${components.map((component) => link(`Tokens de ${component.label}`, component.href)).join('\n')}

## Versões

${link('Changelog', HUB.changelog, 'todas as versões dos pacotes')}
${link('Gerações', HUB.generations, 'os grandes ciclos de evolução do Giro')}

## Optional

${link('Princípios', '/principios')}
${link('Temas', '/temas', 'componentes nos temas claro e escuro e o gerador de marca')}
${link('Contribua', HUB.contribute)}
${link('Blog', '/blog')}
`;

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

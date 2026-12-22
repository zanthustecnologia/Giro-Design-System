import { DOCS, GITHUB, HUB } from '../components/links';
import { AI_HUB_PAGES, AI_HUB_TITLE, aiHubHref } from '../data/ai-hub';
import { FOUNDATION_PAGES, foundationHref } from '../data/foundations';
import { AI_COMPONENTS, AI_FILES, CODE_RULES, componentMarkdown } from '../lib/ai';
import { AI_FLUTTER, flutterMarkdown } from '../lib/ai-docs';
import { SITE } from '../lib/ai-prompt';
import { components } from '../lib/componentTokens';

import type { APIContext } from 'astro';

/*
 * /llms.txt (https://llmstxt.org): o mapa do Giro Hub para assistentes de IA.
 * As listas vêm das mesmas fontes do menu, então acompanham as páginas novas; as regras
 * são as mesmas do /ai/instrucoes.md e da raiz do Hub (CODE_RULES, em lib/ai.ts).
 */
export function GET(context: APIContext) {
  const site = (context.site?.href ?? SITE).replace(/\/$/, '');
  const link = (label: string, path: string, description?: string) =>
    `- [${label}](${path.startsWith('http') ? path : site + path})${description ? `: ${description}` : ''}`;

  const foundations = FOUNDATION_PAGES.filter((page) => page.ready).map((page) =>
    link(page.label, foundationHref(page.slug), page.description),
  );

  const text = `# Giro Design System

> Design system da Zanthus e da Neos para React e Flutter: design tokens, componentes, acessibilidade e um servidor MCP para assistentes de código. Documentação em português.

Regras para gerar código com o Giro:

${CODE_RULES.map((rule) => `- ${rule}`).join('\n')}
- Para consultar componentes, props e tokens, use o Giro MCP (\`npx -y @giro-ds/mcp\`) ou o texto em ${site}${AI_FILES.instructions}.

## Comece aqui

${link('Comece aqui', HUB.start, 'instalação em React ou Flutter e o primeiro componente')}
${link('Guia de migração dos tokens', `${GITHUB}/blob/developer/packages/tokens/MIGRATION.md`, 'de tokens legados para semânticos, com instruções para assistentes de IA')}

## ${AI_HUB_TITLE}

${AI_HUB_PAGES.filter((page) => page.ready)
  .map((page) => link(page.slug ? page.label : AI_HUB_TITLE, aiHubHref(page.slug), page.description))
  .join('\n')}

## Fundamentos

${foundations.join('\n')}

## Componentes

${link('Catálogo de componentes', HUB.components, 'nome oficial e situação de cada componente no React e no Flutter')}
${link('Componentes React (Storybook)', DOCS.components, 'props, estados e exemplos de cada componente')}
${link('Componentes Flutter (Widgetbook)', '/widgetbook/')}

### React, em markdown

${AI_COMPONENTS.map((component) => link(component.name, componentMarkdown(component), component.summary)).join('\n')}

### Flutter, em markdown

${AI_FLUTTER.map((component) => link(component.widget, flutterMarkdown(component), component.flutterOnly ? 'só no Flutter' : undefined)).join('\n')}

### Tokens de componente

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

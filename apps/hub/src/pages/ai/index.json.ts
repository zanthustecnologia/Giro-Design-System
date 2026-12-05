import { AI_COMPONENTS, AI_FILES, AI_PAGES, SITE, VERSIONS, componentMarkdown, pageMarkdown } from '../../lib/ai';

/*
 * /ai/index.json: o índice de tudo o que o Hub entrega à IA. Usado pelo painel "Giro para
 * IA" e pela conferência do build (integrations/ai-context.mjs), que gera o markdown das
 * páginas listadas aqui e falha se faltar algum arquivo.
 */
export function GET() {
  const index = {
    site: SITE,
    versions: VERSIONS,
    files: AI_FILES,
    pages: AI_PAGES.map((page) => ({ ...page, markdown: pageMarkdown(page.path) })),
    components: AI_COMPONENTS.map((component) => ({
      name: component.name,
      summary: component.summary,
      markdown: componentMarkdown(component),
      exports: [component.name, ...component.alsoExports],
    })),
  };
  return new Response(JSON.stringify(index, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

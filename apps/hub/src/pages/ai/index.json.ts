import { AI_COMPONENTS, AI_FILES, AI_PAGES, AI_TOKENS, SITE, VERSIONS, componentMarkdown, pageMarkdown } from '../../lib/ai';
import { AI_FLUTTER, flutterMarkdown } from '../../lib/ai-docs';

/** A primeira linha da descrição de uma prop: o console mostra só ela. */
const firstLine = (text = '') => text.split(/\r?\n/)[0].trim();

/** O arquivo para IA do widget no Flutter, quando ele existe. */
const flutterFile = (widget?: string) => {
  const component = widget ? AI_FLUTTER.find((item) => item.widget === widget) : undefined;
  return component && flutterMarkdown(component);
};

/** Prop descontinuada: fica fora da resposta, como fica fora do código. */
const deprecated = (text = '') => /@deprecated|descontinuad/i.test(text);

/*
 * /ai/index.json: o índice de tudo o que o Hub entrega à IA. Usado pelo painel "Giro para
 * IA" e pela conferência do build (integrations/ai-context.mjs), que gera o markdown das
 * páginas listadas aqui e falha se faltar algum arquivo. As props, a situação no Flutter e os
 * tokens deixam o console responder direto (lib/ai-intent.ts).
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
      props: component.props
        .filter((prop) => !('deprecated' in prop && prop.deprecated) && !deprecated(prop.description))
        .map((prop) => ({ name: prop.name, description: firstLine(prop.description) })),
      flutter: component.flutter && {
        status: component.flutter.status,
        widget: component.flutter.widget,
        markdown: flutterFile(component.flutter.widget),
      },
    })),
    flutter: AI_FLUTTER.map((component) => ({
      name: component.name,
      widget: component.widget,
      status: component.status,
      flutterOnly: component.flutterOnly,
      summary: component.summary,
      markdown: flutterMarkdown(component),
    })),
    tokens: AI_TOKENS.map((token) => ({ name: token.name, description: token.description })),
  };
  return new Response(JSON.stringify(index, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

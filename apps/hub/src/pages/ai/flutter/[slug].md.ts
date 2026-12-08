import { AI_FLUTTER, flutterMarkdown, type AiFlutterComponent } from '../../../lib/ai-docs';
import { AI_FILES, SITE, VERSIONS } from '../../../lib/ai';
import { components as tokenContracts } from '../../../lib/componentTokens';

import type { GetStaticPaths } from 'astro';

/*
 * /ai/flutter/<componente>.md: um componente do flutter_giro para assistentes de IA.
 * É o README do componente, no pacote, como está (lib/ai-docs.ts): o Widgetbook é um app
 * que a IA não lê.
 */
export const getStaticPaths = (() =>
  AI_FLUTTER.map((component) => ({ params: { slug: component.slug }, props: { component } }))) satisfies GetStaticPaths;

export function GET({ props }: { props: { component: AiFlutterComponent } }) {
  const { component } = props;
  const [title, ...rest] = component.readme.trim().split('\n');
  const contract = tokenContracts.find((c) => c.slug === component.slug);
  const source = `> Giro Design System · ${component.name} · \`flutter_giro\` ${VERSIONS.flutter} · ${SITE}${flutterMarkdown(component)}`;
  const body = title.startsWith('# ') ? [title, '', source, ...rest] : [`# ${component.widget}`, '', source, '', title, ...rest];

  const text = `${body.join('\n').trim()}

## Veja também

${[
  contract ? `- [Tokens de ${component.name}](${SITE}${contract.href}.md): o contrato de tokens do componente.` : '',
  `- [Instruções do Giro para IA](${SITE}${AI_FILES.instructions}): regras gerais, todos os componentes e os tokens.`,
]
  .filter(Boolean)
  .join('\n')}
`;

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}

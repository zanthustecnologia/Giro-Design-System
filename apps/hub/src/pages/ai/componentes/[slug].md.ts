import type { GetStaticPaths } from 'astro';

import { AI_COMPONENTS, AI_FILES, SITE, VERSIONS, type AiComponent } from '@/ai/ai';

import { requirementsOf } from '../../../../../../packages/mcp/src/lib/requirements';


/*
 * /ai/componentes/<componente>.md: um componente para assistentes de IA.
 * As props e os exemplos saem do código (gerados pelo Giro MCP); o uso, as variações e o que
 * fazer e não fazer saem do MDX do Storybook (ai/ai-docs.ts). Nada é escrito duas vezes.
 */
export const getStaticPaths = (() =>
  AI_COMPONENTS.map((component) => ({ params: { slug: component.slug }, props: { component } }))) satisfies GetStaticPaths;

const cell = (text = '') => text.replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim();

export function GET({ props }: { props: { component: AiComponent } }) {
  const { component } = props;
  const imports = [component.name, ...component.alsoExports].join(', ');
  const active = component.props.filter((prop) => !prop.deprecated);
  const deprecated = component.props.filter((prop) => prop.deprecated);

  const table = (list: AiComponent['props']) =>
    [
      '| Prop | Tipo | Obrigatória | Padrão | Descrição |',
      '| --- | --- | --- | --- | --- |',
      ...list.map(
        (prop) =>
          `| \`${prop.name}\` | \`${cell(prop.type)}\` | ${prop.required ? 'sim' : 'não'} | ${prop.defaultValue ? `\`${cell(prop.defaultValue)}\`` : ''} | ${cell(prop.description)} |`,
      ),
    ].join('\n');

  /** As props que precisam de outra, depois da tabela: sem ela, o TypeScript recusa o código. */
  const requirements = (list: AiComponent['props']) => {
    const lines = requirementsOf(list).map(({ when, prop }) => `- \`${when}\` exige \`${prop}\`.`);
    return lines.length ? `\n\nProps que precisam de outra:\n\n${lines.join('\n')}` : '';
  };

  const native = component.extends.length
    ? `\n\nTambém aceita os atributos nativos de ${component.extends.map((type) => `\`${type}\``).join(', ')}. Nenhum outro.`
    : '';

  const types = component.types.length
    ? `
## Tipos usados nas props

Os campos de cada tipo citado na tabela acima.

${component.types
  .map((type) => `### ${type.name}\n\n${type.description ? `${cell(type.description)}\n\n` : ''}${table(type.props)}${requirements(type.props)}`)
  .join('\n\n')}
`
    : '';

  const text = `# ${component.name}

> Giro Design System · \`@giro-ds/react\` ${VERSIONS.react} · ${SITE}/ai/componentes/${component.slug}.md

${component.summary}

\`\`\`tsx
import { ${imports} } from '@giro-ds/react';
\`\`\`

## Props

Use só estas props. Uma prop que não está aqui não existe no componente.

${table(active)}${requirements(active)}${native}
${types}${
  component.examples.length
    ? `
## Exemplos

${component.examples.map((example) => `\`\`\`tsx\n${example}\n\`\`\``).join('\n\n')}
`
    : ''
}${component.docs ? `\n${component.docs}\n` : ''}${
  deprecated.length
    ? `
## Descontinuadas

Não use. Ficam no código só para não quebrar quem já usa.

${deprecated.map((prop) => `- \`${prop.name}\`: ${cell(prop.description)} ${cell(prop.deprecated)}`).join('\n')}
`
    : ''
}
## Veja também

${[
  component.tokensPath ? `- [Tokens de ${component.name}](${SITE}${component.tokensPath}.md): o contrato de tokens do componente.` : '',
  `- [Instruções do Giro para IA](${SITE}${AI_FILES.instructions}): regras gerais, todos os componentes e os tokens.`,
]
  .filter(Boolean)
  .join('\n')}
`;

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}

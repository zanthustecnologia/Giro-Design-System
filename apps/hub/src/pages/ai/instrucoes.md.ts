import { GUIDELINES } from '../../../../../packages/mcp/src/data/guidelines';
import {
  AI_COMPONENTS,
  AI_FILES,
  AI_PAGES,
  AI_TOKENS,
  BEHAVIOR,
  CODE_RULES,
  SITE,
  TOKEN_ROLES,
  VERSIONS,
  componentMarkdown,
  pageMarkdown,
} from '../../lib/ai';
import { AI_FLUTTER, flutterMarkdown } from '../../lib/ai-docs';

/*
 * /ai/instrucoes.md: o texto que a pessoa cola em qualquer IA (ou que a IA abre pelo link).
 * Curto de propósito: as regras, a lista completa do que existe e as portas para o resto.
 */
export function GET() {
  const groups = [...new Set(AI_PAGES.map((page) => page.group))];
  const map = groups
    .map((group) => {
      const pages = AI_PAGES.filter((page) => page.group === group);
      return `### ${group}\n\n${pages.map((page) => `- [${page.title}](${SITE}${pageMarkdown(page.path)}): ${page.description}`).join('\n')}`;
    })
    .join('\n\n');

  const components = AI_COMPONENTS.map(
    (component) => `- [${component.name}](${SITE}${componentMarkdown(component)}): ${component.summary}`,
  ).join('\n');

  const flutter = AI_FLUTTER.map(
    (component) => `- [${component.widget}](${SITE}${flutterMarkdown(component)})${component.flutterOnly ? ': só no Flutter' : ''}`,
  ).join('\n');

  const tokenCategories = [...new Set(AI_TOKENS.map((token) => token.category))]
    .map((category) => {
      const names = AI_TOKENS.filter((token) => token.category === category).map((token) => `\`${token.name}\``);
      return `- **${category}**: ${names.join(', ')}`;
    })
    .join('\n');

  // As diretrizes executáveis: as mesmas que o Usar com IA e o Giro MCP conferem.
  const guidelines = GUIDELINES.map(
    (rule) =>
      `- **${rule.title}.** ${rule.rule} Evite \`${rule.avoid}\`; prefira \`${rule.prefer}\`. [${rule.page.title}](${SITE}${rule.page.path})`,
  ).join('\n');

  const text = `# Giro Design System: instruções para IA

> Fonte oficial: ${SITE} · \`@giro-ds/react\` ${VERSIONS.react} · \`@giro-ds/tokens\` ${VERSIONS.tokens} · \`flutter_giro\` ${VERSIONS.flutter}

## Como usar este texto

${BEHAVIOR.map((rule, index) => `${index + 1}. ${rule}`).join('\n')}

## Regras de código

${CODE_RULES.map((rule) => `- ${rule}`).join('\n')}

## Regras conferidas no código

O código que você gerar vai ser conferido com estas regras. Siga todas.

${guidelines}

## Componentes que existem (${AI_COMPONENTS.length})

Só estes. Qualquer outro nome não existe no \`@giro-ds/react\`. Abra a página do componente para ver as props.

${components}

## Componentes no Flutter (${AI_FLUTTER.length})

Num app Flutter, use estes, do \`flutter_giro\`. Abra a página do componente para ver as props e o uso.

${flutter}

## Tokens que existem (${AI_TOKENS.length})

Só estes, no CSS do produto. Valores e uso de cada um: [tokens](${SITE}${AI_FILES.tokens}).

${TOKEN_ROLES.map((rule) => `- ${rule}`).join('\n')}

${tokenCategories}

## Diretrizes, padrões e fundamentos

Leia as páginas que se aplicam à tarefa antes de gerar a interface.

${map}

## Tudo num arquivo

Para anexar numa IA que não abre links: [giro-completo.md](${SITE}${AI_FILES.everything}).
`;

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}

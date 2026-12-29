import { AI_FILES, AI_TOKENS, SITE, TOKEN_ROLES, VERSIONS } from '../../lib/ai';

/*
 * /ai/tokens.md: todos os tokens semânticos, com o valor nos dois temas e o uso.
 * Lido dos JSON e dos READMEs do @giro-ds/tokens no build.
 */
const cell = (text = '') => text.replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim();

export function GET() {
  const categories = [...new Set(AI_TOKENS.map((token) => token.category))];
  const sections = categories.map((category) => {
    const rows = AI_TOKENS.filter((token) => token.category === category).map(
      (token) => `| \`${token.name}\` | ${cell(token.light)} | ${cell(token.dark)} | ${cell(token.description)} |`,
    );
    return `## ${category}\n\n| Variável CSS | Claro | Escuro | Uso |\n| --- | --- | --- | --- |\n${rows.join('\n')}`;
  });

  const text = `# Tokens semânticos do Giro

> Giro Design System · \`@giro-ds/tokens\` ${VERSIONS.tokens} · ${SITE}${AI_FILES.tokens}

São ${AI_TOKENS.length} tokens. No CSS do produto, use só estes. Um token que não está nesta lista não existe.

Como escolher:

${TOKEN_ROLES.map((rule) => `- ${rule}`).join('\n')}

${sections.join('\n\n')}
`;

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}

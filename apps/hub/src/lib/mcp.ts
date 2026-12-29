/**
 * Ferramentas do Giro MCP, lidas do código do servidor (packages/mcp/src/index.ts) no
 * build. O texto em português e o agrupamento por tarefa ficam aqui; uma ferramenta nova
 * no servidor aparece sozinha em "Outras", com a descrição original, até ganhar o texto.
 */
const sources = import.meta.glob('../../../../packages/mcp/src/index.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const packageJsons = import.meta.glob('../../../../packages/mcp/package.json', {
  import: 'default',
  eager: true,
}) as Record<string, { version: string }>;

const source = Object.values(sources)[0] ?? '';

export const mcpVersion = Object.values(packageJsons)[0]?.version ?? '';

export interface McpTool {
  name: string;
  text: string;
}

export interface McpGroup {
  title: string;
  tools: McpTool[];
}

// server.tool('nome', 'descrição', …)
const registered = [...source.matchAll(/server\.tool\(\s*'([^']+)',\s*'((?:[^'\\]|\\.)*)'/g)].map(
  ([, name, description]) => ({ name, description: description.replace(/\\'/g, "'") }),
);

const GROUPS: { title: string; tools: Record<string, string> }[] = [
  {
    title: 'Descobrir',
    tools: {
      'find-giro-component': 'Acha o componente pela descrição, em português ou inglês.',
      'list-giro-components': 'Lista os componentes públicos do @giro-ds/react.',
      'get-giro-component-metadata': 'Props, tipos, valores padrão e descrições de um componente.',
      'get-giro-component-examples': 'Exemplos de uso prontos de um componente.',
    },
  },
  {
    title: 'Tokens',
    tools: {
      'resolve-giro-token': 'Sugere o token para uma intenção, como "cor de erro".',
      'list-giro-tokens': 'Lista os tokens semânticos, com filtro por categoria ou nome.',
    },
  },
  {
    title: 'Gerar',
    tools: {
      'generate-giro-component': 'Gera o JSX/TSX de uma interface a partir de uma descrição.',
      'get-giro-system-prompt': 'Um prompt de sistema que apresenta o Giro a qualquer assistente.',
    },
  },
  {
    title: 'Revisar',
    tools: {
      'review-giro-usage': 'Confere um trecho JSX/TSX: props inválidas, obrigatórias ausentes e padrões antigos.',
      'review-giro-css': 'Aponta valores fixos e tokens antigos no CSS e sugere o token do papel.',
      'review-giro-dart': 'Confere um trecho Dart (Flutter): cor e medida soltas, ícones do Material, widget do Material quando há o do Giro e o tema no MaterialApp.',
      'review-giro-file': 'Revisa um arquivo inteiro, React ou Dart, e devolve a versão corrigida (no React).',
    },
  },
  {
    title: 'Migrar',
    tools: {
      'giro-migration-guide': 'O guia de mudanças incompatíveis entre versões major.',
      'get-giro-changelog': 'APIs descontinuadas, com a substituição sugerida.',
    },
  },
];

const known = new Set(GROUPS.flatMap((group) => Object.keys(group.tools)));
const names = new Set(registered.map((tool) => tool.name));

export const toolGroups: McpGroup[] = [
  ...GROUPS.map((group) => ({
    title: group.title,
    // Só o que o servidor registra de fato, na ordem do grupo.
    tools: Object.entries(group.tools)
      .filter(([name]) => names.has(name))
      .map(([name, text]) => ({ name, text })),
  })),
  {
    title: 'Outras',
    tools: registered.filter((tool) => !known.has(tool.name)).map((tool) => ({ name: tool.name, text: tool.description })),
  },
].filter((group) => group.tools.length > 0);

export const toolCount = registered.length;

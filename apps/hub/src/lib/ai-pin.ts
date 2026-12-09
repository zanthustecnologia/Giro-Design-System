/**
 * Fixar o Giro na sua IA: o texto que a pessoa cola uma vez nas instruções da IA dela e o
 * caminho em cada assistente. Daqui saem a página /ia/fixar, o /ai/fixar.md e o que a
 * personalidade diz e oferece no "Usar com IA".
 *
 * O texto fixo é curto de propósito: cabe no campo mais apertado (as instruções
 * personalizadas do ChatGPT, 1.500 caracteres). Ele não repete o Giro: aponta para o
 * /ai/instrucoes.md, que é sempre o atual, e para o giro-completo.md anexado, que é uma
 * cópia com versão. O build falha se ele passar do limite (pages/ai/fixar.md.ts).
 */
// Só ai-prompt (leve): o "Usar com IA" importa este arquivo, e o lib/ai.ts traz o Giro inteiro.
import { AI_FILES, SITE } from './ai-prompt';
import { aiHubHref } from '../data/ai-hub';

/** A página dos guias (também no índice da IA, em lib/ai.ts). */
export const PIN_PAGE = aiHubHref('fixar');

/** O menor campo de instruções entre as IAs dos guias. */
export const PIN_LIMIT = 1500;

/** Onde a pessoa guarda o que escolheu e o que fixou (lido pelo "Usar com IA"). */
export const PIN_STORAGE = { assistant: 'giro-ai-assistant', pinned: 'giro-ai-pinned', platform: 'giro-ai-platform' };

/** A plataforma lembrada: a citada numa tarefa ou a escolhida no Comece aqui. */
export function readPlatform(): 'react' | 'flutter' | undefined {
  try {
    const stored = localStorage.getItem(PIN_STORAGE.platform);
    return stored === 'react' || stored === 'flutter' ? stored : undefined;
  } catch {
    return undefined;
  }
}

export function rememberPlatform(platform: 'react' | 'flutter') {
  try {
    localStorage.setItem(PIN_STORAGE.platform, platform);
  } catch {
    /* sem armazenamento: só nesta visita */
  }
}

/** O que fica guardado quando a pessoa copia o texto fixo. */
export interface Pinned {
  guide: string;
  react: string;
}

/** O texto fixo, com as versões do Giro de agora (`VERSIONS`, em lib/ai.ts). */
export const pinText = (versions: { react: string; tokens: string; flutter: string }) => `Uso o Giro Design System (da Zanthus e da Neos) em React e Flutter. Em tudo o que eu pedir de interface, código ou texto de produto:

- Siga o Giro. As regras, os componentes com as props e os tokens estão em ${SITE}${AI_FILES.instructions}. Se o arquivo giro-completo.md estiver anexado, use-o também; se o link mostrar uma versão mais nova que a do arquivo, vale o link.
- Use só componentes de @giro-ds/react e só as props listadas na página de cada um. Nunca invente componente, prop ou token.
- No CSS, use só tokens semânticos, como var(--color-text-primary) e var(--space-container-md). Nada de hex, px fixo, tokens core ou legados.
- No Flutter, use o flutter_giro: applyGiroTheme no MaterialApp, o componente Giro quando existir (GiroButton), senão o widget do Material. Cores e medidas dos tokens (GiroColorScheme.of(context), GiroTokens); ícones Fluent.
- Se o Giro não tem o que a tarefa pede, diga que não tem e proponha uma saída com o que existe.
- Se não conseguir abrir o link nem achar a resposta no arquivo, diga isso. Não suponha.
- Antes de entregar código, confira cada componente e cada prop na página dele.

Versão do Giro destas instruções: @giro-ds/react ${versions.react}, @giro-ds/tokens ${versions.tokens}, flutter_giro ${versions.flutter}.`;

export interface PinGuide {
  /** Na URL (`/ia/fixar?ia=chatgpt`) e na âncora. */
  id: string;
  name: string;
  /** Como a personalidade diz o lugar: "Fixar no ChatGPT". */
  where: string;
  /** O recurso da IA onde o Giro fica fixo. */
  feature: string;
  /** Os passos; `código` vira código. */
  steps: string[];
  /** Quando o recurso não existe na conta da pessoa. */
  fallback?: string;
}

const FILE = '`giro-completo.md`';

/*
 * Os nomes dos menus mudam com as versões das IAs: os passos citam o recurso pelo nome
 * (Projetos, Gems, agentes), não o caminho exato de cliques.
 */
export const PIN_GUIDES: PinGuide[] = [
  {
    id: 'chatgpt',
    where: 'no ChatGPT',
    name: 'ChatGPT',
    feature: 'Projetos',
    steps: [
      'Crie um projeto chamado Giro, na barra lateral.',
      'Nas configurações do projeto, cole o texto fixo em Instruções.',
      `Adicione o ${FILE} aos arquivos do projeto.`,
      'Converse dentro do projeto: toda conversa nova já segue o Giro.',
    ],
    fallback: 'Sem projetos na sua conta? Cole o texto fixo nas instruções personalizadas (Personalizar o ChatGPT). Ele cabe no limite do campo.',
  },
  {
    id: 'claude',
    where: 'no Claude',
    name: 'Claude',
    feature: 'Projetos',
    steps: [
      'Crie um projeto chamado Giro.',
      'Cole o texto fixo nas instruções do projeto.',
      `Adicione o ${FILE} ao conhecimento do projeto.`,
      'Converse dentro do projeto: toda conversa nova já segue o Giro.',
    ],
  },
  {
    id: 'gemini',
    where: 'no Gemini',
    name: 'Gemini',
    feature: 'Gems',
    steps: [
      'Em Gems, crie um Gem novo chamado Giro.',
      'Cole o texto fixo em Instruções.',
      `Em Conhecimento, adicione o ${FILE}.`,
      'Salve e converse pelo Gem: toda conversa nele já segue o Giro.',
    ],
    fallback: 'Se a sua conta não deixa anexar arquivos ao Gem, só as instruções já funcionam: o Gemini abre o link do Giro.',
  },
  {
    id: 'copilot',
    where: 'no Copilot',
    name: 'Microsoft Copilot',
    feature: 'Agentes',
    steps: [
      'No Copilot do Microsoft 365, escolha Criar agente.',
      'Dê o nome Giro e cole o texto fixo em Instruções.',
      `Em Conhecimento, adicione o ${FILE}.`,
      'Converse pelo agente: toda conversa nele já segue o Giro.',
    ],
    fallback:
      'Criar agentes e anexar arquivos depende da licença. Sem isso, anexe o giro-completo.md em cada conversa, ou use o botão Leve o Giro para a sua IA no modo Texto: ele leva as páginas inteiras no texto copiado.',
  },
  {
    id: 'editor',
    where: 'no editor',
    name: 'Editor de código',
    feature: 'Copilot, Cursor ou Claude Code: Giro MCP e arquivo de instruções',
    steps: [
      'Conecte o Giro MCP: o assistente passa a consultar componentes, props e tokens e a revisar o que gera.',
      'Salve o texto fixo na raiz do projeto, no arquivo que o seu assistente lê: `.github/copilot-instructions.md` (GitHub Copilot), `AGENTS.md` (Cursor e outros) ou `CLAUDE.md` (Claude Code).',
      'Faça o commit do arquivo: todo o time passa a ter o Giro fixo.',
    ],
  },
  {
    id: 'outra',
    where: 'na sua IA',
    name: 'Outra IA',
    feature: 'Instruções e arquivos',
    steps: [
      'Se a sua IA tem projetos, assistentes ou instruções fixas, cole o texto fixo lá.',
      `Se ela aceita arquivos nesse lugar, adicione o ${FILE}.`,
      'Se não tem nada disso, use o botão Leve o Giro para a sua IA a cada tarefa. Para IAs que não abrem links, escolha o modo Texto.',
    ],
  },
];

/** O guia de uma IA citada na tarefa (lib/ai-intent.ts): Adapta e as sem guia próprio vão para Outra IA. */
export const pinGuideFor = (assistant: string) =>
  PIN_GUIDES.find((guide) => guide.name === assistant || (assistant === 'Copilot' && guide.id === 'copilot')) ??
  PIN_GUIDES.find((guide) => guide.id === 'outra')!;

export const pinGuide = (id?: string | null) => PIN_GUIDES.find((guide) => guide.id === id);

export const pinHref = (guide?: PinGuide) => (guide ? `${PIN_PAGE}?ia=${guide.id}` : PIN_PAGE);

/** O que foi fixado, se a pessoa copiou o texto fixo pela página. */
export function readPinned(): Pinned | undefined {
  try {
    const pinned = JSON.parse(localStorage.getItem(PIN_STORAGE.pinned) ?? 'null');
    return pinned?.guide && pinned?.react ? pinned : undefined;
  } catch {
    return undefined;
  }
}

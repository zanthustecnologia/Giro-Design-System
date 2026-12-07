/**
 * A voz da personalidade do Giro para IA: tudo o que ela diz, num lugar só. O console
 * (AiFab) fala com estes textos e a página da personalidade mostra os mesmos, então a
 * documentação é sempre o que ela diz de verdade.
 *
 * Como ela fala: em primeira pessoa, em frases curtas, dizendo o que faz e o próximo passo.
 * Sem "talvez", sem desculpas, sem exclamação (só no cumprimento).
 *
 * O que ela diz da conferência do código vem do Giro MCP (packages/mcp/src/data/voice.ts):
 * no editor, ela diz o mesmo.
 */
import {
  listNames,
  noGiro,
  reviewed,
  type ReviewCounts,
} from '../../../../packages/mcp/src/data/voice';
import { AI_HUB_TITLE as AI_HUB_GROUP } from '../data/ai-hub';

export { listNames };

/** Uma descrição do código no meio da frase: "Estado de carregamento." → "estado de carregamento". */
const sentence = (text: string) => (text.charAt(0).toLowerCase() + text.slice(1)).replace(/[.\s]+$/, '');

export const VOICE = {
  /** A apresentação, na primeira vez da sessão. A última frase fica. */
  intro: ['Olá!', 'Eu preparo o Giro para a sua IA criar só com o que existe nele.', 'Escolha o que levar e como. Depois é só copiar.'],
  found: (names: string[]) => `Vou destacar ${listNames(names)}. Copie e cole na sua IA.`,
  whole: 'Não achei nada específico, então levo o Giro inteiro. Copie e cole na sua IA.',
  /** Numa diretriz, num padrão ou num estilo, o pedido final da apresentação vira este. */
  here: (title: string) => `Você está em ${title}. Se levar uma tarefa, levo esta página junto.`,
  /** A tarefa pede algo que o Giro não tem: ela avisa antes de destacar o resto. */
  missing: (names: string[]) => `O Giro não tem ${listNames(names)}; aviso a IA.`,
  /** A tarefa cita a IA: ela troca o modo e diz por quê. */
  assistant: (name: string, mode: 'link' | 'text') =>
    mode === 'text'
      ? `${name} não abre links: mudei para Texto, com as páginas inteiras.`
      : `${name} lê páginas na web: mudei para Link.`,
  /** A pessoa colou código: ela confere com o Giro. */
  reviewing: 'Isso é código. Estou conferindo com o Giro…',
  reviewed: (counts: ReviewCounts) =>
    Object.values(counts).some(Boolean)
      ? `${reviewed(counts)} Copie para a IA corrigir.`
      : `${reviewed(counts)} Se quiser, copie para a IA revisar o resto.`,
  /** Respostas diretas (lib/ai-intent.ts): ela responde antes de preparar o texto. */
  token: (tokens: { name: string; description: string }[]) =>
    tokens.length > 1
      ? `Use ${listNames(tokens.map((token) => token.name))}, pelo papel de cada um.`
      : tokens[0].description
        ? `Use ${tokens[0].name}: ${sentence(tokens[0].description)}.`
        : `Use ${tokens[0].name}.`,
  prop: (component: string, props: { name: string; description: string }[]) =>
    props.length > 1
      ? `No ${component}, veja as props ${listNames(props.map((prop) => prop.name))}.`
      : `No ${component}, use a prop ${props[0].name}: ${sentence(props[0].description)}.`,
  flutter: (component: string, status: 'giro' | 'theme' | 'material' | 'missing', widget?: string) =>
    ({
      giro: `No Flutter, o ${component} é o ${widget}, do Giro.`,
      theme: `No Flutter, use o ${widget} do Material: o tema do Giro dá o visual.`,
      material: `O Giro ainda não tem o ${component} no Flutter. Use o ${widget} do Material, sem o visual do Giro.`,
      missing: `O ${component} ainda não existe no Flutter.`,
    })[status],
  /** A tarefa cita a plataforma: ela lembra e diz o que muda. */
  platform: (platform: 'react' | 'flutter') =>
    platform === 'flutter'
      ? 'Você está no Flutter: digo o widget de cada componente e aviso a IA.'
      : 'Você está no React: volto às props do @giro-ds/react.',
  /** Abriu com um trecho selecionado na página e ainda sem tarefa. */
  excerpt: 'Levo junto o trecho que você selecionou. Me diga o que fazer com ele.',
  changelog: (version: string) => `A versão atual é a ${version}. O que mudou em cada versão está no Changelog.`,
  noGiro: `${noGiro} Copie e cole na IA para ela refazer com o Giro.`,
  working: 'Montando o texto…',
  ready: 'Pronto. Cole na conversa da IA.',
  readyPage: (title: string) => `Pronto: ${title}. Cole na conversa da IA.`,
  blocked: 'O navegador bloqueou a cópia. Baixe o giro-completo.md e anexe na conversa.',
  /** Ao passar o mouse ou o foco num controle, ela diz para que ele serve. */
  explain: {
    link: 'Link: a IA recebe a tarefa e os links do Giro, e lê as páginas na web. Para ChatGPT, Claude e Gemini.',
    text: 'Texto: levo as páginas inteiras no texto copiado. Para IAs que não abrem links, como Copilot e Adapta.',
    copy: 'Copio a tarefa com o que encontrei no Giro. Depois é só colar na sua IA.',
    copyEmpty: 'Sem tarefa, copio o Giro inteiro, para a IA conhecer o sistema antes de você pedir.',
    page: (title: string) => `Copio a página ${title} para você perguntar sobre ela na sua IA.`,
    everything: 'Baixe o Giro inteiro em um arquivo e anexe na conversa. Funciona em qualquer IA.',
    instructions: 'As regras que eu passo para a IA usar o Giro. Abra para ler.',
    tokens: 'Todos os tokens do Giro, com os valores. Abra para ler.',
    focus: (title: string) => `Abra para ver o que a IA recebe sobre ${title}.`,
    answer: 'Isto vem do código do Giro e vai junto no texto copiado, para a IA usar o mesmo.',
    excerpt: 'O trecho que você selecionou vai junto no texto, como contexto. Tire no ×, se não quiser.',
    pin: (where: string) => `Fixe o Giro ${where} uma vez, e toda conversa nova já segue o Giro, sem colar nada.`,
  },
  /** O Giro fixado na IA da pessoa ficou para trás (lib/ai-pin.ts). */
  stale: (where: string, from: string, to: string) =>
    `O Giro mudou desde que você o fixou ${where} (${from} → ${to}). Troque o arquivo no projeto da IA.`,
  /** Na visão geral de Giro e IA: ela recebe a pessoa e apresenta os caminhos. A última frase fica. */
  hub: [
    'Olá! Eu sou a personalidade do Giro para IA.',
    'Eu levo o Giro para a sua IA, e ela cria só com o que existe nele.',
    'Escolha um caminho e eu conto como ele funciona.',
  ],
  /** Cada caminho, quando a pessoa passa por ele (data/ai-hub.ts, grupo "Leve o Giro para a IA"). */
  paths: {
    'usar-com-ia': 'Para qualquer chat, sem instalar nada. Você escreve a tarefa, eu encontro o que se aplica e você cola na IA.',
    fixar: 'Para quem usa sempre a mesma IA. Fixe o Giro uma vez, e toda conversa nova já segue o Giro.',
    mcp: 'Para o editor de código. A IA consulta o Giro sozinha e confere o que escreveu.',
  } as Record<string, string>,
  /** Na página Usar com IA: ela se apresenta e convida a experimentar. A última frase fica. */
  usePage: [
    'Eu fico no canto de todas as páginas, no botão Usar com IA.',
    'Escolha um exemplo e eu abro o console com ele.',
  ],
  /**
   * Rascunho: o que ela diz sozinha, no balão do canto, quando ninguém mexe. Primeiro o que dá
   * para fazer na página; depois dicas reais do Giro para IA (sem repetir na sessão); antes de
   * cochilar, avisa; ao voltarem a mexer, diz que voltou.
   */
  /** Rascunho: o balão do botão do canto. Passando o mouse, e na primeira vez da sessão. */
  fab: {
    hover: 'Te ajudo com o Giro.',
    hello: 'Olá! Te ajudo com o Giro.',
  },
  /**
   * Rascunho: o comentário ao chegar numa página (lib/persona-arrival.ts escolhe). Sai do que o
   * Hub sabe da página: páginas com frase própria e, nas outras, uma frase pelo grupo.
   */
  arrive: {
    /** '' = ela fica quieta: o cumprimento basta, ou a página já tem uma personalidade falando. */
    fixed: {
      '/': '',
      '/ia': '',
      '/ia/usar-com-ia': '',
      '/ia/personalidade': 'Esta página é sobre mim.',
      '/comece-aqui': 'A sua IA também instala e monta o primeiro componente. Levo esta página para ela.',
      '/principios': 'Estes princípios guiam cada decisão do Giro. Levo para a sua IA seguir também.',
      '/componentes': 'Aqui está cada componente no React e no Flutter. Me diga o que vai criar e eu encontro os certos.',
      '/temas': 'Aqui você monta o tema da sua marca. Os componentes do Giro seguem o tema.',
      '/fundamentos/icones': 'Clique num ícone para copiar o nome. A IA usa os mesmos nomes.',
      '/contribua': 'Se faltar algo no Giro, é aqui que se pede.',
    } as Record<string, string>,
    changelog: (version: string) => `A versão atual é a ${version}.`,
    group: (group: string, title: string) =>
      (({
        Estilos: `Os tokens de ${title.toLowerCase()} estão aqui. A IA usa os nomes, nunca os valores soltos.`,
        'Temas e tokens': 'Levo esta página para a sua IA entender como os tokens do Giro se organizam.',
        Diretrizes: 'Esta diretriz vale para qualquer produto. Levo para a sua IA seguir.',
        Padrões: 'Este padrão junta componentes do Giro. Levo para a sua IA montar igual.',
        'Tokens de componente': `Estes são os tokens do ${title.replace(/^Tokens de /, '')}. A IA usa estes nomes, sem valores soltos.`,
        [AI_HUB_GROUP]: 'Aqui eu conto como levo o Giro para a sua IA.',
      }) as Record<string, string>)[group],
  },
  idle: {
    page: (title: string) => `Se precisar, levo ${title} para a sua IA.`,
    tips: [
      'Me diga o que vai criar e eu encontro o que o Giro tem para isso.',
      'Selecione um trecho da página e me chame: eu levo junto.',
      'Cole um código no console e eu confiro com o Giro.',
      'Fixe o Giro na sua IA uma vez, e não precisa colar mais nada.',
      'Se a sua IA não abre links, uso o modo Texto e levo as páginas inteiras.',
    ],
    rest: 'Vou descansar um pouco. É só chegar perto.',
    back: 'Voltei.',
  },
  /** O botão que abre o console com uma tarefa de exemplo. */
  tryTask: (task: string) => `Abro o console com "${task}" para você ver o que eu encontro.`,
};

/** Tempo de leitura depois de digitar uma frase da apresentação, antes da próxima. */
export const readMs = (text: string) => 700 + text.length * 22;

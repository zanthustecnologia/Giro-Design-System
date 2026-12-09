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
  intro: ['Olá! Eu sou a Chu.', 'Eu preparo o Giro para a sua IA criar só com o que existe nele.', 'Escolha o que levar e como. Depois é só copiar.'],
  found: (names: string[]) => `Vou destacar ${listNames(names)}. Copie e cole na sua IA.`,
  whole: 'Não achei nada específico, então levo o Giro inteiro. Copie e cole na sua IA.',
  /** O índice do Giro não veio: ela não sabe o que destacar, e não finge que não achou nada. */
  noIndex: 'Não consegui ler o índice do Giro agora, então levo o Giro inteiro. Copie e cole na sua IA.',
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
  /** A conferência não carregou: o texto copiado pede à IA que confira. */
  reviewFailed: 'Isso é código, mas não consegui conferir agora. Copie e a sua IA confere com o Giro.',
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
  /** Cada pacote tem a própria versão: o Giro não tem um número só. */
  changelog: (v: { react: string; tokens: string; flutter: string }) =>
    `Hoje, o React está na ${v.react}, os tokens na ${v.tokens} e o Flutter na ${v.flutter}. O que mudou em cada versão está no Changelog.`,
  noGiro: `${noGiro} Copie e cole na IA para ela refazer com o Giro.`,
  working: 'Montando o texto…',
  /** Enquanto a pessoa digita, no lugar da fala. Uma rubrica, não uma frase dela. */
  attending: '(Prestando atenção)',
  /** A pessoa parou de digitar; ela pensa um instante antes de responder. */
  pondering: '(Pensando)',
  /** As páginas do Giro não vieram (modo Texto). */
  loadFailed: 'Não consegui baixar as páginas do Giro. Confira a conexão e tente de novo, ou use o modo Link.',
  ready: 'Pronto. Cole na conversa da IA.',
  readyPage: (title: string) => `Pronto: ${title}. Cole na conversa da IA.`,
  blocked: 'O navegador bloqueou a cópia. Baixe o giro-completo.md e anexe na conversa.',
  /** Ao passar o mouse ou o foco num controle, ela diz para que ele serve. */
  explain: {
    link: 'Link: a IA recebe a tarefa e os links do Giro, e lê as páginas na web. Para ChatGPT, Claude e Gemini.',
    text: 'Texto: levo as páginas inteiras no texto copiado, sempre com Cores, Espaçamento e Acessibilidade. Para IAs que não abrem links, como Copilot e Adapta.',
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
    'Olá! Eu sou a Chu, a personalidade do Giro para IA.',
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
    'Eu fico no botão do canto, em todas as páginas.',
    'Escolha um exemplo e eu abro o console com ele.',
  ],
  /**
   * O que ela diz sozinha, no balão do canto, quando ninguém mexe. Primeiro o que dá
   * para fazer na página; depois dicas reais do Giro para IA (sem repetir na sessão); antes de
   * cochilar, avisa; ao voltarem a mexer, diz que voltou.
   */
  /** O balão do botão do canto. Passando o mouse, e na primeira vez da sessão. */
  fab: {
    hover: 'Te ajudo com o Giro.',
    /** A quebra de linha depois do nome é de propósito: inteira, a frase não cabe no balão. */
    hello: 'Olá! Eu sou a Chu.\nTe ajudo com o Giro.',
  },
  /**
   * O comentário ao chegar numa página (lib/persona-arrival.ts escolhe). Sai do que o
   * Hub sabe da página: páginas com frase própria e, nas outras, uma frase pelo grupo.
   */
  /**
   * O que ela comenta ao chegar em cada página. Tom de colega de design: uma ideia da
   * página, dita com calma, e não um resumo dela. Nada de "diretriz" nem de "levo para a sua IA"
   * em toda frase. '' = ela fica quieta: o cumprimento basta, ou a página já tem ela falando.
   */
  arrive: {
    fixed: {
      '/': '',
      '/ia': '',
      '/ia/usar-com-ia': '',
      '/ia/personalidade': 'Esta página é sobre mim. Fique à vontade.',
      '/comece-aqui': 'Que bom ter você aqui. Em poucos passos, o primeiro componente já aparece na tela.',
      '/principios': 'Na dúvida entre duas soluções, volte aqui. É daqui que o Giro decide.',
      '/componentes': 'Todas as peças do Giro, no React e no Flutter. Escolha uma para ver de perto.',
      '/temas': 'Traga as cores da sua marca e veja os componentes mudarem junto.',
      '/contribua': 'Se faltou alguma peça no Giro, conte para a gente aqui.',
      // Estilos
      '/fundamentos': 'Tokens são decisões de design com nome. Aqui você vê como eles se organizam.',
      '/fundamentos/cores': 'Cada cor aqui tem um papel. Escolha pelo papel, e o tema escuro vem junto.',
      '/fundamentos/tipografia': 'Cinco papéis de texto, três tamanhos cada. É o que dá ritmo à leitura.',
      '/fundamentos/espacamento': 'Todo espaço do Giro cabe numa escala de 4 px. É o respiro entre as coisas.',
      '/fundamentos/forma': 'Raio, borda e sombra contam o que está em cima do quê.',
      '/fundamentos/vidro': 'Meu círculo é deste vidro. Dá para ver o que passa por trás, sem atrapalhar a frente.',
      '/fundamentos/movimento': 'Movimento bom quase não se nota. Aqui estão as durações e as curvas.',
      '/fundamentos/icones': 'Um clique num ícone copia o nome dele.',
      // Temas e tokens
      '/fundamentos/temas': 'Claro, escuro e a marca de cada produto, tudo no mesmo Giro.',
      '/fundamentos/primitivos': 'Estas são as cores e escalas de base. Nos componentes, quem entra são os tokens semânticos.',
      '/fundamentos/componentes': 'Aqui está cada componente desmontado: as partes e o token de cada uma.',
      // Boas práticas
      '/fundamentos/acessibilidade': 'Um bom design funciona para todo mundo. Contraste, teclado e foco começam aqui.',
      '/fundamentos/usabilidade': 'Uma ação principal por tela. O resto, a pessoa encontra sem pensar.',
      '/fundamentos/espacamento-na-pratica': 'Espaço também agrupa: o que está perto parece junto.',
      '/fundamentos/layout': 'Do celular ao monitor, a página se reorganiza sem perder o fio.',
      '/fundamentos/toque-e-densidade': 'O dedo pede mais espaço que o mouse. Aqui está quanto.',
      '/fundamentos/escrita': 'Texto também é design. Um bom botão diz exatamente o que faz.',
      // Padrões
      '/fundamentos/navegacao': 'Quem navega quer saber duas coisas: onde está e como volta.',
      '/fundamentos/formularios': 'Rótulo claro, erro no lugar certo e uma ação para enviar. É assim que um formulário flui.',
      '/fundamentos/mensagens': 'Toast, Callout ou Dialog: o tamanho do aviso acompanha o tamanho do assunto.',
      '/fundamentos/estados': 'Carregando, vazio e erro também são telas. Merecem o mesmo cuidado.',
      '/fundamentos/tabelas-e-filtros': 'Muita informação pede ordem. Busca e filtros levam ao registro certo.',
      '/fundamentos/visualizacao-de-dados': 'Um bom gráfico responde uma pergunta só, e responde bem.',
      '/fundamentos/acoes-destrutivas': 'Antes de apagar algo, a pessoa precisa de uma saída: desfazer ou confirmar.',
      // Giro e IA
      '/ia/fixar': 'Fixe o Giro uma vez, e toda conversa nova já começa sabendo.',
      '/ia/mcp': 'Para quem programa com IA: o Giro responde ali mesmo, no editor.',
      '/ia/pedidos': 'Um bom pedido é meio caminho andado. Aqui tem exemplos.',
      '/ia/revisar': 'A IA acelera, mas o olhar final é seu. Aqui está o que conferir.',
      '/ia/arquivos': 'O Giro inteiro em texto, para qualquer IA ler.',
    } as Record<string, string>,
    changelog: (v: { react: string; tokens: string; flutter: string }) =>
      `Cada pacote tem a sua versão: React ${v.react}, tokens ${v.tokens} e Flutter ${v.flutter}.`,
    /** Uma página nova, sem frase própria, fala pelo grupo dela. */
    group: (group: string, title: string) =>
      (({
        Estilos: `${title} é uma das bases visuais do Giro.`,
        'Temas e tokens': 'Aqui as decisões de design do Giro viram tokens.',
        Diretrizes: 'Boas práticas que valem para qualquer produto. Vale ler com calma.',
        Padrões: 'Um padrão é uma solução que já deu certo, pronta para repetir.',
        'Tokens de componente': `O ${title.replace(/^Tokens de /, '')} desmontado: as partes e o token de cada uma.`,
        [AI_HUB_GROUP]: 'Aqui eu conto como o Giro chega na sua IA.',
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
  /** O feedback (components/ai/FeedbackDialog.tsx): ela vai ao centro da tela, ouve e envia ao time. */
  feedback: {
    hello: 'Me conte o que achou do Giro. Eu levo para o time.',
    /** Aberto pelo cartão Problema ou bug da página Contribua, com o tipo já marcado. */
    problem: 'Me conte o que deu errado. Eu levo para o time.',
    type: 'Me diga se é um problema, uma sugestão ou uma dúvida.',
    empty: 'Escreva a mensagem antes de enviar.',
    email: 'Esse e-mail não parece certo. Confira, ou deixe em branco.',
    sending: 'Enviando para o time…',
    /** Depois do envio, ela diz o que acontece: com e-mail, o time pode responder; sem, não tem como. */
    sent: 'Enviei para o time do Giro. Se precisar, ele responde no seu e-mail. Obrigada.',
    sentAnonymous: 'Enviei para o time do Giro. Sem e-mail, ele não tem como responder. Obrigada.',
    failed: 'Não consegui enviar. Confira a conexão e tente de novo, ou abra o formulário.',
  },
  /** O botão que abre o console com uma tarefa de exemplo. */
  tryTask: (task: string) => `Abro o console com "${task}" para você ver o que eu encontro.`,
};

/** Tempo de leitura depois de digitar uma frase da apresentação, antes da próxima. */
export const readMs = (text: string) => 700 + text.length * 22;

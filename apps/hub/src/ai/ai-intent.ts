/**
 * Lê a tarefa que a pessoa escreveu e encontra, no índice do Giro (/ai/index.json), os
 * componentes e as diretrizes que se aplicam. Só aponta o que existe no índice: nada é
 * inventado. Compara radicais das palavras ("formulário" encontra "Formulários") com o
 * nome e o resumo de cada item; o nome vale mais que o resumo.
 *
 * Quando a tarefa é uma pergunta direta, ela também responde: o token de um papel ("cor do
 * texto de erro"), a prop de um componente ("botão carregando"), a situação no Flutter e onde
 * está o que mudou. Tudo vem do índice, que sai do código a cada build.
 */
import { PIN_PAGE } from './ai-pin';

import type { AiFocus, AiMode } from './ai-prompt';

import { AI_HUB_TITLE } from '@/data/ai-hub';
import { HUB } from '@/lib/links';


export interface AiProp {
  name: string;
  description: string;
  /** Prop obsoleta: ela não responde com uma dessas. */
  deprecated?: string;
}

export interface AiIndexEntry {
  title: string;
  /** Nome e apelidos: valem mais. */
  names: string;
  /** Resumo ou descrição. */
  text: string;
  markdown: string;
  kind: 'component' | 'page' | 'token';
  /** Grupo da página no índice. */
  group?: string;
  /** Diretrizes e padrões: os componentes que a página cita, do mais citado ao menos. */
  related?: string[];
  /** Componentes: as props lidas do código. */
  props?: AiProp[];
  /** Componentes: a situação no Flutter (data/components.ts). */
  flutter?: { status: 'giro' | 'theme' | 'material' | 'missing'; widget?: string; markdown?: string };
  /** Componente que só existe no Flutter: só vale numa tarefa em Flutter. */
  flutterOnly?: boolean;
}

/** Palavras que não dizem nada sobre a tarefa. */
const STOPWORDS = new Set(
  'a ao aos as com como da das de do dos e em entre na nas no nos num numa o os ou para pela pelo por que se sem sobre um uma uns umas meu minha quero preciso fazer criar crie faca gere gerar tela pagina app sistema novo nova usando usar uso usa cada mais produto produtos cliente clientes escolher escolha quando onde qual quais mostrar vou tem ter isso esse essa este esta todo toda todos algo item itens componente componentes giro painel dados'.split(
    ' ',
  ),
);

/** Palavras de quem pergunta ("como deixo…", "existe…"): não dizem qual prop. */
const ASKING = new Set('existe existem deixo deixar mostro mostra coloco colocar posso consigo pode faco funciona'.split(' '));

/**
 * Como as pessoas chamam cada componente (o nome oficial é em inglês) e cada diretriz, quando
 * o resumo não usa a palavra. Manual: um item novo pode ganhar uma linha aqui; sem ela, ele
 * ainda é encontrado pelo nome e pelo resumo.
 */
const ALSO_KNOWN_AS: Record<string, string> = {
  Avatar: 'foto perfil',
  Badge: 'contador sino',
  Button: 'botão botões',
  Callout: 'aviso banner faixa destaque',
  Card: 'cartão',
  // Sem "caixa" (de seleção): na loja, é o caixa.
  Checkbox: 'desmarcar',
  Chips: 'etiqueta tag',
  DatePicker: 'data',
  Dialog: 'confirmação diálogo excluir exclusão apagar remover descartar',
  Drawer: 'gaveta lateral',
  FileUpload: 'arquivo anexo upload foto imagem documento',
  Filter: 'filtro filtros',
  ListItem: 'lista',
  Modal: 'janela',
  Popover: 'balão flutuante',
  Quantity: 'quantidade',
  Radio: 'opção única',
  Search: 'busca pesquisa',
  Select: 'seleção dropdown combo',
  Switch: 'interruptor ligar desligar',
  TableV2: 'tabela tabelas grade',
  TextArea: 'observação comentário',
  TextField: 'campo campos input email senha cpf telefone',
  Toast: 'notificação snackbar salvo',
  ToggleButton: 'alternar alternância segmentado',
  Tooltip: 'dica',
  // Sem "código": há o de barras, o do produto… O de uso único está em SITUATIONS.
  VerificationCode: 'verificação',
  VirtualKeyboard: 'teclado',
  // Só no Flutter.
  AppBar: 'barra superior topo cabeçalho',
  Autocomplete: 'autocompletar sugestões busca',
  BottomSheet: 'folha inferior painel',
  Divider: 'divisor separador',
  NavigationBar: 'barra navegação inferior',
  NavigationDrawer: 'menu lateral gaveta navegação',
  NavigationRail: 'trilho navegação lateral',
  ProgressIndicator: 'progresso spinner',
  Slider: 'deslizante range',
  TabBar: 'aba abas tab tabs',
  TimePicker: 'hora horário',
  'Ações destrutivas': 'excluir exclusão apagar remover descartar',
  Formulários: 'cadastro cadastrar login entrar',
  'Mensagens e notificações': 'aviso avisar banner',
  'Tabelas e filtros': 'listagem',
  // Sem "não" e "nada": quase toda frase tem um ("o select não abre").
  'Vazio, carregando e erro': 'vazia vazio nenhum',
  'Fixe o Giro na sua IA': 'fixar fixo gem gems',
  'Giro e IA': 'assistente assistentes',
};

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/e-mail/g, 'email');

/** `TextField` → `text field`, para o nome do componente também casar. */
const splitName = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2');

/** As palavras do texto, sem acento e em minúsculas. */
const wordsOf = (text: string) => normalize(text).split(/[^a-z0-9]+/).filter(Boolean);

/** Começos que juntam palavras diferentes: "confi" é configurar e confirmar; "check", checkbox e checkout. Neles, 6 letras. */
const AMBIGUOUS = new Set(['confi', 'check']);

/** Terminações de plural, gênero e verbo: "avisar" e "aviso", "botão" e "botões" ficam iguais. */
const ENDINGS = ['amentos', 'imentos', 'amento', 'imento', 'acoes', 'icoes', 'acao', 'icao', 'agens', 'agem', 'ando', 'endo', 'indo', 'ados', 'adas', 'idos', 'idas', 'ado', 'ada', 'ido', 'ida', 'oes', 'ao', 'ar', 'er', 'ir', 'es', 'os', 'as', 's', 'o', 'a', 'e'];

/* ---------- Situações ---------- */

/** Quem autoriza na loja. */
const APPROVER = '(fiscal|supervisor|supervisora|gerente|lider|encarregad[oa]|responsavel)';
/** Como se paga. */
const PAYMENT = '(pix|dinheiro|debito|credito|cartao|boleto|vale|voucher)';

/** O que se soma ao item pedido: sempre dá para levar mais de um. */
const EXTRAS = '(adicionais|acompanhamentos|opcionais|complementos|ingredientes|coberturas|extras)';
/** Escolher uma lista no plural: "escolher as lojas: Centro, Norte". */
const CHOOSE_MANY = '(escolh|selecion|marc)\\w* ((os|as|seus|suas|quais) )?(?!formas|opcoes)\\w{3,}s\\b[^:]*:';
/** Uma operação da loja, que dá para desfazer. */
const OPERATION = '(compras?|vendas?|pedidos?|cupo(m|ns)|notas?|pagamentos?|carrinho|ite(m|ns)|transac(ao|oes)|operac(ao|oes)|assinaturas?|agendamentos?|reservas?)';

/**
 * O que a pessoa descreve sem dizer o nome, e a palavra que engana. Palavra por palavra,
 * "cartão, Pix ou dinheiro" acha o Card, e "código de barras" acha o VerificationCode; a frase
 * diz outra coisa. `means` é o que serve à situação e vale como chamado pelo nome; `not`, o que
 * a palavra lembra e não serve (a não ser que a tarefa diga o nome oficial dele).
 *
 * `when` lê a tarefa sem acento e em minúsculas. Manual: cada linha é um assunto, com as
 * variações dele em scripts/ai-eval/questions.ts, nunca uma frase só.
 */
const SITUATIONS: { when: RegExp[]; means?: string[]; not?: string[] }[] = [
  // Uma opção entre poucas, escritas na tarefa: "entre A e B", "tipo: A, B ou C". "Por nome, código ou
  // marca" diz como procurar, e várias de uma vez é o caso seguinte.
  {
    when: [
      /\b(escolh|selecion|defin|decid|opta)\w*|: ?[^:]+ ou /,
      /\bentre\b.+ (e|ou) |[:,] ?[^:,]+ ou /,
      new RegExp(`^(?!.*\\b(por|vari[oa]s|mais de uma?|multipl\\w+|${EXTRAS}|${CHOOSE_MANY}))`),
    ],
    means: ['Radio'],
  },
  // Escolher vários: o que se soma ao item, ou uma lista escrita no plural.
  { when: [new RegExp(`\\b(escolh|selecion|marc|mont|acrescent|personaliz)\\w*\\b.*\\b${EXTRAS}\\b|\\b${CHOOSE_MANY}`)], means: ['Checkbox'] },
  { when: [/\b(escolh|selecion|marc)\w*/, /\b(vari[oa]s|mais de uma?|multipl[oa]s)\b/], means: ['Checkbox'] },
  { when: [/\bcaixas? de selecao\b/], means: ['Checkbox'] },
  // A forma de pagamento é uma escolha única, também quando a tarefa só lista as formas. "Vendas
  // por forma de pagamento" agrupa, não escolhe.
  {
    when: [/\bpag(ar|a|ue|amento)\b/, new RegExp(`(?<!por )\\b(forma|meio|metodo|tipo|opcao) de pagamento|\\b${PAYMENT}\\b.*\\b${PAYMENT}\\b`)],
    means: ['Radio'],
  },
  { when: [/\bformas? de\b/], not: ['Forma e elevação'] },
  // O cartão de pagar, e não o Card.
  { when: [/\bcart(ao|oes)\b/, /\b(pag\w+|compras?|pix|credito|debito|dinheiro|boleto|maquininha|fidelidade)\b/], not: ['Card'] },
  // O código que a pessoa recebe e digita; "código de confirmação" não pede para confirmar nada.
  {
    when: [/\bcodigos?\b/, /\b(sms|whatsapp|verificacao|confirmacao|seguranca|autenticacao|uso unico|cheg\w+|receb\w+|envi\w+)\b/],
    means: ['VerificationCode'],
    not: ['Dialog', 'Ações destrutivas'],
  },
  // O de barras, o QR, o do produto: um código que identifica alguma coisa.
  {
    when: [/\bqr\b|\bcodigos? (do|da|de|dos|das) (?!sms|verificacao|confirmacao|seguranca|autenticacao|acesso|ativacao|uso|\d)/],
    not: ['VerificationCode'],
  },
  // Outra pessoa libera a operação: a tela para e pede a decisão (e a senha) dela.
  {
    when: [new RegExp(`\\b${APPROVER}\\b|\\b(ped|exig|solicit|precis|depend|requer)\\w*\\b.*\\b(autorizacao|liberacao|aprovacao)\\b`), /\b(senha|autoriz\w+|liber\w+|aprov\w+)\b/],
    means: ['Dialog'],
  },
  // Desfazer uma operação pede confirmação. "Pedidos cancelados" é um filtro ou um status.
  {
    when: [new RegExp(`\\b(cancel|anul|estorn|esvazi|desist|abandon)(a|e|i)r?\\b.*\\b${OPERATION}\\b`)],
    means: ['Dialog'],
  },
  // A gaveta do dinheiro, e não o Drawer.
  { when: [/\bgaveta\b/, new RegExp(`\\b(${APPROVER}|caixa|dinheiro|troco|sangria|pdv)\\b`)], not: ['Drawer'] },
  // O teclado de quem navega sem mouse, e não o da tela.
  { when: [/\b(pelo|por|com o|via) teclado\b|\batalhos? (de|do) teclado\b/], means: ['Acessibilidade'], not: ['VirtualKeyboard', 'Navegação'] },
  // Quem digita numa tela de toque não tem teclado. A quantidade se ajusta sem digitar.
  {
    when: [
      /\b(digit|preench|escrev|inform)\w*\b(?! (a quantidade|[oa]s? clientes?)\b)|\bcampo\b/,
      /\b(touch|touchscreen|toque|totem|totens|tablets?|quiosque|autoatendimento|self checkout)\b/,
    ],
    means: ['VirtualKeyboard', 'TextField'],
  },
  // O aviso rápido e o de que algo deu certo passam; o que não deu certo e o que ainda vai acontecer, não.
  {
    when: [
      new RegExp(
        '\\b(mensagem|aviso|notificacao|confirmacao|alerta) rapid[oa]\\b' +
          '|\\b(avis\\w+|notific\\w+|mensagem|alert\\w+|confirmacao|(mostrar|dizer) que)\\b.*\\b(entrou|' +
          '(adicion|salv|envi|cadastr|atualiz|finaliz|copi|registr|alter|cri)ad[oa]|(conclu|remov|exclu|inclu)id[oa]|(foi|foram) \\w+[aio]d[oa]s?)\\b',
      ),
      /^(?!.*\b(nao|erros?|falh\w+|sera|serao|vai|antes)\b)/,
    ],
    means: ['Toast'],
    not: ['Callout', 'Dialog', 'Menu', 'Ações destrutivas'],
  },
  // A mensagem que sai sozinha é o Toast; a que fica na página, o Callout.
  {
    when: [/\b(some|somem|sumir|suma|desaparec\w+|fech\w+|temporari\w+)\b/, /\b(aviso|avisos|mensage\w+|notificac\w+|alertas?)\b/, /\b(sozinh\w+|automatic\w+|segundos?|depois|rapid\w+|temporari\w+)\b/],
    means: ['Toast'],
    not: ['Callout'],
  },
  // A lista ou a tela sem nada para mostrar.
  {
    when: [/\bnao (ha|houver|existir\w*|tiver|encontr\w+|retorn\w+)\b|\bsem (nenhum\w*|resultados?|registros?|dados|conteudo|pedidos?|vendas?|produtos?|clientes?)\b/],
    means: ['Vazio, carregando e erro'],
  },
];

/** As situações da tarefa, somadas: os títulos que servem e os que só a palavra lembra. */
function readSituations(task: string) {
  const text = normalize(task).replace(/[^a-z0-9:,]+/g, ' ');
  const found = SITUATIONS.filter((situation) => situation.when.every((pattern) => pattern.test(text)));
  return {
    means: new Set(found.flatMap((situation) => situation.means ?? [])),
    not: new Set(found.flatMap((situation) => situation.not ?? [])),
  };
}

/** Radical simples: sem a terminação, as primeiras 5 letras. */
const stem = (word: string) => {
  let base = word;
  if (base.length > 4 && base.endsWith('ais')) base = `${base.slice(0, -3)}al`;
  else {
    const ending = ENDINGS.find((end) => base.endsWith(end) && base.length - end.length >= 3);
    if (ending) base = base.slice(0, -ending.length);
  }
  return base.slice(0, AMBIGUOUS.has(base.slice(0, 5)) ? 6 : 5);
};

const stems = (text: string) => wordsOf(text).filter((word) => word.length >= 3 && !STOPWORDS.has(word)).map(stem);

/** Monta as entradas do índice para a leitura. */
export function intentEntries(index: {
  pages: { title: string; description: string; group: string; markdown: string; components?: string[] }[];
  components: { name: string; summary: string; markdown: string; props?: AiProp[]; flutter?: AiIndexEntry['flutter'] }[];
  flutter?: { name: string; widget: string; status: string; flutterOnly?: boolean; summary?: string; markdown: string }[];
  tokens?: { name: string; description?: string }[];
  files?: { tokens: string };
}): AiIndexEntry[] {
  return [
    // Os que só existem no Flutter: entram com a página do Flutter e só valem lá (readTask).
    ...(index.flutter ?? [])
      .filter((component) => component.flutterOnly)
      .map((component) => ({
        title: component.name,
        names: `${splitName(component.name)} ${splitName(component.widget)} ${ALSO_KNOWN_AS[component.name] ?? ''}`,
        text: component.summary ?? '',
        markdown: component.markdown,
        kind: 'component' as const,
        props: [],
        flutter: { status: component.status as NonNullable<AiIndexEntry['flutter']>['status'], widget: component.widget, markdown: component.markdown },
        flutterOnly: true,
      })),
    ...index.components.map((component) => ({
      title: component.name,
      names: `${splitName(component.name)} ${ALSO_KNOWN_AS[component.name] ?? ''}`,
      text: component.summary,
      markdown: component.markdown,
      kind: 'component' as const,
      props: (component.props ?? []).filter((prop) => !prop.deprecated),
      flutter: component.flutter,
    })),
    // Os contratos de tokens repetem os componentes; ficam de fora da leitura.
    ...index.pages
      .filter((page) => page.group !== 'Tokens de componente')
      .map((page) => ({
        title: page.title,
        names: `${page.title} ${ALSO_KNOWN_AS[page.title] ?? ''}`,
        text: page.description,
        markdown: page.markdown,
        kind: 'page' as const,
        group: page.group,
        related: page.components ?? [],
      })),
    ...(index.tokens ?? []).map((token) => ({
      title: token.name,
      names: token.name.replace(/^--/, '').replace(/-/g, ' '),
      text: token.description ?? '',
      markdown: index.files?.tokens ?? '/ai/tokens.md',
      kind: 'token' as const,
    })),
  ];
}

/** Pontos de quem a tarefa chama pelo nome (ver `score`). */
const NAMED = 3;

/** Cada componente e diretriz com os pontos que a tarefa dá a ele, pelas palavras e pela situação, do maior ao menor. */
function score(task: string, entries: AiIndexEntry[]) {
  const words = new Set(stems(task));
  // O nome oficial escrito como é ("TextField", "Dialog") vale mais que um apelido.
  const said = new Set(wordsOf(task));
  const { means, not } = readSituations(task);
  if (!words.size && !means.size) return [];
  return entries
    .filter((entry) => entry.kind !== 'token')
    .map((entry) => {
      const official = entry.kind === 'component' && said.has(normalize(entry.title));
      if (not.has(entry.title) && !official) return { entry, score: 0 };
      const title = new Set(stems(entry.names));
      const text = new Set(stems(entry.text));
      let points = (official ? NAMED : 0) + (means.has(entry.title) ? NAMED : 0);
      for (const word of words) points += title.has(word) ? NAMED : text.has(word) ? 1 : 0;
      return { entry, score: points };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
}

/** Componentes que uma diretriz traz para o foco: os dois que ela mais cita. */
const RELATED_PER_PAGE = 2;
/**
 * Diretrizes que não trazem componentes: os que elas citam são alternativas (Toast ou Callout),
 * e a tarefa diz qual é.
 */
const ALTERNATIVES = new Set(['Mensagens e notificações', 'Vazio, carregando e erro']);
/** O que só aparece de passagem (uma palavra no resumo) não entra no foco. */
const MIN_SCORE = 1.5;
/**
 * As páginas que a tarefa chama pelo nome ("inclua acessibilidade e usabilidade")
 * entram todas, até este número; o limite de `limits.pages` vale para as que ela só deduz.
 * Não valem as de Giro e IA: falam de usar o Giro, não de interface ("envio de arquivo" não
 * pede Arquivos para IA).
 */
const NAMED_PAGES_MAX = 4;

/**
 * Os componentes e as diretrizes que mais se aplicam à tarefa.
 *
 * O mapa de relações, que o build gera do texto das páginas (integrations/ai-context.mjs),
 * completa a leitura: a diretriz chamada pelo nome traz os componentes que mais cita, com
 * metade dos pontos dela, e eles disputam o foco com os achados direto ("listagem" acha Tabelas
 * e filtros, que traz TableV2). O componente chamado pelo nome traz o padrão em que é o mais
 * citado ("confirmação" acha Dialog, que traz Ações destrutivas). O que foi puxado não puxa
 * mais nada: assim uma palavra de passagem não enche o foco.
 */
export function readIntent(task: string, entries: AiIndexEntry[], limits = { components: 4, pages: 2 }): AiFocus[] {
  const scored = score(task, entries);
  const points = new Map(scored.map((item) => [item.entry, item.score]));
  const component = (name: string) => entries.find((entry) => entry.kind === 'component' && entry.title === name);
  /**
   * Os que vêm de uma diretriz confirmada, a que traz também um componente que a tarefa pede por
   * conta própria (chamado pelo nome e com pelo menos metade dos pontos do melhor): fazem parte
   * do padrão dela. "Login com e-mail e senha" acha o TextField, e Formulários, que o traz, traz
   * também o Button. "Contador de notificações no sino" acha o Badge; o Toast, de passagem pela
   * palavra "notificações", não confirma Mensagens e notificações.
   */
  const pulled = new Set<AiIndexEntry>();
  const top = scored.find((item) => item.entry.kind === 'component')?.score ?? 0;
  const asked = (entry: AiIndexEntry) => (points.get(entry) ?? 0) >= Math.max(NAMED, top / 2);
  const namedPages = scored
    .filter((item) => item.entry.kind === 'page' && item.score >= NAMED && !ALTERNATIVES.has(item.entry.title))
    .map((page) => {
      const related = (page.entry.related ?? [])
        .slice(0, RELATED_PER_PAGE)
        .map(component)
        .filter((entry): entry is AiIndexEntry => Boolean(entry));
      return { page, related, confirmed: related.some(asked) };
    });
  for (const { page, related, confirmed } of namedPages) {
    for (const entry of related) {
      if (confirmed) pulled.add(entry);
      if (page.score / 2 > (points.get(entry) ?? 0)) points.set(entry, page.score / 2);
    }
  }
  const ranked = [...points].map(([entry, value]) => ({ entry, score: value })).sort((a, b) => b.score - a.score);
  // Fica o que pontua pelo menos metade do melhor achado do mesmo tipo, e o que uma diretriz
  // confirmada trouxe.
  const pick = (kind: AiIndexEntry['kind'], limit: number) => {
    const ofKind = ranked.filter((item) => item.entry.kind === kind);
    const floor = Math.max((ofKind[0]?.score ?? 0) / 2, MIN_SCORE);
    const named = (item: { entry: AiIndexEntry; score: number }) =>
      kind === 'page' && item.score >= NAMED && item.entry.group !== AI_HUB_TITLE;
    return ofKind
      .filter((item) => item.score >= floor || named(item) || (pulled.has(item.entry) && item.score >= MIN_SCORE))
      .slice(0, limit);
  };
  const components = pick('component', limits.components);
  const namedUi = scored.filter(({ entry, score: value }) => entry.kind === 'page' && value >= NAMED && entry.group !== AI_HUB_TITLE).length;
  const pageLimit = Math.max(limits.pages, Math.min(NAMED_PAGES_MAX, namedUi));
  const pages = pick('page', pageLimit).map((item) => item.entry);
  const patterns = entries.filter((entry) => entry.group === 'Padrões');
  for (const item of components.filter((found) => found.score >= NAMED)) {
    if (pages.length >= limits.pages) break;
    // Um padrão que já veio e fala do componente basta.
    if (pages.some((page) => patterns.includes(page) && page.related?.includes(item.entry.title))) continue;
    const pattern = patterns.find((page) => page.related?.[0] === item.entry.title);
    if (pattern && !pages.includes(pattern)) pages.push(pattern);
  }
  return [...components.map((item) => item.entry), ...pages].map((entry) => ({ title: entry.title, markdown: entry.markdown }));
}

/** O componente de que a tarefa fala: o mais pontuado, se foi chamado pelo nome. */
const mainComponent = (task: string, entries: AiIndexEntry[]) => {
  const top = score(task, entries).find((item) => item.entry.kind === 'component');
  return top && top.score >= NAMED ? top.entry : undefined;
};

/* ---------- O que o Giro não tem ---------- */

/**
 * O que as pessoas pedem e o Giro não tem. Manual, mas se confere sozinho: quando um
 * componente com um dos `names` entra no índice, o aviso some. `page` é a diretriz do Giro
 * que cobre o assunto, quando há uma (abas → Navegação, gráfico → Visualização de dados).
 * `words` pode ter mais de uma palavra ("codigo de barras"); `when` lê a frase, quando a palavra
 * sozinha serve a outra coisa ("leitor de tela").
 */
export const GAPS: { label: string; words: string[]; when?: RegExp; names: string[]; page?: string }[] = [
  { label: 'abas', words: ['aba', 'abas', 'tab', 'tabs'], names: ['Tabs', 'Tab', 'TabBar'], page: 'Navegação' },
  { label: 'acordeão', words: ['acordeao', 'accordion', 'sanfona'], names: ['Accordion'] },
  { label: 'carrossel', words: ['carrossel', 'carousel'], names: ['Carousel'] },
  { label: 'etapas', words: ['stepper', 'etapa', 'etapas', 'wizard'], names: ['Stepper', 'Steps'], page: 'Navegação' },
  { label: 'controle deslizante', words: ['slider', 'deslizante', 'range'], names: ['Slider'] },
  { label: 'barra de progresso', words: ['progresso', 'progress'], names: ['Progress', 'ProgressBar', 'ProgressIndicator'] },
  { label: 'trilha de navegação', words: ['breadcrumb', 'breadcrumbs', 'migalhas'], names: ['Breadcrumb'], page: 'Navegação' },
  { label: 'árvore', words: ['arvore', 'tree', 'treeview'], names: ['Tree', 'TreeView'] },
  { label: 'linha do tempo', words: ['timeline'], names: ['Timeline'] },
  {
    label: 'componente de gráfico',
    words: ['grafico', 'graficos', 'chart', 'charts'],
    names: ['Chart'],
    page: 'Visualização de dados',
  },
  { label: 'QR code', words: ['qr', 'qrcode', 'qrcodes'], names: ['QRCode', 'QrCode'] },
  {
    label: 'leitor de código de barras',
    words: ['codigo de barras', 'codigos de barras', 'barcode', 'bipar', 'leitor de codigo'],
    // O scanner, a pistola e o leitor da loja; não o de documento, de tela, de cartão nem o QR.
    when: /^(?!.*\b(documentos?|fotos?|imagens?|qr|tela|cart(ao|oes)|biometri\w+)\b).*\b(scanner|e?scane\w+|pistola|leitor optico|leitor d[eo] (caixa|pdv|checkout)|(pass|aproxim|ler)\w*\b.*\bleitor)\b/,
    names: ['BarcodeScanner', 'BarcodeReader', 'Scanner'],
  },
];

const words = (text: string) => new Set(wordsOf(text));

/** O que a tarefa pede e não existe no Giro (conferido nos componentes do índice). */
export function readGaps(task: string, entries: AiIndexEntry[]) {
  const said = ` ${wordsOf(task).join(' ')} `;
  const names = new Set(entries.filter((entry) => entry.kind === 'component').map((entry) => entry.title));
  return GAPS.filter((gap) => (gap.words.some((word) => said.includes(` ${word} `)) || gap.when?.test(said.trim())) && !gap.names.some((name) => names.has(name))).map(
    (gap) => ({ label: gap.label, page: entries.find((entry) => entry.kind === 'page' && entry.title === gap.page) }),
  );
}

/* ---------- Tokens ---------- */

/**
 * O nome dos tokens é em inglês (`--color-text-alert`); a pergunta, em português. Cada linha
 * leva palavras da pergunta às partes do nome. Manual: a descrição do token também conta,
 * com peso menor, então um token sem linha aqui ainda é encontrado.
 */
const TOKEN_TERMS: [string, string][] = [
  ['cor cores', 'color'],
  ['fundo fundos', 'background'],
  ['superficie', 'surface'],
  ['texto textos', 'text'],
  ['icone icones', 'icon'],
  ['borda bordas contorno', 'border'],
  ['sombra sombras elevacao', 'shadow'],
  ['raio arredondamento canto cantos', 'radius'],
  ['espaco espacamento margem distancia', 'space'],
  ['foco', 'focus'],
  ['anel', 'ring'],
  ['erro alerta perigo', 'alert'],
  ['sucesso', 'success'],
  ['marca', 'brand'],
  ['primario principal', 'primary'],
  ['secundario', 'secondary'],
  ['desabilitado desativado', 'disabled'],
  ['redondo arredondado', 'round full'],
  ['circular circulo', 'round'],
  ['totalmente pilula', 'full'],
  ['escurecimento', 'scrim'],
  ['opacidade transparencia', 'opacity'],
  ['espessura', 'width'],
  ['fonte tipografia letra', 'font'],
  ['tamanho', 'size'],
  ['peso negrito', 'weight'],
  ['movimento animacao', 'motion'],
  ['duracao', 'duration'],
  ['interativo clicavel', 'interactive'],
  ['invertido', 'inverse'],
  ['suave', 'subtle'],
  ['titulo', 'title heading'],
  ['pressionado', 'pressed'],
  ['interno', 'inset'],
  ['empilhado', 'stack'],
];

// Duas palavras com o mesmo radical ("interno" e "interativo") somam as partes: uma não apaga a outra.
const TOKEN_PARTS = new Map<string, string[]>();
for (const [portuguese, parts] of TOKEN_TERMS) {
  for (const word of portuguese.split(' ')) {
    const key = stem(word);
    TOKEN_PARTS.set(key, [...new Set([...(TOKEN_PARTS.get(key) ?? []), ...parts.split(' ')])]);
  }
}

/** As partes que o contrato de tokens de cada componente já define (fundo, texto, borda…). */
const CONTRACT_PARTS = new Set(['color', 'background', 'surface', 'text', 'icon', 'border']);

/** Palavras que fazem da tarefa uma pergunta sobre token. */
const TOKEN_ASK = new Set(
  'cor cores token tokens sombra sombras raio raios espaco espacamento margem opacidade espessura arredondamento duracao fonte'.split(' '),
);

/** A página de Fundamentos de cada família de token: a resposta leva a ela. */
const TOKEN_PAGES: Record<string, string> = {
  color: 'Cores',
  shadow: 'Forma e elevação',
  radius: 'Forma e elevação',
  border: 'Forma e elevação',
  opacity: 'Forma e elevação',
  space: 'Espaçamento e tamanho',
  font: 'Tipografia',
  motion: 'Movimento',
};

/** O token que a pergunta pede, pelo papel ("cor do texto de erro" → `--color-text-alert`). */
export function readTokens(task: string, entries: AiIndexEntry[], { described = false } = {}) {
  if (![...words(task)].some((word) => TOKEN_ASK.has(word))) return [];
  const asked = stems(task);
  const scored = entries
    .filter((entry) => entry.kind === 'token')
    .map((entry) => {
      const parts = new Set(entry.names.split(' '));
      const text = new Set(stems(entry.text));
      let points = 0;
      let inText = 0;
      let specific = false;
      for (const word of asked) {
        const mapped = TOKEN_PARTS.get(word) ?? [];
        const named = mapped.some((part) => parts.has(part)) || parts.has(word);
        if (mapped.some((part) => parts.has(part) && !CONTRACT_PARTS.has(part))) specific = true;
        // Só o assunto conta ("modal"), não os termos de token ("fundo", "cor").
        if (!named && text.has(word) && !TOKEN_PARTS.has(word) && !TOKEN_ASK.has(word)) inText += 1;
        points += named ? 3 : text.has(word) ? 1 : 0;
      }
      // Cada parte do nome que a pergunta não pediu pesa um pouco: `--color-text-alert` ganha de
      // `--color-text-on-alert` em "cor do texto de erro".
      return { entry, score: points - parts.size / 10, inText, specific };
    })
    // `described`: a tarefa cita um componente. Vale o token cuja descrição fala do assunto
    // ("sombra de um modal") ou pedido por um termo próprio ("escurecimento" → scrim). Só cor,
    // fundo, texto ou borda não: isso o contrato do componente responde ("fundo do botão").
    .filter((item) => item.score > 0 && (!described || item.inText > 0 || item.specific))
    // No empate, o `-default` e o nome mais curto: o token de uso geral.
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(b.entry.title.endsWith('-default')) - Number(a.entry.title.endsWith('-default')) ||
        a.entry.title.length - b.entry.title.length,
    );
  const best = scored[0]?.score ?? 0;
  // A família sozinha não basta: "cor" não diz qual.
  if (best < 3.5) return [];
  // Empatou com o `-default`: ele é a resposta. Sem ele, os dois que empataram.
  const tied = scored.filter((item) => item.score === best);
  return tied
    .slice(0, tied[0].entry.title.endsWith('-default') ? 1 : 2)
    .map((item) => {
      const family = Object.keys(TOKEN_PAGES).find((part) => item.entry.title.startsWith(`--${part}-`));
      const page = entries.find((entry) => entry.kind === 'page' && entry.title === (family && TOKEN_PAGES[family]));
      return { name: item.entry.title, description: item.entry.text, page: page && { title: page.title, markdown: page.markdown } };
    });
}

/* ---------- Props ---------- */

/** Palavras da pergunta e as partes do nome da prop (em inglês). A descrição também conta. */
const PROP_TERMS: [string, string][] = [
  ['abrir abro abre aberto', 'show open is visible'],
  ['fechar fecho fecha', 'close'],
  ['clicar clicando clique', 'click'],
  ['fora', 'overlay'],
  ['carregando carregamento', 'loading'],
  ['erro', 'error'],
  ['desabilitar desabilitado desativar', 'disabled'],
  ['obrigatorio', 'required'],
  ['busca buscar pesquisa', 'search'],
  ['rotulo', 'label'],
  ['ajuda', 'helper'],
  ['varios varias multipla', 'multiple'],
  ['icone', 'icon'],
  ['tamanho', 'size scale'],
  ['largura', 'width'],
  ['titulo', 'title'],
];

const PROP_PARTS = new Map(PROP_TERMS.flatMap(([portuguese, parts]) => portuguese.split(' ').map((word) => [stem(word), parts.split(' ')] as const)));

/** A pergunta termina em "?" ou começa como uma ("como…", "tem…", "existe…"). */
const isQuestion = (task: string) => /\?\s*$/.test(task) || /^\s*(como|tem|existe|qual|quais|posso|da para|dá para|é possível)\b/i.test(task);

/** A prop que a pergunta pede, no componente de que ela fala ("botão carregando" → `loading`). */
export function readProps(task: string, component: AiIndexEntry) {
  const own = new Set(stems(component.names));
  const asked = wordsOf(task)
    .filter((word) => word.length >= 3 && !STOPWORDS.has(word) && !ASKING.has(word))
    .map(stem)
    .filter((word) => !own.has(word) && word !== stem(normalize(component.title)));
  if (!asked.length) return [];
  const scored = (component.props ?? [])
    .map((prop) => {
      const parts = new Set(wordsOf(splitName(prop.name)));
      const text = new Set(stems(prop.description));
      let points = 0;
      for (const word of asked) {
        const mapped = PROP_PARTS.get(word) ?? [];
        points += (mapped.some((part) => parts.has(part)) ? 3 : 0) + (text.has(word) ? 1 : 0);
      }
      return { prop, score: points };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.prop.name.length - b.prop.name.length);
  const best = scored[0]?.score ?? 0;
  return scored
    .filter((item) => item.score === best)
    .slice(0, 2)
    .map((item) => ({ component: component.title, ...item.prop }));
}

/* ---------- Respostas diretas ---------- */

export type AiFact =
  | { id: string; kind: 'flutter'; component: string; status: NonNullable<AiIndexEntry['flutter']>['status']; widget?: string; href: string }
  | { id: string; kind: 'changelog'; href: string };

/** Palavras de quem quer saber o que mudou. */
const CHANGES = new Set(['mudou', 'mudaram', 'changelog']);
/**
 * Palavras que também são assunto de tarefa ("formulário de lançamento de notas"): só valem
 * junto com o Giro ou a versão.
 */
const CHANGES_WEAK = new Set(['mudanca', 'mudancas', 'novidade', 'novidades', 'lancamento', 'atualizacao']);
const ABOUT_GIRO = new Set(['giro', 'versao', 'versoes']);

/** Fatos que a pergunta pede: a situação de um componente no Flutter, onde está o que mudou. */
export function readFacts(task: string, main: AiIndexEntry | undefined): AiFact[] {
  const said = words(task);
  const facts: AiFact[] = [];
  if (said.has('flutter') && main?.flutter) {
    facts.push({
      id: `flutter:${main.title}:${main.flutter.status}`,
      kind: 'flutter',
      component: main.title,
      status: main.flutter.status,
      widget: main.flutter.widget,
      href: HUB.components,
    });
  }
  const asksChanges =
    [...said].some((word) => CHANGES.has(word)) ||
    ([...said].some((word) => CHANGES_WEAK.has(word)) && [...said].some((word) => ABOUT_GIRO.has(word)));
  if (asksChanges) facts.push({ id: 'changelog', kind: 'changelog', href: HUB.changelog });
  return facts;
}

/* ---------- A IA que a pessoa usa ---------- */

/** As IAs pelo nome e o modo que serve a cada uma: quem não abre links recebe o texto. */
export const ASSISTANTS: { name: string; words: string[]; mode: AiMode }[] = [
  { name: 'Copilot', words: ['copilot'], mode: 'text' },
  { name: 'Adapta', words: ['adapta'], mode: 'text' },
  { name: 'ChatGPT', words: ['chatgpt', 'gpt'], mode: 'link' },
  { name: 'Claude', words: ['claude'], mode: 'link' },
  { name: 'Gemini', words: ['gemini'], mode: 'link' },
];

/** A IA citada na tarefa ("vou usar no Copilot"), se houver. */
export function readAssistant(task: string) {
  const said = words(task);
  return ASSISTANTS.find((assistant) => assistant.words.some((word) => said.has(word)));
}

/* ---------- A página aberta ---------- */

/** Grupos de página que viram contexto da tarefa: quem está nelas está estudando o assunto. */
const CONTEXT_GROUPS = ['Estilos', 'Temas e tokens', 'Diretrizes', 'Padrões'];

/** A página aberta, se ela é uma diretriz, um padrão ou um estilo do índice. */
export const readContext = (markdown: string | undefined, entries: AiIndexEntry[]) =>
  entries.find((entry) => entry.kind === 'page' && entry.markdown === markdown && CONTEXT_GROUPS.includes(entry.group ?? ''));

/* ---------- Código colado ---------- */

/**
 * A tarefa é código (a pessoa colou o que a IA gerou)? Tags com maiúscula, import/export,
 * linhas que terminam em `;`, `{` ou `}`, ou um widget do Flutter (`Padding(`, `EdgeInsets`):
 * uma frase em português não faz isso.
 */
export const looksLikeCode = (text: string) =>
  /<[A-Z]\w*[\s/>]|^\s*(import|export|const|function|return|class|@override)\b|[;{}]\s*$|\b(EdgeInsets|BuildContext|MaterialApp)\b|^\s*[A-Z]\w*(\.\w+)?\($/m.test(text);

/* ---------- A leitura inteira ---------- */

export interface AiReading {
  /** Componentes e diretrizes que vão para a IA. */
  focus: AiFocus[];
  /** O que a tarefa pede e o Giro não tem. */
  gaps: ReturnType<typeof readGaps>;
  /** Respostas diretas: o token, a prop, os fatos. */
  tokens: ReturnType<typeof readTokens>;
  props: ReturnType<typeof readProps>;
  facts: AiFact[];
}

/**
 * Tudo o que ela tira de uma tarefa escrita: o foco (componentes e diretrizes, com a página
 * aberta e as diretrizes das lacunas), o que o Giro não tem e as respostas diretas. O console
 * e a avaliação (scripts/ai-eval.ts) usam esta função, então a nota mede o que a pessoa vê.
 */
export function readTask(task: string, entries: AiIndexEntry[], context?: AiIndexEntry, platform?: Platform): AiReading {
  // O que só existe no Flutter só vale numa tarefa em Flutter: no React, "abas" é lacuna.
  if ((platformOf(task) ?? platform) !== 'flutter') entries = entries.filter((entry) => !entry.flutterOnly);
  const gaps = readGaps(task, entries);
  const main = mainComponent(task, entries);
  // "A cor de fundo do botão" é do Button: a página dele traz o contrato de tokens, e um token
  // geral (`--color-background-default`) responderia errado. Com um componente citado pelo nome
  // ou pelo apelido inteiro, só vale o token que fala dele. Pelo radical não: "texto" lembra a
  // TextArea, mas "cor do texto de erro" pede um token.
  const said = words(task);
  const called = main && [...wordsOf(main.title), ...wordsOf(ALSO_KNOWN_AS[main.title] ?? '')].some((word) => said.has(word));
  const tokens = readTokens(task, entries, { described: Boolean(called) });
  const props = main && !tokens.length && isQuestion(task) ? readProps(task, main) : [];
  const facts = readFacts(task, main);
  let focus = readIntent(task, entries);
  // Uma pergunta direta responde e leva só o que a explica: a página do componente ou nada
  // além da resposta (o token já leva à página da família dele).
  const only = (entry?: AiIndexEntry) => (entry ? [{ title: entry.title, markdown: entry.markdown }] : []);
  if (tokens.length) focus = [];
  // "Tem Button no Flutter?" pergunta de um componente; "tela de login em Flutter" é uma tarefa,
  // com todos os componentes dela (cada um diz o widget, abaixo).
  else if (main && (props.length || (isQuestion(task) && facts.some((fact) => fact.kind === 'flutter')))) focus = only(main);
  else if (facts.length && !main) focus = [];
  // Cita a IA e não pede nada do Giro ("como uso o Giro no Copilot?"): o guia de fixar.
  const answered = tokens.length + props.length + facts.length > 0;
  const pin =
    !focus.length && !gaps.length && !answered && readAssistant(task) ? entries.find((entry) => entry.markdown === `${PIN_PAGE}.md`) : undefined;
  if (task.trim()) {
    for (const entry of [...gaps.map((gap) => gap.page), context, pin]) {
      if (entry && !focus.some((item) => item.markdown === entry.markdown)) focus.push({ title: entry.title, markdown: entry.markdown });
    }
  }
  // No Flutter (citado ou lembrado), cada componente do foco diz o widget que serve e leva a
  // página dele no Flutter, quando existe. Sem ela, fica a do React.
  if ((platformOf(task) ?? platform) === 'flutter') {
    for (const item of focus) {
      const entry = entries.find((candidate) => candidate.kind === 'component' && candidate.markdown === item.markdown);
      if (entry?.flutter?.markdown) item.markdown = entry.flutter.markdown;
      if (!entry?.flutter || facts.some((fact) => fact.kind === 'flutter' && fact.component === entry.title)) continue;
      facts.push({
        id: `flutter:${entry.title}:${entry.flutter.status}`,
        kind: 'flutter',
        component: entry.title,
        status: entry.flutter.status,
        widget: entry.flutter.widget,
        href: HUB.components,
      });
    }
  }
  return { focus, gaps, tokens, props, facts };
}

/* ---------- A plataforma ---------- */

export type Platform = 'react' | 'flutter';

/** A plataforma citada na tarefa ("no Flutter", "em React"), se houver. */
export function platformOf(task: string): Platform | undefined {
  const said = words(task);
  // "Widget" sozinho não: na web também se diz "widget de busca".
  if (['flutter', 'dart'].some((word) => said.has(word))) return 'flutter';
  if (['react', 'tsx', 'jsx', 'nextjs'].some((word) => said.has(word))) return 'react';
  return undefined;
}

/** Mesmo nome na resposta e no texto: o widget do Flutter por situação. */
const FLUTTER_LINE: Record<NonNullable<AiIndexEntry['flutter']>['status'], (component: string, widget?: string) => string> = {
  giro: (component, widget) => `${component} no Flutter: ${widget}, do pacote flutter_giro.`,
  theme: (component, widget) => `${component} no Flutter: ${widget} do Material, com o tema do Giro.`,
  material: (component, widget) => `${component} no Flutter: o Giro ainda não tem; use ${widget} do Material, sem o visual do Giro.`,
  missing: (component) => `${component} no Flutter: ainda não existe. Não crie um widget com nome do Giro.`,
};

/** As respostas diretas em texto, para irem junto no pedido à IA (ai/ai-prompt.ts). */
export function answerLines({ tokens, props, facts }: Pick<AiReading, 'tokens' | 'props' | 'facts'>, site = '') {
  return [
    ...tokens.map((token) => `Token ${token.name}${token.description ? `: ${token.description}` : '.'}`),
    ...props.map((prop) => `Prop ${prop.name} do ${prop.component}: ${prop.description}`),
    ...facts.map((fact) =>
      fact.kind === 'flutter' ? FLUTTER_LINE[fact.status](fact.component, fact.widget) : `O que mudou em cada versão: ${site}${fact.href}`,
    ),
  ];
}

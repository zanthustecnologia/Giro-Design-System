/**
 * Os segredos da personalidade: reações escondidas, para quem usa o Hub descobrir sem querer.
 *
 * Esta é a lista que roda no navegador: só o id, onde vale, o que ela faz e de quanto em quanto
 * tempo. Os nomes e os gatilhos escritos ficam em persona-secrets-studio.ts, que só o estúdio
 * lê. Nada daqui vai para a documentação do Hub, o /llms.txt ou os /ai/*.md: por isso as respostas
 * às palavras secretas estão neste arquivo (secretReply), e não com as falas dela.
 */
import { useEffect, type MutableRefObject } from 'react';

import type { PersonaAct } from './Persona';

/** Onde ela está: no canto (o botão), no console ou em destaque numa página (recepção). */
export type SecretPlace = 'corner' | 'console' | 'reception';

/** Um passo do que ela faz: o ato e, se ele pede, o lado, a direção ou a variação. */
export interface PersonaCue {
  act: PersonaAct;
  /** -1 esquerda, 1 direita. */
  side?: number;
  /** Para onde olhar, de -1 a 1. */
  x?: number;
  y?: number;
  variant?: 'big' | 'catch' | 'snore';
}

export interface Secret {
  where: SecretPlace[];
  cues: PersonaCue[];
  /** Entra no sorteio dos atos sozinha, com peso baixo; no máximo um raro por sessão. */
  rare?: boolean;
  /** Intervalo mínimo entre dois disparos (ms). O padrão é SECRET_COOLDOWN. */
  cooldown?: number;
}

/** Cada segredo dispara no máximo uma vez neste intervalo (ms). */
export const SECRET_COOLDOWN = 30_000;
/** As palavras são uma conversa: repetir pouco depois também vale. */
const WORD_COOLDOWN = 5_000;

const cue = (act: PersonaAct, extra: Omit<PersonaCue, 'act'> = {}): PersonaCue => ({ act, ...extra });

/** O nome dela (decidido em 08/12/2026). Escrito no console, ela fica tímida. */
export const PERSONA_NAME = 'Chu';

/** A lista. A ordem é a do estúdio. */
export const SECRETS = {
  // Palavras no campo da tarefa, no console.
  alo: { where: ['console'], cues: [cue('phone')], cooldown: WORD_COOLDOWN },
  oi: { where: ['console'], cues: [cue('copied'), cue('cheer')], cooldown: WORD_COOLDOWN },
  nome: { where: ['console'], cues: [cue('shy')], cooldown: WORD_COOLDOWN },
  obrigado: { where: ['console'], cues: [cue('cheer')], cooldown: WORD_COOLDOWN },
  tchau: { where: ['console'], cues: [cue('copied'), cue('doze')], cooldown: WORD_COOLDOWN },
  giro: { where: ['console'], cues: [cue('spinring')], cooldown: WORD_COOLDOWN },
  risada: { where: ['console'], cues: [cue('laugh')], cooldown: WORD_COOLDOWN },
  danca: { where: ['console'], cues: [cue('dance')], cooldown: WORD_COOLDOWN },
  saudacao: { where: ['console'], cues: [cue('glad'), cue('cheer')], cooldown: WORD_COOLDOWN },
  atchim: { where: ['console'], cues: [cue('sneeze')], cooldown: WORD_COOLDOWN },
  enter3: { where: ['console'], cues: [cue('stomp')] },
  // Gestos com ela. Segurar, puxar e a rodinha são manipulação direta: sem intervalo.
  cliques: { where: ['reception'], cues: [cue('faint'), cue('sneeze')] },
  segurar: { where: ['reception'], cues: [cue('squish')], cooldown: 0 },
  puxar: { where: ['reception'], cues: [cue('sling')], cooldown: 0 },
  carinho: { where: ['corner', 'reception'], cues: [cue('pet')] },
  cocegas: { where: ['corner', 'reception'], cues: [cue('laugh')] },
  volta: { where: ['reception'], cues: [cue('dizzy')] },
  costas: { where: ['corner', 'reception'], cues: [cue('turn')] },
  rodinha: { where: ['corner', 'reception'], cues: [cue('spinring')], cooldown: 0 },
  vesga: { where: ['corner', 'reception'], cues: [cue('cross')] },
  // No Hub. A cor do token copiado pinta ela inteira (Persona.tsx).
  // Cada cópia é um gesto da pessoa: ela fica da cor de cada token copiado, sem intervalo.
  cor: { where: ['corner'], cues: [cue('copied')], cooldown: 0 },
  componentes: { where: ['corner', 'console'], cues: [cue('party')] },
  estreita: { where: ['corner', 'console'], cues: [cue('squeeze')] },
  'duas-janelas': { where: ['corner', 'console'], cues: [cue('cheer')] },
  recarregar: { where: ['corner'], cues: [cue('dizzy')] },
  // Teclado, com o foco fora dos campos de texto. Com o console aberto, quem reage é ela lá.
  konami: { where: ['corner', 'console'], cues: [cue('twirl'), cue('party', { variant: 'big' })] },
  capslock: { where: ['corner', 'console'], cues: [cue('startle')] },
  desfazer: { where: ['corner', 'console'], cues: [cue('rewind')] },
  setas: { where: ['corner', 'console'], cues: [cue('glance')] },
  tab: { where: ['corner', 'console'], cues: [cue('glance')] },
  // Tela e tema.
  escuro: { where: ['corner'], cues: [cue('doze')] },
  'tela-cheia': { where: ['corner', 'console'], cues: [cue('stretch')] },
  festa: { where: ['corner'], cues: [cue('party')] },
  // Tempo e humor: pela hora local, mudam os pesos dos atos dela (moodOf). Os passos aqui são
  // o que o estúdio mostra. O calendário solta fogos uma vez, na primeira aparição do Ano Novo.
  madrugada: { where: ['corner', 'reception'], cues: [cue('nodoff')] },
  sexta: { where: ['corner', 'reception'], cues: [cue('hum')] },
  calendario: { where: ['corner', 'reception'], cues: [cue('party', { variant: 'big' })] },
  esconde: { where: ['corner', 'reception'], cues: [cue('look')] },
  // Raros: entram no sorteio dos atos dela (Persona.tsx), no máximo um por sessão.
  soluco: { where: ['corner', 'reception'], cues: [cue('hiccup')], rare: true },
  bolha: { where: ['corner', 'reception'], cues: [cue('bubble')], rare: true },
  mosca: { where: ['corner', 'reception'], cues: [cue('fly', { variant: 'catch' })], rare: true },
  'espirro-forte': { where: ['corner', 'reception'], cues: [cue('sneeze', { variant: 'big' })], rare: true },
  ronco: { where: ['corner', 'reception'], cues: [cue('doze', { variant: 'snore' })], rare: true },
  // Celular, só onde os sensores não pedem permissão (no iOS, chacoalhar não existe).
  chacoalhar: { where: ['corner', 'console'], cues: [cue('dizzy')] },
  virar: { where: ['corner', 'console'], cues: [cue('glance', { x: 1, y: 0, side: 1 })] },
} satisfies Record<string, Secret>;

export type SecretId = keyof typeof SECRETS;

/** O que veio junto com o gatilho: a direção, o elemento, o lado da outra janela. */
export interface SecretDetail {
  x?: number;
  y?: number;
  side?: number;
  target?: Element;
  /** Bom dia ou boa noite que combina com a hora; `night` é o boa noite. */
  fits?: boolean;
  night?: boolean;
  /** A segunda parte de um segredo (o ponteiro voltou, a janela alargou). */
  after?: boolean;
  /** Onde o ponteiro voltou (px, na janela). */
  pointerX?: number;
}

type Listener = (id: SecretId, detail: SecretDetail) => void;

const listeners = new Set<Listener>();
const firedAt = new Map<SecretId, number>();

/** Com movimento reduzido, nenhum segredo dispara (o estúdio dispara à mão). */
export const secretsStill = () => typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Pode disparar agora? Se pode, marca o disparo: o intervalo vale para a página inteira. */
export function claimSecret(id: SecretId) {
  if (secretsStill() || document.hidden) return false;
  const now = Date.now();
  const secret: Secret = SECRETS[id];
  if (now - (firedAt.get(id) ?? -Infinity) < (secret.cooldown ?? SECRET_COOLDOWN)) return false;
  firedAt.set(id, now);
  return true;
}

/**
 * Um detector da página achou um gatilho. `free` é a segunda parte de um segredo que já
 * disparou (não conta o intervalo de novo).
 */
export function emitSecret(id: SecretId, detail: SecretDetail = {}, free = false) {
  if (free ? secretsStill() : !claimSecret(id)) return;
  listeners.forEach((listener) => listener(id, detail));
}

/** O que ela faz para um segredo. Alguns dependem do momento. */
export function cuesFor(id: SecretId, detail: SecretDetail = {}): PersonaCue[] {
  // Bom dia de manhã: feliz. Boa noite à noite: boceja e cochila. Fora da hora: confusa.
  // O carinho: ela inclina para o lado do ponteiro.
  if (id === 'carinho' && detail.side) return [cue('pet', { side: detail.side })];
  // A janela voltou a ter espaço: ela respira aliviada.
  if (id === 'estreita' && detail.after) return [cue('stretch')];
  // A outra janela do Hub: olha para o lado dela.
  if (id === 'duas-janelas' && detail.side) return [cue('cheer', { side: detail.side })];
  // Setas e Tab: ela olha para onde a seta aponta ou para o que recebeu o foco.
  if ((id === 'setas' || id === 'tab') && (detail.x || detail.y)) return [cue('glance', { x: detail.x, y: detail.y })];
  // Esconde-esconde: o ponteiro voltou; ela olha para ele e dá um pulinho.
  if (id === 'esconde' && detail.after) return [cue('cheer', { side: detail.side ?? 1 })];
  // Virou o celular: ela gira junto e olha para o lado da volta.
  if (id === 'virar' && detail.side) return [cue('glance', { x: detail.side, y: 0, side: detail.side })];
  if (id === 'saudacao') return !detail.fits ? [cue('look')] : detail.night ? [cue('doze')] : SECRETS.saudacao.cues;
  const secret: Secret = SECRETS[id];
  return secret.cues;
}

/** Sem maiúsculas nem acentos: "Alô" e "alo" são a mesma palavra. */
const fold = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** As palavras do console. Inteiras: "giroscópio" não é "giro"; "alôô" ainda é "alô". */
const WORDS: [SecretId, RegExp][] = [
  ['alo', /^alo+$/],
  ['oi', /^(oi+e?|ola+)$/],
  ['obrigado', /^obrigad[oa]+$/],
  ['tchau', /^tchau+$/],
  ['risada', /^(k{3,}|(ha){2,}h?)$/],
  ['danca', /^danca+$/],
  ['atchim', /^atchi+m+$/],
];

/** A palavra (já sem acentos), se for um segredo. */
const wordId = (word: string): SecretId | undefined =>
  PERSONA_NAME && word === fold(PERSONA_NAME) ? 'nome' : WORDS.find(([, pattern]) => pattern.test(word))?.[0];

/** "bom dia" ou "boa noite", e se combina com a hora. */
const greetingOf = (pair: string, hour: number): SecretWord | undefined => {
  if (pair !== 'bom dia' && pair !== 'boa noite') return undefined;
  const night = pair === 'boa noite';
  return { id: 'saudacao', detail: { night, fits: night ? hour >= 18 || hour < 5 : hour >= 5 && hour < 12 } };
};

const wordsOf = (text: string) => fold(text).split(/[^a-z0-9]+/).filter(Boolean);

/** Uma palavra secreta e o que veio junto com ela. */
export interface SecretWord {
  id: SecretId;
  detail?: SecretDetail;
}

/**
 * A palavra que a pessoa acabou de digitar no campo da tarefa, se for um segredo. Uma palavra
 * acaba no espaço, na pontuação ou na quebra de linha. "Giro" só vale sozinho no campo, porque
 * aparece nas tarefas de verdade. Mexer no meio do texto não repete a palavra do fim.
 */
export function secretWord(before: string, after: string, hour = new Date().getHours()): SecretWord | undefined {
  if (after.length <= before.length) return undefined;
  if (!/[^a-z0-9]$/.test(fold(after))) return undefined;
  const words = wordsOf(after);
  const last = words.at(-1);
  if (!last || (!after.startsWith(before) && wordsOf(before).at(-1) === last)) return undefined;
  const greeting = greetingOf(words.slice(-2).join(' '), hour);
  if (greeting) return greeting;
  if (words.length === 1 && last === 'giro') return { id: 'giro' };
  const id = wordId(last);
  return id && { id };
}

/** O que acompanha uma saudação sem virar tarefa: "oi, tudo bem?", "muito obrigado". */
const CHAT = new Set(['muito', 'tudo', 'bem', 'e', 'ai', 'giro']);

/**
 * O texto inteiro é só conversa com ela ("alô", "oi, tudo bem?")? Devolve o último segredo dele,
 * para ela responder à pessoa em vez de procurar uma tarefa. Com qualquer outra palavra, é tarefa.
 */
export function smallTalk(text: string, hour = new Date().getHours()): SecretWord | undefined {
  const words = wordsOf(text);
  if (words.length === 1 && words[0] === 'giro') return { id: 'giro' };
  let found: SecretWord | undefined;
  for (let index = 0; index < words.length; index++) {
    const greeting = greetingOf(words.slice(index, index + 2).join(' '), hour);
    const id = wordId(words[index]);
    if (greeting) {
      found = greeting;
      index += 1;
    } else if (id) found = { id };
    else if (!CHAT.has(words[index])) return undefined;
  }
  return found;
}

/** O que ela responde a cada palavra secreta. O tom é o das outras falas (persona-voice.ts). */
const REPLIES: Partial<Record<SecretId, string>> = {
  alo: 'Alô! Quem fala?',
  oi: 'Oi! Me conte o que você vai criar.',
  nome: 'Sou eu. O que vamos criar?',
  obrigado: 'De nada. Quando precisar, é só chamar.',
  tchau: 'Até mais. Vou descansar um pouco.',
  giro: 'É comigo mesma. O que vamos criar com ele?',
  risada: 'Essa foi boa. Ri junto.',
  danca: 'Só uma música, e a gente volta ao trabalho.',
  atchim: 'Saúde! Acho que peguei também.',
};
export function secretReply({ id, detail }: SecretWord): string | undefined {
  if (id !== 'saudacao') return REPLIES[id];
  if (detail?.night) return detail.fits ? 'Boa noite! Já estou com sono.' : 'Boa noite, a esta hora?';
  return detail?.fits ? 'Bom dia! O que vamos criar hoje?' : 'Bom dia, a esta hora?';
}

/** Um campo de texto: as teclas dentro dele são da pessoa, não dela. */
const editable = (target: EventTarget | null) =>
  target instanceof Element && target.matches('input, textarea, select, [contenteditable]:not([contenteditable="false"])');
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const ARROWS: Record<string, [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

/**
 * O tema trocou: qual segredo, se algum. Quatro trocas em 5 s viram festa; uma troca para o
 * escuro, em 1 de cada 3 vezes, a faz cochilar em vez de levar o susto. Todas as
 * personalidades da página recebem a mesma troca: a resposta vale para a troca inteira.
 */
const themeSwitches: number[] = [];
let themeAnswer: { at: number; id?: SecretId } = { at: 0 };
export function themeSecret(): SecretId | undefined {
  const now = Date.now();
  if (now - themeAnswer.at < 50) return themeAnswer.id;
  themeSwitches.push(now);
  while (themeSwitches.length && now - themeSwitches[0] > 5000) themeSwitches.shift();
  const party = themeSwitches.length >= 4;
  if (party) themeSwitches.length = 0;
  const dark = document.documentElement.dataset.theme === 'dark';
  themeAnswer = { at: now, id: party ? 'festa' : dark && Math.random() < 1 / 3 ? 'escuro' : undefined };
  return themeAnswer.id;
}

/** O aniversário do Giro (mês de 1 a 12, dia). TODO: confirmar a data. Sem data, não há festa. */
export const GIRO_BIRTHDAY: { month: number; day: number } | null = null;

/** O domingo de Páscoa de um ano (algoritmo de Meeus). */
const easter = (year: number) => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  return new Date(year, month - 1, ((h + l - 7 * m + 114) % 31) + 1);
};
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dayOffset = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** O humor do momento: quanto mais cedo ela cochila e o peso de cada ato. */
export interface PersonaMood {
  ids: SecretId[];
  dozeFactor: number;
  weights: Partial<Record<PersonaAct, number>>;
  /** O primeiro dia útil do ano: fogos na primeira aparição do dia. */
  newYear: boolean;
}

/** O estúdio liga um humor por um tempo, para ver sem esperar a hora. */
let moodOverride: { id: SecretId; until: number } | undefined;
export const forceMood = (id: SecretId, ms = 30_000) => {
  moodOverride = { id, until: Date.now() + ms };
};
/** Se há um humor forçado agora (a Persona o aplica na hora, mesmo com os segredos desligados). */
export const moodForced = () => !!moodOverride && Date.now() < moodOverride.until;

export function moodOf(now = new Date()): PersonaMood {
  const mood: PersonaMood = { ids: [], dozeFactor: 1, weights: {}, newYear: false };
  const forced = moodOverride && Date.now() < moodOverride.until ? moodOverride.id : undefined;
  const boost = (act: PersonaAct, factor: number) => {
    mood.weights[act] = (mood.weights[act] ?? 1) * factor;
  };
  // Madrugada: boceja mais e cochila na metade do tempo.
  if ((now.getHours() < 5) || forced === 'madrugada') {
    mood.ids.push('madrugada');
    mood.dozeFactor = 0.5;
    boost('nodoff', 3);
  }
  // Sexta depois das 14 h: cantarola e pula o dobro.
  if ((now.getDay() === 5 && now.getHours() >= 14) || forced === 'sexta') {
    mood.ids.push('sexta');
    boost('hum', 2);
    boost('hop', 2);
  }
  // O calendário: Ano Novo (o primeiro dia útil do ano), Carnaval (de sábado à quarta de
  // cinzas) e o aniversário do Giro.
  const year = now.getFullYear();
  let firstWorkday = new Date(year, 0, 2);
  while (firstWorkday.getDay() === 0 || firstWorkday.getDay() === 6) firstWorkday = dayOffset(firstWorkday, 1);
  const carnival = dayOffset(easter(year), -50);
  const inCarnival = now >= carnival && now < dayOffset(carnival, 5);
  const birthday = GIRO_BIRTHDAY && now.getMonth() + 1 === GIRO_BIRTHDAY.month && now.getDate() === GIRO_BIRTHDAY.day;
  mood.newYear = sameDay(now, firstWorkday);
  if (mood.newYear || inCarnival || birthday || forced === 'calendario') {
    mood.ids.push('calendario');
    if (inCarnival || forced === 'calendario') boost('wiggle', 4);
    if (birthday || forced === 'calendario') {
      boost('hop', 2);
      boost('idea', 2);
    }
  }
  return mood;
}

/** Os raros: no máximo um por sessão (aba). */
const RARE_KEY = 'giro-persona-rare';
export const rareLeft = () => {
  try {
    return !sessionStorage.getItem(RARE_KEY);
  } catch {
    return false;
  }
};
export const spendRare = (id: SecretId) => {
  try {
    sessionStorage.setItem(RARE_KEY, id);
  } catch {
    // Sem armazenamento: sem raros.
  }
};

/** As recargas recentes desta aba. */
const RELOADS_KEY = 'giro-persona-reloads';
let reloadsCounted = false;

/**
 * Os detectores da página (teclado, janela, tema, tempo): um ouvinte de cada tipo, ligado
 * quando a primeira personalidade com segredos aparece e desligado quando a última sai.
 */
const DETECTORS: (() => () => void)[] = [
  // A janela ficou bem estreita (passou de mais de 360 px para menos): ela se espreme. Abrir já
  // estreita não conta. Quando a janela volta a ter mais de 480 px, ela respira aliviada.
  // Tela cheia (pelo navegador ou, com mouse, a janela do tamanho da tela): ela se espreguiça.
  () => {
    let last = window.innerWidth;
    let squeezed = false;
    let full = false;
    let ratio = window.devicePixelRatio;
    const onResize = () => {
      const width = window.innerWidth;
      // O zoom do navegador também muda o tamanho da janela em px: não é a pessoa mexendo nela.
      const zoomed = window.devicePixelRatio !== ratio;
      ratio = window.devicePixelRatio;
      if (zoomed) {
        last = width;
        squeezed = false;
      } else if (last >= 360 && width < 360) {
        squeezed = true;
        emitSecret('estreita');
      } else if (squeezed && width > 480) {
        squeezed = false;
        emitSecret('estreita', { after: true }, true);
      }
      last = width;
      // No toque (celular, tablet), a janela já ocupa a tela: só vale a tela cheia de verdade.
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const fills = !!document.fullscreenElement || (!coarse && width >= screen.width && window.innerHeight >= screen.height - 1);
      if (fills && !full && !zoomed) emitSecret('tela-cheia');
      full = fills;
    };
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('fullscreenchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('fullscreenchange', onResize);
    };
  },
  // O teclado, só com o foco fora dos campos de texto: o código Konami, o Caps Lock, desfazer,
  // as setas e o Tab. Nada é impedido: a página rola e o atalho continua valendo.
  () => {
    let typed: string[] = [];
    let caps = false;
    let tabAt = 0;
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || editable(event.target) || editable(document.activeElement)) return;
      const capsNow = event.getModifierState?.('CapsLock') ?? false;
      if (capsNow && !caps) emitSecret('capslock');
      caps = capsNow;
      if (event.key === 'Tab') {
        tabAt = Date.now();
        return;
      }
      typed = [...typed, event.key.length === 1 ? event.key.toLowerCase() : event.key].slice(-KONAMI.length);
      if (typed.join() === KONAMI.join()) {
        typed = [];
        emitSecret('konami');
        return;
      }
      // Desfazer (não refazer). Vai sem reserva: a Persona só reserva se fez algo há pouco.
      if ((event.ctrlKey || event.metaKey) && !event.shiftKey && event.key.toLowerCase() === 'z') {
        emitSecret('desfazer', {}, true);
        return;
      }
      const arrow = ARROWS[event.key];
      if (arrow && !event.ctrlKey && !event.metaKey && !event.altKey) emitSecret('setas', { x: arrow[0], y: arrow[1] });
    };
    const onFocus = (event: FocusEvent) => {
      if (Date.now() - tabAt < 400 && event.target instanceof Element) emitSecret('tab', { target: event.target });
    };
    window.addEventListener('keydown', onKey, { passive: true });
    document.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('focusin', onFocus);
    };
  },
  // Duas janelas do Hub visíveis ao mesmo tempo: as duas se olham e se cumprimentam.
  () => {
    if (typeof BroadcastChannel === 'undefined') return () => {};
    let channel: BroadcastChannel;
    try {
      channel = new BroadcastChannel('giro-persona');
    } catch {
      return () => {};
    }
    const middle = () => window.screenX + window.outerWidth / 2;
    const greet = (x: number) => emitSecret('duas-janelas', { side: Math.sign(x - middle()) || 1 });
    channel.onmessage = ({ data }: MessageEvent<{ type: 'here' | 'also'; x: number }>) => {
      if (document.hidden) return;
      if (data.type === 'here') channel.postMessage({ type: 'also', x: middle() });
      greet(data.x);
    };
    const announce = () => !document.hidden && channel.postMessage({ type: 'here', x: middle() });
    announce();
    document.addEventListener('visibilitychange', announce);
    return () => {
      document.removeEventListener('visibilitychange', announce);
      channel.close();
    };
  },
  // Esconde-esconde: o ponteiro saiu da janela por mais de 5 s. Ela procura; quando ele volta,
  // ela o encontra.
  () => {
    let timer = 0;
    let searching = false;
    const onOut = (event: MouseEvent) => {
      if (event.relatedTarget) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        searching = true;
        emitSecret('esconde');
      }, 5000);
    };
    const onBack = (event: MouseEvent) => {
      window.clearTimeout(timer);
      if (!searching) return;
      searching = false;
      emitSecret('esconde', { after: true, pointerX: event.clientX }, true);
    };
    document.addEventListener('mouseout', onOut, { passive: true });
    document.addEventListener('mouseover', onBack, { passive: true });
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mouseout', onOut);
      document.removeEventListener('mouseover', onBack);
    };
  },
  // O celular: chacoalhar (dois picos acima de 18 m/s² em 1 s) e virar de lado. Ela nunca pede
  // permissão: onde o sensor de movimento exige (iOS), os eventos não chegam e chacoalhar não existe.
  () => {
    const offs: (() => void)[] = [];
    if ('DeviceMotionEvent' in window) {
      const peaks: number[] = [];
      const onMotion = (event: DeviceMotionEvent) => {
        const a = event.acceleration;
        if (document.hidden || !a || Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0) < 18) return;
        const now = Date.now();
        // O mesmo pico chega em várias leituras seguidas.
        if (peaks.length && now - peaks[peaks.length - 1] < 150) return;
        peaks.push(now);
        while (peaks.length && now - peaks[0] > 1000) peaks.shift();
        if (peaks.length < 2) return;
        peaks.length = 0;
        emitSecret('chacoalhar');
      };
      window.addEventListener('devicemotion', onMotion, { passive: true });
      offs.push(() => window.removeEventListener('devicemotion', onMotion));
    }
    const orientation = typeof screen !== 'undefined' ? screen.orientation : undefined;
    if (orientation) {
      // Só ao deitar o celular; voltar para retrato não conta.
      const onTurn = () => orientation.type.startsWith('landscape') && emitSecret('virar', { side: orientation.angle === 90 ? -1 : 1 });
      orientation.addEventListener('change', onTurn);
      offs.push(() => orientation.removeEventListener('change', onTurn));
    }
    return () => offs.forEach((off) => off());
  },
  // Recarregou três vezes em 20 s: ela chega tonta. Conta uma vez por carregamento.
  () => {
    if (reloadsCounted) return () => {};
    reloadsCounted = true;
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type !== 'reload') return () => {};
    let timer = 0;
    try {
      const now = Date.now();
      const reloads = (JSON.parse(sessionStorage.getItem(RELOADS_KEY) ?? '[]') as number[]).filter((at) => now - at < 20_000);
      reloads.push(now);
      sessionStorage.setItem(RELOADS_KEY, JSON.stringify(reloads.length >= 3 ? [] : reloads));
      if (reloads.length >= 3) timer = window.setTimeout(() => emitSecret('recarregar'), 900);
    } catch {
      // Sem armazenamento: sem contagem.
    }
    return () => window.clearTimeout(timer);
  },
];
let cleanups: (() => void)[] = [];

const subscribe = (listener: Listener) => {
  listeners.add(listener);
  if (listeners.size === 1) cleanups = DETECTORS.map((detector) => detector());
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    cleanups.forEach((cleanup) => cleanup());
    cleanups = [];
  };
};

/** Um segredo vale aqui? No estúdio, com os segredos ligados, valem todos. */
export const secretHere = (id: SecretId, place: SecretPlace | 'studio') => {
  const secret: Secret = SECRETS[id];
  return place === 'studio' || secret.where.includes(place);
};

/**
 * Liga os segredos numa personalidade: os detectores da página avisam, e `react` decide o que
 * ela faz. Sem `place`, ela não tem segredos (os tamanhos de exemplo do estúdio, a folha).
 */
export function usePersonaSecrets(place: SecretPlace | 'studio' | undefined, react: MutableRefObject<Listener | undefined>) {
  useEffect(() => {
    if (!place) return;
    return subscribe((id, detail) => {
      if (secretHere(id, place)) react.current?.(id, detail);
    });
  }, [place, react]);
}


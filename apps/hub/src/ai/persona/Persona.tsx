import { useEffect, useId, useRef, type MutableRefObject } from 'react';

import {
  PERSONA_CALM,
  PERSONA_COPIED_EVENT,
  PERSONA_ECHO_ON,
  PERSONA_LOOK,
  PERSONA_MOTION,
  PERSONA_PARTS,
  PERSONA_POSES,
  personaMarkup,
  personaStill,
  spinOf,
  STILL,
  type PersonaFace,
  type PersonaLive,
  type PersonaPose,
  type PersonaState,
} from './persona-model';
import { claimSecret, cuesFor, moodForced, moodOf, rareLeft, secretHere, spendRare, themeSecret, usePersonaSecrets, type PersonaCue, type SecretDetail, type SecretId, type SecretPlace } from './persona-secrets';

/**
 * Os atos dela, sozinha ou pedidos de fora (o estúdio, o console, a página).
 * - Sozinha: olhar em volta, pulinho, espreguiçar, balançar, susto, cochilar (com bocejo) e acordar.
 * - Notando a pessoa: copiou (aceno feliz), voltou à aba (boas-vindas), rolou rápido (tonta),
 *   perguntou (cabeça inclinada), apagou (os olhos voltam), colou (olhos arregalados),
 *   cutucou (pula; de novo, se afasta; na quinta, dá uma volta) e tímida (ponteiro parado em cima).
 * - Humor, uma memória curta: cautelosa depois de um erro, animada depois de um Pronto.
 * - Brincando (só em destaque): empurrar o anel e espiar pela borda.
 */
export type PersonaAct =
  | 'look'
  | 'hop'
  | 'stretch'
  | 'wiggle'
  | 'startle'
  | 'doze'
  | 'wake'
  | 'copied'
  | 'welcome'
  | 'dizzy'
  | 'curious'
  | 'erase'
  | 'paste'
  | 'poke'
  | 'shy'
  | 'wary'
  | 'glad'
  | 'spinring'
  | 'peek'
  | 'blink2'
  | 'fly'
  | 'hum'
  | 'sneeze'
  | 'nodoff'
  | 'idea'
  | 'squish'
  // Os atos dos segredos (ai/persona/persona-secrets.ts).
  | 'phone'
  | 'cheer'
  | 'laugh'
  | 'dance'
  | 'stomp'
  | 'faint'
  | 'pet'
  | 'turn'
  | 'cross'
  | 'sling'
  | 'party'
  | 'squeeze'
  | 'twirl'
  | 'glance'
  | 'rewind'
  | 'hiccup'
  | 'bubble';

/** Os atos com linha do tempo (os outros são instantâneos). Bocejo e volta inteira são internos. */
type Move =
  | 'look'
  | 'hop'
  | 'stretch'
  | 'wiggle'
  | 'startle'
  | 'dizzy'
  | 'yawn'
  | 'twirl'
  | 'spinring'
  | 'peek'
  | 'blink2'
  | 'fly'
  | 'hum'
  | 'sneeze'
  | 'nodoff'
  | 'idea'
  | 'squish'
  | 'phone'
  | 'cheer'
  | 'laugh'
  | 'dance'
  | 'stomp'
  | 'faint'
  | 'pet'
  | 'turn'
  | 'cross'
  | 'sling'
  | 'party'
  | 'squeeze'
  | 'glance'
  | 'rewind'
  | 'hiccup'
  | 'bubble';

/** No canto, ela não faz os atos de brincadeira: só os discretos e os que respondem à pessoa. */
const PLAYFUL: PersonaAct[] = ['hop', 'stretch', 'wiggle', 'poke', 'shy', 'spinring', 'peek'];

export interface PersonaSignal {
  /** Estímulo de 0 a 1 (tecla, sílaba da fala). Quem segura o sinal o faz decair. */
  impulse: number;
  /** Um ato pedido de fora (o laboratório). Ela faz e limpa. */
  act?: PersonaAct;
  /** Uma sequência pedida de fora (um segredo). Ela faz um passo depois do outro e limpa. */
  cues?: PersonaCue[];
  /** Uma cor para ela vestir por uns segundos (o segredo da cor, no estúdio). */
  paint?: string;
}

/** As medidas do movimento estão em ai/persona/persona-model.ts (PERSONA_MOTION), com a geometria. */
const { spring: SPRING, anticipation, blink, shake: SHAKE } = PERSONA_MOTION;
/** Medidas que crescem com antecipação: antes de crescer, encolhem um instante. */
const SIZES: (keyof PersonaPose)[] = ['shapeW', 'shapeH'];

/**
 * O comportamento: no canto (pequena), ela age menos, para não tirar a atenção de quem
 * trabalha; em destaque (laboratório, recepção), age mais. Os atos que ela escolhe sozinha e os
 * tempos estão em PERSONA_MOTION (idle e idleActs). Ela nunca repete o ato anterior.
 */
const IDLE_ACTS = PERSONA_MOTION.idleActs;
/** Animada (depois de um Pronto): pula mais. */
const GLAD_ACTS: [PersonaAct, number][] = [
  ['hop', 0.6],
  ['wiggle', 0.2],
  ['look', 0.2],
];
interface Behavior {
  /** De quanto em quanto tempo (s) ela faz algo sozinha. */
  actEvery: [number, number];
  /** Parada há quanto tempo (s), cochila. */
  dozeAfter: number;
  acts: [PersonaAct, number][];
  /** Faz as brincadeiras (só em destaque). */
  playful: boolean;
}
const BEHAVIOR: Record<'quiet' | 'full', Behavior> = {
  // No canto, ela também brinca (a pedido: parada, ela era previsível demais), mas
  // com mais intervalo. As reações de brincadeira à pessoa (timidez, cutucão) seguem só em destaque.
  quiet: { actEvery: [...PERSONA_MOTION.idle.corner.every], dozeAfter: PERSONA_MOTION.idle.corner.dozeAfter, acts: IDLE_ACTS, playful: false },
  full: { actEvery: [...PERSONA_MOTION.idle.featured.every], dozeAfter: PERSONA_MOTION.idle.featured.dozeAfter, acts: IDLE_ACTS, playful: true },
};
/**
 * As reações e o humor.
 * - away: quanto tempo (s) fora da aba para ganhar boas-vindas.
 * - dizzy: quanto de rolagem rápida a deixa tonta.
 * - shyAfter: quanto tempo o ponteiro parado em cima dela até ela ficar tímida.
 * - poke: a janela das cutucadas seguidas; na 3ª ela se afasta, na 5ª dá uma volta.
 * - wary e glad: quanto dura o humor depois de um erro e depois de um Pronto.
 */
const REACT = { away: 60, dizzy: 0.35, shyAfter: 1.5, poke: 2.5, wary: 7, glad: 10, curious: 1.8, curiousTilt: 14 };
/** As molas do corpo (em PERSONA_MOTION). Mais soltas que a da pose: é o que dá o balanço. */
const BODY = PERSONA_MOTION.body;
/**
 * A fala no ritmo de quem fala. O texto chega a uma vogal a cada 50 a 80 ms; ela
 * bate no máximo uma sílaba a cada 170 a 280 ms (umas 4 por segundo), com força variando
 * entre sílaba forte e fraca. O pulso e o esticar são pequenos, como uma boca abrindo.
 */
/**
 * Ouvir é quieto. Sem pulso a cada tecla: a cabeça inclina, os olhos acompanham o
 * texto (avançam a cada tecla e voltam no fim da linha) e, quando a pessoa para de digitar,
 * ela faz "uhum": um aceno curto e uma piscada.
 */
const LISTEN = { step: 0.1, start: -0.5, end: 0.6, pause: 0.6, nod: 26, tilt: 10, tiltRate: 4, waveEvery: 1.1, waveSeconds: 1.1, waveGap: 0.6, waveMax: 2 };
const TALK = {
  gap: [0.17, 0.28] as const,
  strength: [0.45, 1] as const,
  decay: 7,
  pulse: 0.05,
  stretch: 0.09,
  bob: 2.2,
  squeeze: 0.45,
  /** Sílaba forte (acima deste nível): uma onda sai do anel, no máximo uma a cada waveGap s e waveMax ao mesmo tempo. */
  strong: 0.8,
  waveGap: 0.45,
  waveMax: 2,
  waveSeconds: 0.8,
};

/**
 * Os gestos dos segredos. Segurar e arrastar só começam depois de um toque longo
 * (hold, ms) ou de um arrasto maior que drag (px). Puxada, ela vai até reach (no quadro de 48)
 * e volta pela mola; solta rápido (fling, px/ms), vira estilingue.
 */
const GESTURE = { hold: 350, drag: 8, reach: 7, fling: 0.6, clicks: 20, clicksMs: 10000, near: 12, nearMs: 400 };

/** Quanto tempo ela fica com a cor do token copiado (ms). */
const PAINT_MS = 3000;
/** Pequena (abaixo de 80 px), um quadro a cada 1/30 s (com folga para a tela de 60 Hz). */
const SMALL_FRAME_MS = 1000 / 30 - 4;
/** Abaixo deste contraste com o fundo da página, a cor copiada some nela. */
const PAINT_MIN_CONTRAST = 1.5;

/** A cor de verdade (rgb) de qualquer cor CSS, desenhando um ponto. */
const rgbOf = (() => {
  let context: CanvasRenderingContext2D | null | undefined;
  return (color: string) => {
    context ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!context || !color) return undefined;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    return a ? [r, g, b] : undefined;
  };
})();
/** O contraste entre duas cores (WCAG). */
const contrastOf = (a: number[], b: number[]) => {
  const luminance = ([r, g, bl]: number[]) => {
    const linear = (value: number) => ((value /= 255) <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(bl);
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

/** Os raros que ela escolhe sozinha (segredos) e o peso de cada um no sorteio. */
const RARE_ACTS: [PersonaAct, SecretId][] = [
  ['hiccup', 'soluco'],
  ['bubble', 'bolha'],
];
const RARE_WEIGHT = 0.015;

const random = (min: number, max: number) => min + Math.random() * (max - min);
/** O ato passou deste instante (s) neste quadro. */
const crossed = (p: number, dt: number, mark: number) => p >= mark && p - dt < mark;
/** O lado sorteado no começo do ato. */
const side = (act: { side?: number }) => act.side ?? 1;
const pick = (items: [PersonaAct, number][]) => {
  let roll = Math.random() * items.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [item, weight] of items) {
    roll -= weight;
    if (roll <= 0) return item;
  }
  return items[0][0];
};

/**
 * A personalidade do Giro para IA, viva. Desenha a pose do estado (ai/persona/persona-model.ts) e passa
 * de uma pose à outra por mola, com antecipação; olha para o ponteiro (e, sem ponteiro, o
 * olhar passeia), pisca em repouso, pulsa com os estímulos, solta um eco ao encontrar e ao
 * terminar, e treme no erro. Com movimento reduzido, mostra o quadro parado de cada estado.
 *
 * O corpo achata e estica, ondula e balança; o anel chega atrasado; os olhos vão
 * na frente do corpo, em sacadas; e ela tem vontade própria: olha em volta, se espreguiça,
 * dá pulinhos, cochila quando ninguém mexe e acorda quando o ponteiro chega perto.
 */
export default function Persona({
  state = 'rest',
  size = 32,
  signal,
  secrets,
  secretsOff = false,
}: {
  state?: PersonaState;
  size?: number;
  signal?: MutableRefObject<PersonaSignal>;
  /** Onde ela está, para os segredos (ai/persona/persona-secrets.ts). Sem isso, ela não tem segredos. */
  secrets?: SecretPlace | 'studio';
  /** Escondida agora (a do canto, com o console aberto): os segredos são da outra. */
  secretsOff?: boolean;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const group = useRef<SVGGElement>(null);
  const target = useRef(state);
  target.current = state;
  const off = useRef(secretsOff);
  off.current = secretsOff;
  const uid = `persona${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const behavior = size >= 80 ? BEHAVIOR.full : BEHAVIOR.quiet;
  // Os segredos que a página detecta chegam aqui; o efeito abaixo decide o que ela faz.
  const fire = useRef<((id: SecretId, detail: SecretDetail) => void) | undefined>(undefined);
  usePersonaSecrets(secrets, fire);
  // Com movimento reduzido, o laço de quadros para; uma troca de estado o chama de volta.
  const resumeLoop = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    const element = svg.current;
    const g = group.current;
    if (!element || !g) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    const live: PersonaLive = { ...STILL, echoes: [], waves: [], talkWaves: [] };
    // Para onde ela quer olhar (olhos) e onde o corpo está indo.
    const eyes = { x: 0, y: 0, tx: 0, ty: 0 };
    const body = { x: 0, y: 0 };
    let pointerAt = -Infinity;
    let activeAt = 0;
    let dozing = false;
    let dozeLock = 0;
    let saccadeAt = 0;
    let curious = { y: 0, until: 0 };
    let face: { face: PersonaFace; until: number } | undefined;
    let act: { name: Move; t: number; airborne?: boolean; side?: number; pushed?: boolean; cue?: PersonaCue; n?: number; next?: number } | undefined;
    // Os passos de um segredo, um depois do outro.
    let queue: PersonaCue[] = [];
    // Quando ela fez algo pela última vez (desfazer só vale logo depois).
    let lastActAt = -Infinity;
    // O humor da hora (segredos): pesa nos atos e no cochilo. Revisto a cada minuto.
    let hourMood = secrets ? moodOf() : undefined;
    let moodAt = 0;
    const FIREWORKS_KEY = 'giro-persona-fireworks';
    // Os raros. Roncando (um segredo), um eco lento a cada respiração; o anel que saiu
    // rolando no espirro forte; as bolhas de sabão.
    let snoring = false;
    // Ronco pedido (o estúdio): espera o bocejo acabar e ela dormir.
    let snoreNext = false;
    let dozeSince = 0;
    const roll = { goal: 0, last: 0 };
    live.bubbles = [];
    live.bubbleRise = (60 * 48) / size;
    // O último ato que ela escolheu sozinha: o próximo é outro.
    let lastIdle: PersonaAct | undefined;
    // Humor, reações e brincadeiras.
    let mood: { kind: 'wary' | 'glad'; until: number } | undefined;
    const pokes = { count: 0, at: -Infinity };
    const dodge = { x: 0, v: 0, goal: 0, until: 0 };
    const scale = { value: 1 };
    let shy = { until: 0, side: 1 };
    let hoverSince: number | undefined;
    let pointerSide = 1;
    let cock = { until: 0 };
    const erases = { count: 0, at: -Infinity };
    const dizzy = { level: 0, lastScroll: -Infinity };
    let ringOpen = false;
    let ringVel = 0;
    let twirl = 0;
    let hiddenAt = 0;
    let actAt = random(...behavior.actEvery) * 0.5;
    // As molas do corpo.
    const stretch = { value: 1, speed: 0 };
    const ring = { x: 0, y: 0, vx: 0, vy: 0, stretch: 1, vs: 0 };
    const lift = { y: 0, v: 0 };
    let jelly = 0;
    const talk = { next: 0, level: 0, lastWave: 0 };
    const bob = { y: 0, v: 0 };
    const listen = { readX: LISTEN.start, lastKey: -Infinity, nodded: true, tilt: 0, side: 1, lastRaw: 0, waveAt: 0, lastWave: 0 };

    const wake = () => {
      if (!dozing) return;
      dozing = false;
      snoreNext = false;
      start('startle');
    };
    const fallAsleep = () => {
      dozing = true;
      snoring = snoreNext;
      snoreNext = false;
      dozeSince = live.time;
      dozeLock = live.time + 3;
      act = undefined;
    };
    // Um segredo é sempre pedido (`cue`): vale também no canto, com as brincadeiras.
    const start = (name: PersonaAct | Move, cue?: PersonaCue) => {
      const t = live.time;
      lastActAt = t;
      // Fez algo (pedido ou sozinha): espera antes de inventar outro ato.
      actAt = Math.max(actAt, t + random(...behavior.actEvery) * 0.6);
      // No canto, as brincadeiras só se forem dos atos dela (não as reações à pessoa).
      if (!cue && !behavior.playful && PLAYFUL.includes(name as PersonaAct) && !behavior.acts.some(([own]) => own === name)) return;
      switch (name) {
        case 'doze':
          // Em destaque, boceja antes; no canto, só fecha os olhos.
          snoreNext = cue?.variant === 'snore';
          if (behavior.playful || cue) act = { name: 'yawn', t: 0, cue };
          else fallAsleep();
          return;
        case 'wake':
          dozing = true;
          wake();
          return;
        case 'copied':
          // "Pegou": um aceno curto com olhos felizes.
          wake();
          face = { face: 'happy', until: t + 1.1 };
          bob.v += LISTEN.nod * 1.6;
          stretch.speed -= 3.5;
          jelly += 0.25;
          return;
        case 'welcome': {
          // Voltou à aba: acorda feliz; em destaque, com um pulinho.
          const wasDozing = dozing;
          dozing = false;
          face = { face: 'happy', until: t + 1.4 };
          if (behavior.playful) act = { name: 'hop', t: 0 };
          else bob.v += LISTEN.nod;
          if (wasDozing) stretch.speed += 4;
          return;
        }
        case 'curious':
          cock = { until: t + REACT.curious };
          face = { face: 'wide', until: t + 0.6 };
          return;
        case 'erase':
          // Os olhos voltam pelo texto; apagando muito, aperta os olhos ("hum").
          listen.readX = Math.max(LISTEN.start, listen.readX - 0.25);
          erases.count = t - erases.at < 1 ? erases.count + 1 : 1;
          erases.at = t;
          if (erases.count >= 4) face = { face: 'squint', until: t + 0.6 };
          return;
        case 'paste':
          face = { face: 'surprised', until: t + 1.1 };
          listen.readX = LISTEN.end;
          stretch.speed += 5;
          lift.v = Math.min(lift.v, -14);
          jelly += 0.5;
          return;
        case 'poke':
          poke();
          return;
        case 'shy':
          shy = { until: t + 2.5, side: Math.random() < 0.5 ? -1 : 1 };
          return;
        case 'wary':
          mood = { kind: 'wary', until: t + REACT.wary };
          return;
        case 'glad':
          mood = { kind: 'glad', until: t + REACT.glad };
          actAt = Math.min(actAt, t + 1.5);
          return;
      }
      act = { name: name as Move, t: 0, side: cue?.side ?? (Math.random() < 0.5 ? -1 : 1), cue };
      if (name === 'startle') {
        face = { face: 'surprised', until: t + 0.9 };
        stretch.speed += 6;
        lift.v = -24;
        jelly += 0.6;
      }
      if (name === 'wiggle') jelly = Math.max(jelly, 1);
      if (name === 'spinring') ringOpen = true;
    };
    // Um pulo dentro de um ato, a partir do instante `at`. Diz quando ela aterrissa.
    const jump = (a: NonNullable<typeof act>, at: number, power: number) => {
      if (!a.airborne) {
        if (a.t >= at) {
          a.airborne = true;
          lift.v = -power;
          stretch.speed += power / 5.5;
        }
        return false;
      }
      if (lift.y < 0 || lift.v < 0) return false;
      lift.y = 0;
      lift.v = 0;
      stretch.speed -= 6;
      jelly += 0.45;
      return true;
    };
    // Um segredo começa agora; o que ela fazia para.
    const play = (cues: PersonaCue[]) => {
      if (!cues.length) return;
      act = undefined;
      twirl = 0;
      // A expressão do ato anterior não fica por cima (os olhos felizes do fim de um giro).
      face = undefined;
      snoreNext = false;
      if (dozing && cues[0].act !== 'doze') dozing = false;
      activeAt = live.time;
      queue = [...cues];
    };
    fire.current = (id, detail) => {
      if (off.current) return;
      // Desfazer: só se ela fez algo nos últimos 10 s. Chega sem reserva: só reserva se for valer.
      if (id === 'desfazer' && (live.time - lastActAt > 10 || !claimSecret('desfazer'))) return;
      // O ponteiro voltou: o lado dele, a partir dela.
      if (detail.pointerX !== undefined) {
        const from = element.getBoundingClientRect();
        detail = { ...detail, side: Math.sign(detail.pointerX - (from.left + from.width / 2)) || 1 };
      }
      // O Tab: a direção do que recebeu o foco, a partir dela.
      if (detail.target) {
        const from = element.getBoundingClientRect();
        const to = detail.target.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        detail = { ...detail, x: dx / distance, y: dy / distance };
      }
      play(cuesFor(id, detail));
    };
    // Um segredo dos gestos sobre ela: só nela, não nas outras da página.
    const place = secrets;
    const here = (id: SecretId) => !!place && !off.current && secretHere(id, place);
    const local = (id: SecretId, detail?: SecretDetail) => {
      if (here(id) && claimSecret(id)) play(cuesFor(id, detail));
    };
    // No canto, quem recebe o clique é o botão; em destaque, é ela.
    const hitArea: Element = (place === 'corner' && element.closest('button')) || element;
    const hold = { down: false, pointer: -1, x: 0, y: 0, held: false, drag: false, timer: 0, vx: 0, vy: 0, lx: 0, ly: 0, lt: 0 };
    const pull = { x: 0, y: 0, vx: 0, vy: 0, gx: 0, gy: 0, slow: false };
    const clicks: number[] = [];
    const strokes = { pet: [] as number[], tickle: [] as number[], dir: 0, lx: 0, lt: 0 };
    const circle = { sum: 0, angle: 0, at: 0 };
    // Perto do rosto: desde quando e onde o ponteiro parou.
    const near = { since: undefined as number | undefined, x: 0, y: 0 };
    let ringOpenUntil = 0;
    let crossing = 0;

    // Cutucadas seguidas: pula; na 3ª, se afasta de olhos apertados; na 5ª, dá uma volta inteira.
    const poke = () => {
      wake();
      const t = live.time;
      pokes.count = t - pokes.at < REACT.poke ? pokes.count + 1 : 1;
      pokes.at = t;
      activeAt = t;
      if (pokes.count >= 5) {
        pokes.count = 0;
        act = { name: 'twirl', t: 0 };
        return;
      }
      if (pokes.count >= 3) {
        face = { face: 'squint', until: t + 1.3 };
        dodge.goal = (Math.random() < 0.5 ? -1 : 1) * 3;
        dodge.until = t + 1.4;
        jelly += 0.5;
        return;
      }
      act = { name: 'hop', t: 0 };
      face = { face: 'happy', until: t + 0.9 };
    };

    const onPointer = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, distance / 160);
      eyes.tx = (dx / distance) * reach;
      eyes.ty = (dy / distance) * reach;
      pointerAt = live.time;
      activeAt = live.time;
      pointerSide = Math.sign(dx) || pointerSide;
      // Ponteiro em cima dela: conta o tempo para a timidez.
      const over = distance < rect.width * 0.55;
      if (!over) hoverSince = undefined;
      else if (hoverSince === undefined) hoverSince = live.time;
      // Cochilando, só acorda se o ponteiro chegar perto.
      if (dozing && live.time > dozeLock && distance < 260) wake();
      if (place) secretPointer(event, rect, dx, dy, distance, over);
    };
    // Os segredos do ponteiro: puxar, carinho, cócegas, dar a volta e chegar perto do rosto.
    const secretPointer = (event: PointerEvent, rect: DOMRect, dx: number, dy: number, distance: number, over: boolean) => {
      const now = performance.now();
      const unit = 48 / (rect.width || 48);
      if (hold.down && event.pointerId === hold.pointer) {
        const elapsed = Math.max(1, now - hold.lt);
        hold.vx = (event.clientX - hold.lx) / elapsed;
        hold.vy = (event.clientY - hold.ly) / elapsed;
        Object.assign(hold, { lx: event.clientX, ly: event.clientY, lt: now });
        const px = event.clientX - hold.x;
        const py = event.clientY - hold.y;
        if (!hold.drag && Math.hypot(px, py) > GESTURE.drag && here('puxar') && claimSecret('puxar')) {
          hold.drag = true;
          window.clearTimeout(hold.timer);
          wake();
        }
        if (hold.drag) {
          // Elástico: quanto mais longe, menos ela cede.
          const length = Math.hypot(px, py) * unit || 1;
          const reach = GESTURE.reach * Math.tanh(length / GESTURE.reach);
          pull.gx = (px * unit * reach) / length;
          pull.gy = (py * unit * reach) / length;
        }
        return;
      }
      const vx = (event.clientX - strokes.lx) / Math.max(1, now - strokes.lt);
      const dir = Math.abs(vx) > 0.02 ? Math.sign(vx) : strokes.dir;
      const turned = over && strokes.dir !== 0 && dir !== strokes.dir;
      strokes.dir = dir;
      strokes.lx = event.clientX;
      strokes.lt = now;
      if (turned) {
        // Devagar, de um lado para o outro, três vezes: carinho. Rápido e curto: cócegas.
        const list = Math.abs(vx) < 0.25 ? strokes.pet : strokes.tickle;
        list.push(now);
        while (strokes.pet.length && now - strokes.pet[0] > 4000) strokes.pet.shift();
        while (strokes.tickle.length && now - strokes.tickle[0] > 700) strokes.tickle.shift();
        if (strokes.pet.length >= 3) {
          strokes.pet.length = 0;
          local('carinho', { side: pointerSide });
        }
        if (strokes.tickle.length >= 5 && now - strokes.tickle[0] > 500) {
          strokes.tickle.length = 0;
          local('cocegas');
        }
      }
      // Duas voltas inteiras do ponteiro em volta dela: fica tonta.
      const angle = Math.atan2(dy, dx);
      if (distance > rect.width * 0.3 && distance < rect.width * 2.2 && now - circle.at < 1500) {
        let delta = angle - circle.angle;
        if (delta > Math.PI) delta -= 2 * Math.PI;
        if (delta < -Math.PI) delta += 2 * Math.PI;
        circle.sum += delta;
        if (Math.abs(circle.sum) >= 4 * Math.PI) {
          circle.sum = 0;
          local('volta');
        }
      } else circle.sum = 0;
      circle.angle = angle;
      circle.at = now;
      // Bem perto do rosto, parado: vesga (o quadro confere o tempo). Mexeu, conta de novo.
      if (distance > GESTURE.near) near.since = undefined;
      else if (near.since === undefined || Math.hypot(event.clientX - near.x, event.clientY - near.y) > 2)
        Object.assign(near, { since: now, x: event.clientX, y: event.clientY });
    };
    const onScroll = () => {
      activeAt = live.time;
      if (dozing && live.time > dozeLock) wake();
      const y = window.scrollY;
      curious = { y: Math.sign(y - lastScroll) || curious.y, until: live.time + 0.7 };
      // Rolagem rápida enche a tontura.
      dizzy.level = Math.min(1, dizzy.level + Math.abs(y - lastScroll) / 2500);
      dizzy.lastScroll = live.time;
      lastScroll = y;
    };
    let lastScroll = window.scrollY;
    // Um clique nela: as cutucadas.
    const onPress = () => start('poke');
    // Depois de segurar ou puxar, o clique de soltar não conta como clique (só na recepção: no botão do canto, o clique sempre abre o console).
    const swallow = (event: Event) => event.stopPropagation();
    const onDown = (event: Event) => {
      const down = event as PointerEvent;
      if (down.button !== 0 || !place) return;
      // Vinte cliques em dez segundos: ela finge que desmaia.
      const now = performance.now();
      clicks.push(now);
      while (clicks.length && now - clicks[0] > GESTURE.clicksMs) clicks.shift();
      if (clicks.length >= GESTURE.clicks) {
        clicks.length = 0;
        local('cliques');
      }
      if (!here('segurar') && !here('puxar')) return;
      Object.assign(hold, { down: true, pointer: down.pointerId, x: down.clientX, y: down.clientY, held: false, drag: false, lx: down.clientX, ly: down.clientY, lt: now, vx: 0, vy: 0 });
      window.clearTimeout(hold.timer);
      hold.timer = window.setTimeout(() => {
        if (hold.down && !hold.drag && here('segurar') && claimSecret('segurar')) {
          hold.held = true;
          wake();
          jelly += 0.4;
        }
      }, GESTURE.hold);
    };
    const onUp = (event: PointerEvent) => {
      if (!hold.down || event.pointerId !== hold.pointer) return;
      window.clearTimeout(hold.timer);
      const t = live.time;
      if (hold.drag) {
        pull.gx = 0;
        pull.gy = 0;
        // Solta rápido: estilingue, pula feliz. Devagar: volta macia.
        if (Math.hypot(hold.vx, hold.vy) > GESTURE.fling) {
          pull.slow = false;
          lift.v = -30;
          jelly += 0.8;
          face = { face: 'happy', until: t + 1 };
        } else pull.slow = true;
      } else if (hold.held) {
        stretch.speed += 6;
        jelly += 0.7;
      }
      if (hold.drag || hold.held) {
        hitArea.addEventListener('click', swallow, { capture: true, once: true });
        window.setTimeout(() => hitArea.removeEventListener('click', swallow, { capture: true }), 500);
      }
      Object.assign(hold, { down: false, held: false, drag: false });
    };
    // Botão direito nela: vira de costas. O menu do navegador abre normalmente.
    const onMenu = () => {
      if (!hold.down) local('costas');
    };
    // A rodinha em cima dela gira o anel, no sentido e na velocidade dela. A página rola.
    const onWheel = (event: Event) => {
      if (!here('rodinha') || !claimSecret('rodinha')) return;
      const delta = (event as WheelEvent).deltaY;
      ringVel = Math.max(-1500, Math.min(1500, ringVel - delta * 4));
      ringOpen = true;
      ringOpenUntil = live.time + 1.2;
    };
    // Copiou algo na página: aceno feliz.
    // Copiou um token de cor (o botão de copiar diz qual): ela fica dessa cor por uns segundos.
    const onCopy = (event: Event) => {
      start('copied');
      const value = (event as CustomEvent<{ token?: string; value?: string }>).detail?.value;
      const token = (event as CustomEvent<{ token?: string }>).detail?.token;
      if (!value || !token || !here('cor')) return;
      const resolved = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
      if (resolved && CSS.supports('color', resolved) && claimSecret('cor')) paint(value);
    };
    let paintTimer = 0;
    const paint = (color: string) => {
      const svgElement = element as unknown as SVGSVGElement;
      svgElement.style.color = color;
      // Quase a cor do fundo da página (branco no claro, preto no escuro): ela marca, e o
      // botão põe o círculo atrás dela na superfície invertida, como uma amostra (ai-fab.css).
      // A cor vem do token: a do elemento ainda está na transição.
      const root = getComputedStyle(document.documentElement);
      const name = color.match(/^var\((--[^)]+)\)$/)?.[1];
      const own = rgbOf(name ? root.getPropertyValue(name).trim() : color);
      const page = rgbOf(root.getPropertyValue('--color-background-default').trim());
      if (own && page && contrastOf(own, page) < PAINT_MIN_CONTRAST) svgElement.dataset.backdrop = 'inverse';
      else delete svgElement.dataset.backdrop;
      window.clearTimeout(paintTimer);
      paintTimer = window.setTimeout(() => {
        svgElement.style.color = '';
        delete svgElement.dataset.backdrop;
      }, PAINT_MS);
    };
    // Voltou à aba depois de um tempo: boas-vindas.
    const onVisible = () => {
      if (document.hidden) hiddenAt = performance.now();
      else if (hiddenAt && (performance.now() - hiddenAt) / 1000 > REACT.away) start('welcome');
    };
    // Selecionou um texto: ela olha para a seleção.
    const onSelect = () => {
      const chosen = document.getSelection();
      if (!chosen || chosen.isCollapsed || !chosen.rangeCount) return;
      const box = chosen.getRangeAt(0).getBoundingClientRect();
      if (!box.width && !box.height) return;
      const rect = element.getBoundingClientRect();
      const dx = box.left + box.width / 2 - (rect.left + rect.width / 2);
      const dy = box.top + box.height / 2 - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      eyes.tx = dx / distance;
      eyes.ty = dy / distance;
      pointerAt = live.time + 1.2;
      activeAt = live.time;
    };
    // O tema trocou: susto. Às vezes, um segredo no lugar (festa, cochilo).
    const theme = new MutationObserver(() => {
      const id = place ? themeSecret() : undefined;
      if (id && here(id) && claimSecret(id)) play(cuesFor(id));
      else start('startle');
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    element.addEventListener('pointerdown', onPress);
    hitArea.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    hitArea.addEventListener('contextmenu', onMenu);
    hitArea.addEventListener('wheel', onWheel, { passive: true });
    document.addEventListener('copy', onCopy);
    window.addEventListener(PERSONA_COPIED_EVENT, onCopy);
    document.addEventListener('visibilitychange', onVisible);
    document.addEventListener('selectionchange', onSelect);

    // No primeiro dia útil do ano, fogos na primeira aparição do dia.
    let fireworks = 0;
    if (hourMood?.newYear) {
      try {
        const today = new Date().toDateString();
        // O dia só fica marcado quando os fogos saem (o efeito pode recomeçar antes).
        if (localStorage.getItem(FIREWORKS_KEY) !== today)
          fireworks = window.setTimeout(() => {
            if (localStorage.getItem(FIREWORKS_KEY) === today || !claimSecret('calendario')) return;
            localStorage.setItem(FIREWORKS_KEY, today);
            play(cuesFor('calendario'));
          }, 1500);
      } catch {
        // Sem armazenamento: sem fogos.
      }
    }

    const pose: PersonaPose = { ...PERSONA_POSES[target.current] };
    const keys = Object.keys(pose) as (keyof PersonaPose)[];
    const speed = Object.fromEntries(keys.map((key) => [key, 0])) as Record<keyof PersonaPose, number>;
    let previous = target.current;
    let drawn = '';
    let shake = 0;
    let blinkAt = 2 + Math.random() * 3;
    const [blinkMin, blinkMax] = blink.every;
    let blinkT = -1;
    let last = performance.now();
    let frame = 0;
    // Com movimento reduzido, o laço para depois de desenhar o quadro parado: volta quando o
    // estado muda, quando ela reaparece na tela ou quando o movimento volta.
    const resume = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    resumeLoop.current = resume;
    still.addEventListener('change', resume);
    // Só desenha na tela; o desenho só é trocado quando muda.
    let onScreen = true;
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) resume();
    });
    seen.observe(element);
    let markup = '';

    const tick = (now: number) => {
      // Fora da tela, não desenha (a recepção e o estúdio, depois de rolar a página).
      // Pequena (o canto e o console), 30 quadros por segundo bastam: o SVG é refeito a cada
      // quadro, e isso pesa em todas as páginas.
      if (!onScreen || (size < 80 && now - last < SMALL_FRAME_MS)) {
        if (!onScreen) last = now;
        frame = !onScreen && still.matches ? 0 : requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const current = target.current;
      // Brincando com o anel, ele se abre em partes para dar para ver o giro.
      const goal = ringOpen && PERSONA_CALM.includes(current) ? { ...PERSONA_POSES[current], ringSweep: 0.78, ringSegments: 3 } : PERSONA_POSES[current];
      live.eyes = PERSONA_LOOK.eyes;
      live.eyeStyle = PERSONA_LOOK.eyeStyle;
      live.soft = PERSONA_LOOK.soft;

      if (still.matches) {
        const key = `${current}${PERSONA_LOOK.eyes}${PERSONA_LOOK.eyeStyle}${PERSONA_LOOK.soft}`;
        if (drawn !== key) {
          g.removeAttribute('transform');
          g.innerHTML = personaMarkup(goal, { ...personaStill(current), eyes: PERSONA_LOOK.eyes, eyeStyle: PERSONA_LOOK.eyeStyle, soft: PERSONA_LOOK.soft }, uid, current);
          drawn = key;
          markup = '';
        }
        previous = current;
        frame = 0;
        return;
      }
      drawn = '';
      live.time += dt;
      const t = live.time;
      const calm = PERSONA_CALM.includes(current);

      // Mudou de estado: antecipação, eco, tremida e o corpo reage.
      if (current !== previous) {
        let growth = 0;
        for (const key of SIZES) {
          const delta = goal[key] - pose[key];
          growth = Math.max(growth, delta);
          if (delta > anticipation.growth) speed[key] = -delta * anticipation.kick;
        }
        // Cresce: achata antes (antecipação); encolhe: estica um instante.
        stretch.speed += growth > 2 ? -5 : 3;
        jelly += 0.45;
        if (PERSONA_ECHO_ON.includes(current)) live.echoes.push(0);
        if (current === 'error') shake = 1;
        // Abriu o console ou o ponteiro chegou: uma piscada de quem nota.
        if (current === 'attention' && previous === 'rest') blinkT = 0;
        if (current === 'thinking' || current === 'working') saccadeAt = 0;
        if (current === 'listening') {
          listen.side = Math.random() < 0.5 ? -1 : 1;
          listen.waveAt = t;
          listen.readX = LISTEN.start;
          listen.nodded = true;
        }
        // Humor: sai do erro cautelosa; o Pronto a deixa animada. Um erro desfaz a animação.
        if (previous === 'error' && current !== 'error') mood = { kind: 'wary', until: t + REACT.wary };
        if (current === 'error') mood = undefined;
        if (current === 'ready') mood = { kind: 'glad', until: t + REACT.glad };
        // Pronto: comemora com um pulinho.
        if (current === 'ready') act = { name: 'hop', t: 0 };
        // O ato de um segredo (com `cue`) vai até o fim. No console, a palavra dispara
        // na pausa da digitação, junto com a troca de ouvindo para pensando e falando.
        else if (!calm && !act?.cue && !queue.length) act = undefined;
        if (!calm) {
          dozing = false;
          ringOpen = false;
        }
        activeAt = t;
        previous = current;
      }

      // Mola da pose, em passos curtos para ficar estável em qualquer taxa de quadros.
      for (let left = dt; left > 0; left -= 1 / 240) {
        const h = Math.min(left, 1 / 240);
        for (const key of keys) {
          const force = SPRING.stiffness * (goal[key] - pose[key]) - SPRING.damping * speed[key];
          speed[key] += force * h;
          pose[key] += speed[key] * h;
        }
      }

      // Gira enquanto o estado pede; ao parar, termina a volta e assenta na posição de repouso.
      if (spinOf(goal) > 1) live.spin += Math.max(0, spinOf(pose)) * dt;
      else {
        const step = 360 / PERSONA_PARTS;
        const rest = Math.ceil(live.spin / step - 1e-6) * step;
        live.spin += (rest - live.spin) * (1 - Math.exp(-dt * 5));
      }
      if (live.spin > 3600) live.spin -= 3600;
      // Só o anel gira (Pensando, Trabalhando).
      live.ringTurn = (live.ringTurn + Math.max(0, pose.ringSpin) * dt) % 360;

      // Só o anel gira, empurrado por ela (brincadeira): perde velocidade aos poucos.
      ringVel *= Math.exp(-dt * 1.1);
      live.ringTurn = (live.ringTurn + ringVel * dt) % 360;

      // O humor passa sozinho.
      if (mood && t > mood.until) mood = undefined;
      const wary = mood?.kind === 'wary';
      const glad = mood?.kind === 'glad';

      // O humor forçado (estúdio) entra e sai na hora: revisto a cada segundo enquanto houver.
      const forced = moodForced();
      if ((secrets || forced || hourMood) && t - moodAt > (forced || (!secrets && hourMood) ? 1 : 60)) {
        hourMood = secrets || forced ? moodOf() : undefined;
        moodAt = t;
      }
      // Vontade própria: em estado calmo, de vez em quando faz algo; parada por muito tempo, cochila.
      // Cautelosa, não brinca; animada, brinca mais e pula mais.
      if (calm && !dozing && !act && t > actAt) {
        if (!wary) {
          const own = glad && behavior.playful ? GLAD_ACTS : behavior.acts;
          // O humor da hora muda o peso de cada ato.
          const pool = own.map(([name, weight]): [PersonaAct, number] => [name, weight * (hourMood?.weights[name] ?? 1)]);
          // Os raros (segredos) entram com peso baixo, no máximo um por sessão.
          const rares = secrets && rareLeft() ? RARE_ACTS.filter(([, id]) => here(id)) : [];
          let next = pick([...pool, ...rares.map(([name]): [PersonaAct, number] => [name, RARE_WEIGHT])]);
          for (let tries = 0; next === lastIdle && tries < 6; tries++) next = pick(pool);
          lastIdle = next;
          const rare = rares.find(([name]) => name === next)?.[1];
          // Às vezes, o ato comum vira raro: pegar a mosca (1 em 5), o espirro forte (1 em 8).
          const variant =
            secrets && rareLeft() && next === 'fly' && here('mosca') && Math.random() < 1 / 5
              ? 'mosca'
              : secrets && rareLeft() && next === 'sneeze' && here('espirro-forte') && Math.random() < 1 / 8
                ? 'espirro-forte'
                : undefined;
          if (rare || variant) spendRare(rare ?? (variant as SecretId));
          if (variant) play(cuesFor(variant as SecretId));
          else start(next);
        }
        actAt = t + random(...behavior.actEvery) * (glad ? 0.4 : 1);
      }
      if (calm && !dozing && act?.name !== 'yawn' && t - activeAt > behavior.dozeAfter * (hourMood?.dozeFactor ?? 1)) start('doze');
      // O próximo passo de um segredo, quando o anterior termina.
      if (queue.length && !act) {
        const next = queue.shift() as PersonaCue;
        start(next.act, next);
      }

      // Tímida: o ponteiro parado em cima dela (só em destaque) ou pedido pelo estúdio.
      const hovered = behavior.playful && calm && hoverSince !== undefined && t - hoverSince > REACT.shyAfter;
      if (hovered) shy = { until: t + 0.3, side: pointerSide };
      const isShy = t < shy.until;

      // Tontura: depois de rolar rápido, quando a rolagem para.
      dizzy.level *= Math.exp(-dt * 0.8);
      if (dizzy.level > REACT.dizzy && t - dizzy.lastScroll > 0.25 && act?.name !== 'dizzy') {
        act = { name: 'dizzy', t: 0 };
        dizzy.level = 0;
      }

      // Para onde os olhos querem ir.
      let wantX = eyes.tx;
      let wantY = eyes.ty;
      if (t - pointerAt > PERSONA_MOTION.wanderAfterMs / 1000 || !calm) {
        // Sem ponteiro, o olhar passeia em sacadas: pula para um ponto, fica, pula de novo.
        if (t > saccadeAt) {
          if (current === 'thinking') {
            // Pensando: olha para cima e de lado, trocando de ponto, como quem procura na memória.
            eyes.tx = random(-0.85, 0.85);
            eyes.ty = random(-0.9, -0.5);
            saccadeAt = t + random(0.5, 1.1);
          } else if (current === 'working') {
            // Trabalhando: varre de um lado para o outro, um pouco abaixo, como quem lê e monta.
            eyes.tx = eyes.tx > 0 ? random(-0.45, -0.2) : random(0.2, 0.45);
            eyes.ty = 0.3;
            saccadeAt = t + random(0.22, 0.4);
          } else {
            const center = Math.random() < 0.4;
            eyes.tx = center ? 0 : random(-0.8, 0.8);
            eyes.ty = center ? 0 : random(-0.5, 0.5);
            saccadeAt = t + random(0.7, 2.4);
          }
        }
        wantX = eyes.tx;
        wantY = eyes.ty;
      }
      // Falando, olha mais para quem lê.
      if (current === 'speaking') {
        wantX *= 0.3;
        wantY *= 0.3;
      }
      // Ouvindo, os olhos acompanham o texto que a pessoa digita, um pouco abaixo.
      if (current === 'listening') {
        wantX = listen.readX;
        wantY = 0.35;
      }
      if (t < curious.until) {
        wantX *= 0.3;
        wantY = curious.y * 0.9;
      }
      // Cautelosa: olha mais para baixo.
      if (wary && calm) wantY = Math.min(1, wantY * 0.5 + 0.45);
      // Curiosa (perguntou): olha um pouco para cima.
      if (t < cock.until) wantY = Math.min(wantY, -0.3);
      // Tímida: desvia o olhar para baixo, para o lado oposto ao ponteiro.
      if (isShy) {
        wantX = -shy.side * 0.85;
        wantY = 0.6;
      }
      const shyTilt = isShy ? shy.side * 8 : 0;
      if (dozing) {
        wantX = 0;
        wantY = 0.5;
      }

      // Os atos: cada um mexe nos olhos, no corpo e na expressão por um tempo.
      let stretchGoal = 1 + (current === 'speaking' ? talk.level * TALK.stretch : current === 'listening' ? 0 : live.impulse * 0.12);
      // O corpo pode ir além do olhar (espiar pela borda).
      let push = 0;
      let wobble = 0;
      // Olhos meio fechados por um ato ou humor (bocejo, timidez, cautela).
      let squeeze = isShy ? 0.3 : wary && calm ? 0.15 : 0;
      let hideEyes = false;
      crossing = 0;
      if (act) {
        act.t += dt;
        const p = act.t;
        switch (act.name) {
          case 'look':
            if (p < 0.2) [wantX, wantY] = [0, 0];
            else if (p < 1) [wantX, wantY] = [-0.95, -0.15];
            else if (p < 1.8) [wantX, wantY] = [0.95, -0.15];
            else [wantX, wantY] = [0, 0];
            if (p > 1.8 && p - dt <= 1.8) blinkT = 0;
            if (p > 2.3) act = undefined;
            break;
          case 'hop':
            if (p < 0.14) stretchGoal = 0.8;
            else if (!act.airborne) {
              act.airborne = true;
              lift.v = -40;
              stretch.speed += 7;
            } else if (lift.y >= 0 && lift.v >= 0) {
              lift.y = 0;
              lift.v = 0;
              stretch.speed -= 6;
              jelly += 0.45;
              act = undefined;
            }
            break;
          case 'stretch':
            face = { face: 'closed', until: t + 0.1 };
            [wantX, wantY] = [0, -0.6];
            if (p < 1.2) stretchGoal = 1.3;
            else if (p - dt < 1.2) {
              stretch.speed -= 4;
              jelly += 0.6;
            }
            if (p > 1.9) act = undefined;
            break;
          case 'wiggle':
            jelly = Math.max(jelly, 0.9 - p * 0.5);
            if (p > 1.2) act = undefined;
            break;
          case 'startle':
            if (p > 0.9) act = undefined;
            break;
          case 'dizzy': {
            // Tonta: os olhos rodam e a cabeça balança, cada vez menos.
            const fade = Math.max(0, 1 - p / 1.5);
            wantX = Math.cos(p * 11) * 0.7 * fade;
            wantY = Math.sin(p * 11) * 0.7 * fade;
            wobble = Math.sin(p * 9) * 9 * fade;
            jelly = Math.max(jelly, 0.7 * fade);
            if (p > 1.5) {
              act = undefined;
              blinkT = 0;
            }
            break;
          }
          case 'yawn':
            // Bocejo: estica para cima de olhos fechados, treme no alto, afunda e cochila.
            if (p < 1) {
              stretchGoal = 1.28;
              face = { face: 'closed', until: t + 0.1 };
              [wantX, wantY] = [0, -0.5];
              if (p > 0.7) jelly = Math.max(jelly, 0.35);
            } else if (p < 1.5) {
              stretchGoal = 0.86;
              squeeze = 0.6;
            } else {
              stretchGoal = 0.92;
              face = { face: 'closed', until: t + 0.1 };
              if (p > 2.2) fallAsleep();
            }
            break;
          case 'twirl': {
            // Na quinta cutucada: uma volta inteira, de olhos apertados.
            const k = Math.min(1, p / 0.75);
            twirl = 360 * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
            face = { face: 'squint', until: t + 0.6 };
            if (p > 0.75) {
              twirl = 0;
              jelly += 0.6;
              stretch.speed -= 4;
              act = undefined;
            }
            break;
          }
          case 'spinring': {
            // Empurra o anel e acompanha com os olhos até ele parar.
            const side = act.side ?? 1;
            if (p < 0.35) {
              [wantX, wantY] = [side * 0.9, -0.2];
              push = side * 1.5;
              stretchGoal = 0.92;
            } else if (!act.pushed) {
              act.pushed = true;
              ringVel = -side * 620;
              jelly += 0.45;
              stretch.speed += 3;
            } else {
              const angle = ((-90 - live.ringTurn) * Math.PI) / 180;
              [wantX, wantY] = [Math.cos(angle) * 0.85, Math.sin(angle) * 0.85];
              if (Math.abs(ringVel) < 25) {
                ringOpen = false;
                ringVel = 0;
                face = { face: 'happy', until: t + 0.8 };
                act = undefined;
              }
            }
            break;
          }
          case 'peek': {
            // Espia: encosta na borda do anel, olha para fora, para cima e para baixo, confere quem
            // está vendo e volta.
            const side = act.side ?? 1;
            if (p < 1.7) {
              push = side * 3.8;
              stretchGoal = 1.1;
              wobble = side * 12 * Math.min(1, p / 0.4);
              wantX = side;
              wantY = p < 0.7 ? 0 : p < 1.1 ? -0.6 : 0.5;
            } else if (p < 2.2) {
              push = side * 1.5;
              [wantX, wantY] = [0, 0];
              if (p - dt < 1.7) blinkT = 0;
            } else act = undefined;
            break;
          }
          case 'blink2':
            // Piscadinha dupla, olhando um pouco de lado.
            [wantX, wantY] = [side(act) * 0.5, -0.1];
            if (crossed(p, dt, 0.15) || crossed(p, dt, 0.45)) blinkT = 0;
            if (p > 1) act = undefined;
            break;
          case 'fly':
            // Uma mosca imaginária: os olhos seguem um oito, a cabeça vai junto; no fim, ela
            // tenta pegar com um pulinho, surpresa, e fica feliz ao cair.
            if (p < 3) {
              const a = p * 3.2;
              wantX = Math.sin(a) * 0.85 * side(act);
              wantY = Math.sin(a * 2) * 0.45 - 0.2;
              wobble = wantX * 6;
            } else if (p < 3.15) stretchGoal = 0.82;
            else if (!act.airborne) {
              act.airborne = true;
              lift.v = -30;
              stretch.speed += 6;
              face = { face: 'surprised', until: t + 0.5 };
              [wantX, wantY] = [0, -0.8];
            } else if (lift.y >= 0 && lift.v >= 0) {
              lift.y = 0;
              lift.v = 0;
              jelly += 0.4;
              face = { face: 'happy', until: t + 0.9 };
              // Pegou a mosca (um raro): fica orgulhosa.
              if (act.cue?.variant === 'catch') mood = { kind: 'glad', until: t + REACT.glad };
              act = undefined;
            } else {
              [wantX, wantY] = [0, -0.8];
              // No alto do pulo, "nhac": fecha os olhos e achata.
              if (act.cue?.variant === 'catch' && !act.pushed && lift.v > -4) {
                act.pushed = true;
                face = { face: 'closed', until: t + 0.3 };
                stretch.speed -= 6;
                jelly += 0.4;
              }
            }
            break;
          case 'hum': {
            // Cantarola: olhos felizes, a cabeça balança no ritmo, acena a cada batida e solta
            // uma ondinha do anel de vez em quando.
            face = { face: 'happy', until: t + 0.1 };
            wobble = Math.sin(p * 5.2) * 7;
            const beat = 0.6;
            if (Math.floor(p / beat) !== Math.floor((p - dt) / beat)) {
              bob.v += LISTEN.nod * 0.7;
              if (Math.floor(p / beat) % 2 === 1 && live.talkWaves.length < TALK.waveMax) live.talkWaves.push(0);
            }
            if (p > 2.6) act = undefined;
            break;
          }
          case 'sneeze':
            // Espirro: puxa o ar (estica, os olhos vão fechando), segura... atchim: achata,
            // ondula, dá um tranco e uma onda sai do anel. Depois, surpresa com o próprio espirro.
            if (p < 0.9) {
              stretchGoal = 1 + 0.25 * (p / 0.9);
              squeeze = (p / 0.9) * 0.7;
              wantY = -0.4;
            } else if (p < 1.15) {
              stretchGoal = 1.27;
              squeeze = 0.8;
              wantY = -0.5;
            } else if (!act.pushed) {
              act.pushed = true;
              stretch.speed -= 9;
              jelly += 0.9;
              lift.v = -18;
              face = { face: 'squint', until: t + 0.35 };
              if (live.talkWaves.length < TALK.waveMax) live.talkWaves.push(0);
            } else if (act.cue?.variant === 'big') {
              // O espirro forte (um raro): o anel sai rolando para a esquerda; ela olha,
              // vai buscar com pulinhos e ele volta ao lugar.
              if (crossed(p, dt, 1.2)) roll.goal = -(place === 'corner' ? 6 : Math.min(24, (40 * 48) / size));
              if (p > 1.2 && p < 2.4) [wantX, wantY] = [-1, 0.2];
              if (p < 2.4 && crossed(p, dt, 1.6)) face = { face: 'surprised', until: t + 0.6 };
              if (crossed(p, dt, 2.4) || crossed(p, dt, 2.9)) {
                lift.v = -20;
                stretch.speed += 4;
                push = -2;
              }
              if (crossed(p, dt, 3.1)) roll.goal = 0;
              if (p > 3.1) face = { face: 'happy', until: t + 0.2 };
              if (p > 4) act = undefined;
            } else if (crossed(p, dt, 1.6)) face = { face: 'surprised', until: t + 0.6 };
            else if (p > 2.4) act = undefined;
            break;
          case 'nodoff':
            // Quase cochila: os olhos pesam, a cabeça pende devagar... e ela acorda num susto.
            if (p < 2.2) {
              const k = p / 2.2;
              squeeze = k * 0.88;
              wantY = 0.5 * k;
              wantX = 0;
              stretchGoal = 1 - 0.06 * k;
              wobble = k * 6 * side(act);
            } else if (!act.pushed) {
              act.pushed = true;
              face = { face: 'surprised', until: t + 0.8 };
              stretch.speed += 6;
              jelly += 0.5;
              lift.v = -14;
            } else if (crossed(p, dt, 3)) blinkT = 0;
            else if (p > 3.3) act = undefined;
            break;
          case 'idea':
            // Uma ideia: olha para cima, de lado, pensando; pisca; e pula de olhos felizes.
            if (p < 1.4) {
              [wantX, wantY] = [0.5 * side(act), -0.75];
              if (crossed(p, dt, 0.8)) blinkT = 0;
            } else if (p < 1.55) stretchGoal = 0.82;
            else if (!act.airborne) {
              act.airborne = true;
              lift.v = -34;
              stretch.speed += 7;
              face = { face: 'happy', until: t + 1.1 };
              if (live.talkWaves.length < TALK.waveMax) live.talkWaves.push(0);
            } else if (lift.y >= 0 && lift.v >= 0) {
              lift.y = 0;
              lift.v = 0;
              jelly += 0.4;
              act = undefined;
            }
            break;
          case 'squish':
            // Massinha: achata e estica, cada vez mais rápido, e solta com uma ondulação.
            stretchGoal = 1 + Math.sin(p * (6 + p * 7)) * 0.18 * Math.min(1, p / 0.3);
            if (p > 1.6) {
              jelly += 0.6;
              face = { face: 'happy', until: t + 0.7 };
              act = undefined;
            }
            break;
          case 'phone':
            // Alô: trim-trim, dois tremores curtos do corpo e do anel; depois atende com um
            // pulinho, de olhos atentos.
            if (p < 0.32 || (p > 0.55 && p < 0.87)) {
              shake = Math.max(shake, 0.55);
              wobble = Math.sin(p * 80) * 5;
              jelly = Math.max(jelly, 0.5);
            } else if (p > 1.1) {
              face = { face: 'wide', until: t + 0.9 };
              [wantX, wantY] = [0, -0.2];
              if (p < 1.22) stretchGoal = 0.84;
              else if (jump(act, 1.22, 30)) act = undefined;
            }
            break;
          case 'cheer': {
            // Pulinho feliz. Com um lado (a outra janela, o ponteiro que voltou), olha antes.
            const lead = act.cue?.side ? 0.45 : 0;
            if (act.cue?.side) [wantX, wantY] = [act.cue.side * 0.9, -0.1];
            if (p < lead) break;
            if (p < lead + 0.12) stretchGoal = 0.82;
            else {
              face = { face: 'happy', until: t + 0.7 };
              if (jump(act, lead + 0.12, 34)) act = undefined;
            }
            break;
          }
          case 'laugh':
            // Ri: olhos felizes, balança rápido e sacode em pulinhos curtos.
            face = { face: 'happy', until: t + 0.3 };
            wobble = Math.sin(p * 24) * 6 * Math.max(0, 1 - p / 1.5);
            jelly = Math.max(jelly, 0.55);
            if (Math.floor(p / 0.17) !== Math.floor((p - dt) / 0.17)) bob.v += LISTEN.nod * 0.55;
            if (p > 1.5) act = undefined;
            break;
          case 'dance': {
            // Dança: balança de um lado para o outro no ritmo e dá um pulinho a cada batida.
            const beat = 0.6;
            face = { face: 'happy', until: t + 0.3 };
            wobble = Math.sin((p / beat) * Math.PI) * 11;
            [wantX, wantY] = [Math.sin((p / beat) * Math.PI) * 0.6, -0.1];
            if (Math.floor(p / beat) !== Math.floor((p - dt) / beat)) {
              lift.v = -18;
              stretch.speed += 3;
              jelly += 0.2;
            }
            if (p > 3) act = undefined;
            break;
          }
          case 'stomp':
            // Impaciente: olhos apertados e batidas curtas, como quem bate o pé.
            face = { face: 'squint', until: t + 0.3 };
            wantY = 0.3;
            wobble = Math.sin(p * 14) * 3;
            if (Math.floor(p / 0.24) !== Math.floor((p - dt) / 0.24)) {
              lift.v = -11;
              stretch.speed -= 3;
            }
            if (p > 1.5) act = undefined;
            break;
          case 'faint':
            // Finge que desmaia: amolece, achata de olhos fechados e fica assim 1,5 s.
            face = { face: 'closed', until: t + 0.1 };
            [wantX, wantY] = [0, 0.6];
            stretchGoal = p < 0.25 ? 0.9 : 0.64;
            if (crossed(p, dt, 0.25)) jelly += 0.6;
            if (p > 1.75) act = undefined;
            break;
          case 'pet': {
            // Carinho: fecha os olhos, feliz, e inclina na direção do ponteiro.
            const k = Math.min(1, p / 0.3) * Math.min(1, Math.max(0, (1.6 - p) / 0.3));
            face = { face: 'happy', until: t + 0.2 };
            wobble = side(act) * 11 * k;
            [wantX, wantY] = [side(act) * 0.4 * k, 0.1];
            stretchGoal = 1 - 0.05 * k;
            if (p > 1.6) act = undefined;
            break;
          }
          case 'turn':
            // De costas: afina ao virar, fica só o corpo (sem olhos) e vira de volta.
            if (p < 0.15 || (p > 1.65 && p < 1.8)) stretchGoal = 1.35;
            if (p > 0.1 && p < 1.7) hideEyes = true;
            if (crossed(p, dt, 1.7)) jelly += 0.4;
            if (p > 1.9) act = undefined;
            break;
          case 'cross': {
            // Vesga: os olhos se juntam no meio, e ela pisca para desvesgar.
            crossing = Math.min(1, p / 0.25) * Math.min(1, Math.max(0, (1.4 - p) / 0.25));
            [wantX, wantY] = [0, 0];
            if (crossed(p, dt, 1.4)) blinkT = 0;
            if (p > 1.4) act = undefined;
            break;
          }
          case 'sling':
            // O estilingue, sem o gesto (o estúdio): é puxada de lado e solta.
            if (p < 0.6) {
              pull.gx = -GESTURE.reach * 0.85 * side(act) * Math.min(1, p / 0.4);
              pull.gy = GESTURE.reach * 0.35 * Math.min(1, p / 0.4);
            } else if (!act.pushed) {
              act.pushed = true;
              pull.gx = 0;
              pull.gy = 0;
              pull.slow = false;
              lift.v = -30;
              jelly += 0.8;
              face = { face: 'happy', until: t + 1 };
            } else if (p > 1.6) act = undefined;
            break;
          case 'party': {
            // Festa: três pulinhos felizes, cada um com o eco do anel, piscando entre eles. A
            // grande (código Konami) tem cinco, com dois ecos cada: uma chuva de ecos.
            const big = act.cue?.variant === 'big';
            face = { face: 'happy', until: t + 0.3 };
            if (jump(act, (act.n ?? 0) * (big ? 0.45 : 0.55) + 0.1, 30)) {
              act.n = (act.n ?? 0) + 1;
              act.airborne = false;
              live.echoes.push(0);
              if (big) live.talkWaves.push(0);
              blinkT = 0;
              if (act.n >= (big ? 5 : 3)) act = undefined;
            }
            break;
          }
          case 'hiccup':
            // Soluço: por uns 4 s, pulinhos curtos em ritmo irregular, surpresa a cada um.
            if (p >= (act.next ?? 0.2)) {
              lift.v = -15;
              stretch.speed += 4;
              jelly += 0.25;
              face = { face: 'surprised', until: t + 0.18 };
              act.next = p + random(0.45, 1);
            }
            if (p > 4) act = undefined;
            break;
          case 'bubble':
            // Bolha de sabão: enche (estica), sopra uma bolha e a acompanha com os olhos até estourar.
            if (p < 0.4) stretchGoal = 1 + p * 0.3;
            else if (!act.pushed) {
              act.pushed = true;
              live.bubbles?.push(0);
              stretch.speed -= 4;
              jelly += 0.3;
            } else {
              const bubble = live.bubbles?.[0];
              [wantX, wantY] = [bubble === undefined ? 0 : Math.sin(bubble * 7) * 0.3, -1];
              if (bubble === undefined) {
                face = { face: 'happy', until: t + 0.8 };
                act = undefined;
              }
            }
            break;
          case 'glance':
            // Olha para um lado (a seta, o foco) por 1 s e pisca ao voltar. Com um lado (virou o
            // celular), gira junto com uma mola, passa um pouco e volta.
            [wantX, wantY] = [act.cue?.x ?? 0, act.cue?.y ?? 0];
            if (act.cue?.side) twirl = act.cue.side * 24 * Math.sin(Math.min(1, p / 0.25) * Math.PI * 0.6) * Math.max(0, Math.min(1, (1.2 - p) / 0.3));
            if (p > 1.2 || (!act.cue?.side && p > 1)) {
              twirl = 0;
              blinkT = 0;
              act = undefined;
            }
            break;
          case 'rewind': {
            // Desfazer: uma volta para trás, de olhos apertados, com o olhar correndo de volta.
            const k = Math.min(1, p / 0.7);
            twirl = -360 * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
            face = { face: 'squint', until: t + 0.2 };
            wantX = 0.9 - 1.8 * k;
            if (p > 0.7) {
              twirl = 0;
              jelly += 0.5;
              act = undefined;
            }
            break;
          }
          case 'squeeze':
            // Espremida: fica fina de olhos apertados e volta com um balanço.
            stretchGoal = p < 0.9 ? 1.38 : 1;
            if (p < 0.9) face = { face: 'squint', until: t + 0.1 };
            if (crossed(p, dt, 0.9)) jelly += 0.6;
            if (p > 1.3) act = undefined;
            break;
          default:
            act = undefined;
        }
      }
      if (dozing) stretchGoal = 0.94 + 0.05 * Math.sin(t * 1.3);
      // Cochilando há mais de 20 s, às vezes ronca (um raro): um eco lento a cada respiração.
      if (dozing && !snoring && secrets && t - dozeSince > 20 && here('ronco') && rareLeft()) {
        snoring = true;
        spendRare('ronco');
      }
      if (!dozing) snoring = false;
      else if (snoring && Math.floor((t * 1.3) / (2 * Math.PI)) !== Math.floor(((t - dt) * 1.3) / (2 * Math.PI)) && live.talkWaves.length < TALK.waveMax)
        live.talkWaves.push(0);
      if (ringOpen && act?.name !== 'spinring' && t > ringOpenUntil) ringOpen = false;
      // Segurada, vira massinha e achata enquanto o botão estiver pressionado.
      if (hold.held && !hold.drag) {
        stretchGoal = 0.72;
        squeeze = Math.max(squeeze, 0.5);
        jelly = Math.max(jelly, 0.3);
      }
      // Puxada: estica na direção do ponteiro e olha para lá; solta, volta pela mola.
      const pullSpring = pull.slow ? 20 : 7;
      pull.vx += (170 * (pull.gx - pull.x) - pullSpring * pull.vx) * dt;
      pull.vy += (170 * (pull.gy - pull.y) - pullSpring * pull.vy) * dt;
      pull.x += pull.vx * dt;
      pull.y += pull.vy * dt;
      const pulled = Math.hypot(pull.x, pull.y);
      if (pulled > 0.3) {
        stretchGoal += ((Math.abs(pull.y) - Math.abs(pull.x)) / GESTURE.reach) * 0.25;
        wobble += pull.x * 2;
        if (hold.drag) [wantX, wantY] = [pull.x / pulled, pull.y / pulled];
      }
      // Bem perto do rosto e parado: vesga.
      if (near.since !== undefined && performance.now() - near.since > GESTURE.nearMs) {
        near.since = Infinity;
        local('vesga');
      }

      // Olhos rápidos; o corpo vai depois, mais devagar e menos longe.
      // Rolando rápido, os olhos atrasam (começa a tontura).
      const eyeEase = 1 - Math.exp(-dt * BODY.eyesRate * (1 - dizzy.level * 0.8));
      eyes.x += (wantX - eyes.x) * eyeEase;
      eyes.y += (wantY - eyes.y) * eyeEase;
      const bodyEase = 1 - Math.exp(-dt * BODY.bodyRate * (push ? 2 : 1));
      body.x += (wantX * 0.85 + push - body.x) * bodyEase;
      body.y += (wantY * 0.85 - body.y) * bodyEase;
      live.lookX = eyes.x;
      live.lookY = eyes.y;
      live.gazeX = body.x;
      live.gazeY = body.y;

      // Piscada: de vez em quando, às vezes dupla. Cochilando, os olhos já estão fechados.
      if (calm && !dozing && blinkT < 0 && t > blinkAt) {
        blinkT = 0;
        // Animada, pisca feliz.
        if (glad) face = { face: 'happy', until: t + 0.4 };
      }
      if (blinkT >= 0) {
        blinkT += dt;
        live.blink = blinkT < blink.seconds ? Math.sin((Math.PI * blinkT) / blink.seconds) : 0;
        if (blinkT >= blink.seconds) {
          blinkT = -1;
          blinkAt = t + (Math.random() < blink.double ? 0.12 : blinkMin + Math.random() * (blinkMax - blinkMin));
        }
      } else live.blink = 0;
      // Trabalhando: os olhos ficam um pouco apertados, concentrados.
      if (current === 'working') live.blink = Math.max(live.blink, 0.3);
      live.blink = Math.max(live.blink, squeeze);

      // O corpo: achatar e esticar, o pulo, a ondulação e o anel atrasado.
      stretch.speed += (BODY.stretch.stiffness * (stretchGoal - stretch.value) - BODY.stretch.damping * stretch.speed) * dt;
      stretch.value += stretch.speed * dt;
      if (act?.name === 'hop' || lift.y < 0 || lift.v !== 0) {
        lift.v += BODY.gravity * dt;
        lift.y = Math.min(0, lift.y + lift.v * dt);
        if (lift.y >= 0 && lift.v > 0 && act?.name !== 'hop') lift.v = 0;
      }
      jelly = Math.min(1.2, jelly) * Math.exp(-dt * 2.4);
      // O anel rolando (espirro forte): vai para o lado e gira na proporção do caminho.
      live.bubbles = (live.bubbles ?? []).map((progress) => progress + dt / 2).filter((progress) => progress < 1);
      const ringGoal = { x: roll.goal + live.gazeX * pose.gaze * 0.35, y: live.gazeY * pose.gaze * 0.35, stretch: 1 + (stretch.value - 1) * 0.25 };
      ring.vx += (BODY.ring.stiffness * (ringGoal.x - ring.x) - BODY.ring.damping * ring.vx) * dt;
      ring.vy += (BODY.ring.stiffness * (ringGoal.y - ring.y) - BODY.ring.damping * ring.vy) * dt;
      ring.vs += (BODY.ring.stiffness * (ringGoal.stretch - ring.stretch) - BODY.ring.damping * ring.vs) * dt;
      ring.x += ring.vx * dt;
      if (roll.goal || roll.last) {
        live.ringTurn = (live.ringTurn + ((ring.x - roll.last) / 16) * (180 / Math.PI) + 360) % 360;
        roll.last = Math.abs(ring.x) < 0.05 && !roll.goal ? 0 : ring.x;
      }
      ring.y += ring.vy * dt;
      ring.stretch += ring.vs * dt;
      const bobGoal = current === 'speaking' ? -talk.level * TALK.bob : 0;
      bob.v += (300 * (bobGoal - bob.y) - 16 * bob.v) * dt;
      bob.y += bob.v * dt;
      live.bob = bob.y;
      // A cabeça inclina ouvindo e mais ainda curiosa (perguntou); tonta, balança.
      const tiltGoal = (current === 'listening' ? listen.side * LISTEN.tilt : 0) + (t < cock.until ? listen.side * REACT.curiousTilt : 0);
      listen.tilt += (tiltGoal - listen.tilt) * (1 - Math.exp(-dt * LISTEN.tiltRate));
      live.headTilt = listen.tilt + wobble + shyTilt;
      // Afastar-se (cutucada) e voltar devagar.
      if (t > dodge.until) dodge.goal = 0;
      dodge.v += (60 * (dodge.goal - dodge.x) - 9 * dodge.v) * dt;
      dodge.x += dodge.v * dt;
      // Encolhe tímida ou cautelosa.
      scale.value += ((isShy ? 0.88 : wary && calm ? 0.92 : 1) - scale.value) * (1 - Math.exp(-dt * 5));
      // Ouvindo: o eco ao contrário entra no anel, um de tempos em tempos e um a cada tecla.
      if (current === 'listening' && t > listen.waveAt && t - listen.lastKey > LISTEN.pause && live.waves.length < LISTEN.waveMax) {
        live.waves.push(0);
        listen.lastWave = t;
        listen.waveAt = t + LISTEN.waveEvery;
      }
      live.talkWaves = live.talkWaves.map((progress) => progress + dt / TALK.waveSeconds).filter((progress) => progress < 1);
      live.waves = live.waves.map((progress) => progress + dt / LISTEN.waveSeconds).filter((progress) => progress < 1);
      live.stretch = stretch.value;
      live.jelly = jelly;
      live.ringX = ring.x;
      live.ringY = ring.y;
      live.ringStretch = ring.stretch;
      live.face = face && t < face.until ? face.face : dozing ? 'closed' : undefined;
      live.cross = crossing;
      if (hideEyes) live.eyes = false;

      live.echoes = live.echoes.map((progress) => progress + dt / PERSONA_MOTION.echoSeconds).filter((progress) => progress < 1);

      if (signal) {
        live.impulse = signal.current.impulse;
        // Uma tecla: o estímulo subiu desde o último quadro.
        const keyed = signal.current.impulse > listen.lastRaw + 0.05;
        signal.current.impulse = Math.max(0, signal.current.impulse - dt * PERSONA_MOTION.impulse.decay);
        listen.lastRaw = signal.current.impulse;
        if (current === 'listening') {
          if (keyed) {
            // Cochilou (tchau, boa noite) e a pessoa voltou a digitar: acorda.
            if (dozing) dozing = false;
            if (t - listen.lastWave > LISTEN.waveGap && live.waves.length < LISTEN.waveMax) {
              live.waves.push(0);
              listen.lastWave = t;
            }
            listen.readX += LISTEN.step;
            if (listen.readX > LISTEN.end) listen.readX = LISTEN.start;
            listen.lastKey = t;
            listen.nodded = false;
          }
          // Parou de digitar: "uhum".
          if (!listen.nodded && t - listen.lastKey > LISTEN.pause) {
            listen.nodded = true;
            bob.v += LISTEN.nod;
            blinkT = 0;
          }
          live.impulse = 0;
        }
        // Falando: as vogais só dizem que ela está falando; o ritmo é o das sílabas.
        talk.level *= Math.exp(-dt * TALK.decay);
        if (current === 'speaking') {
          if (live.impulse > 0.2 && t > talk.next) {
            talk.level = random(...TALK.strength);
            if (talk.level > TALK.strong && t - talk.lastWave > TALK.waveGap && live.talkWaves.length < TALK.waveMax) {
              live.talkWaves.push(0);
              talk.lastWave = t;
            }
            talk.next = t + random(...TALK.gap);
          }
          live.impulse = talk.level * TALK.pulse;
        }
        // Os olhos se apertam um pouco nas sílabas fortes, como quem fala sorrindo.
        if (current === 'speaking') live.blink = Math.max(live.blink, talk.level * TALK.squeeze);
        if (signal.current.act) {
          start(signal.current.act);
          signal.current.act = undefined;
          activeAt = t;
        }
        if (signal.current.cues) {
          play(signal.current.cues);
          signal.current.cues = undefined;
        }
        if (signal.current.paint) {
          start('copied');
          paint(signal.current.paint);
          signal.current.paint = undefined;
        }
      } else live.impulse = 0;
      shake = Math.max(0, shake - dt * SHAKE.decay);

      const shift = Math.sin(t * 50) * shake * SHAKE.amplitude + dodge.x + (isShy ? -shy.side * 1.2 : 0);
      g.setAttribute(
        'transform',
        `translate(${(shift + pull.x).toFixed(2)} ${((live.soft ? lift.y : 0) + pull.y).toFixed(2)}) rotate(${twirl.toFixed(1)}) scale(${scale.value.toFixed(3)})`,
      );
      const next = personaMarkup(pose, live, uid, current);
      if (next !== markup) {
        g.innerHTML = next;
        markup = next;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resumeLoop.current = undefined;
      still.removeEventListener('change', resume);
      theme.disconnect();
      seen.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      element.removeEventListener('pointerdown', onPress);
      hitArea.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      hitArea.removeEventListener('contextmenu', onMenu);
      hitArea.removeEventListener('wheel', onWheel);
      hitArea.removeEventListener('click', swallow, { capture: true });
      window.clearTimeout(hold.timer);
      // A cor do token não fica presa se o efeito recomeçar no meio dela.
      window.clearTimeout(paintTimer);
      (element as unknown as SVGSVGElement).style.color = '';
      delete (element as unknown as SVGSVGElement).dataset.backdrop;
      window.clearTimeout(fireworks);
      document.removeEventListener('copy', onCopy);
      window.removeEventListener(PERSONA_COPIED_EVENT, onCopy);
      document.removeEventListener('visibilitychange', onVisible);
      document.removeEventListener('selectionchange', onSelect);
      fire.current = undefined;
    };
  }, [signal, uid, behavior, secrets, size]);
  useEffect(() => resumeLoop.current?.(), [state]);

  return (
    <svg
      ref={svg}
      className="persona"
      data-state={state}
      width={size}
      height={size}
      viewBox="-24 -24 48 48"
      aria-hidden="true"
    >
      <g ref={group} />
    </svg>
  );
}

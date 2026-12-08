/**
 * A personalidade do Giro para IA: uma marca simples e fixa, e um vocabulário de estados
 * com nome, todos variações da mesma geometria. É o que permite reconhecer, desenhar,
 * documentar e replicar.
 *
 * A marca: um anel na cor da marca e uma forma viva no centro. Em repouso, a forma é um
 * disco. Nos estados, ela pulsa, se divide em par, vira losango ou quadrado e enche o anel;
 * o anel se divide em partes iguais quando ela pensa e trabalha. Toda forma do centro é um
 * retângulo arredondado (largura, altura, cantos e giro), e tudo é simétrico.
 *
 * Fonte única: o componente animado (Persona.tsx) e a folha de estados (/ia/personalidade)
 * desenham com `markup`, então o que se vê na folha é o que roda. Geometria num quadro de
 * 48 × 48, com o centro em (0, 0). A cor é `currentColor` (a cor da marca, ver ai-fab.css).
 */
import type { PersonaAct } from '../components/ai/Persona';

export type PersonaState = 'rest' | 'attention' | 'speaking' | 'listening' | 'thinking' | 'found' | 'working' | 'ready' | 'error';

export const PERSONA_ORDER: PersonaState[] = ['rest', 'attention', 'speaking', 'listening', 'thinking', 'found', 'working', 'ready', 'error'];

/** O que cada estado é e quando acontece. */
export const PERSONA_STATES: Record<PersonaState, { label: string; when: string }> = {
  rest: { label: 'Repouso', when: 'Fechado, no canto. Pisca de vez em quando.' },
  attention: { label: 'Atenção', when: 'Hover, foco ou console aberto. Olha para o ponteiro.' },
  speaking: { label: 'Falando', when: 'Enquanto escreve a fala. Pulsa a cada sílaba.' },
  listening: { label: 'Ouvindo', when: 'A pessoa escreve a tarefa. Pulsa a cada tecla.' },
  thinking: { label: 'Pensando', when: 'Lendo a tarefa e buscando as páginas.' },
  found: { label: 'Encontrou', when: 'Achou no Giro um componente ou uma diretriz. Solta um eco.' },
  working: { label: 'Trabalhando', when: 'Montando o texto para a IA.' },
  ready: { label: 'Pronto', when: 'Copiado. Enche o anel e solta um eco.' },
  error: { label: 'Erro', when: 'Não deu para copiar. Encolhe e treme.' },
};

/**
 * A expressão dos olhos. Os olhos são recortes na forma, na geometria do Giro: a marca
 * continua com uma cor só e simétrica. As decisões estão em docs/persona-viva.md.
 */
export type PersonaFace = 'open' | 'wide' | 'surprised' | 'happy' | 'closed' | 'squint';

/** O desenho dos olhos. */
export type PersonaEyeStyle = 'dots' | 'big';

/**
 * As medidas de cada estilo, para a forma de 18. Largura e altura de cada olho, a
 * distância do centro de cada um ao meio do rosto, o canto, a altura no rosto, quanto o olhar
 * anda e a espessura do traço nas expressões desenhadas (feliz, fechado, apertado).
 */
const EYE_STYLES: Record<PersonaEyeStyle, { w: number; h: number; gap: number; corner: number; y: number; travel: number; rise: number; stroke: number; depth: number }> = {
  dots: { w: 2.7, h: 3.7, gap: 3.4, corner: 1, y: -0.7, travel: 0.75, rise: 0.32, stroke: 0.5, depth: 0 },
  // Do tamanho dos pontos, mas quadrados de cantos arredondados.
  big: { w: 3.3, h: 3.6, gap: 2.9, corner: 0.72, y: -0.7, travel: 0.75, rise: 0.3, stroke: 0.42, depth: 0.1 },
};

/** A expressão de cada estado (um ato pode trocar por um instante). */
export const PERSONA_FACES: Record<PersonaState, PersonaFace> = {
  rest: 'open',
  attention: 'open',
  speaking: 'open',
  listening: 'wide',
  thinking: 'open',
  found: 'happy',
  working: 'open',
  ready: 'happy',
  error: 'squint',
};

/** O que muda com o tempo e com a interação; zero no quadro parado da folha. */
export interface PersonaLive {
  /** Segundos desde o início. */
  time: number;
  /** Giro acumulado (graus), já levado ao repouso quando o estado para de girar. */
  spin: number;
  /** Para onde olha: -1 a 1 em cada eixo. */
  gazeX: number;
  gazeY: number;
  /** Estímulo (tecla, sílaba da fala): 0 a 1, decai sozinho. */
  impulse: number;
  /** Piscada em repouso: 0 = aberta, 1 = no fundo da piscada. */
  blink: number;
  /** Ecos que saem do anel ao encontrar e ao terminar: o progresso de cada um, de 0 a 1. */
  echoes: number[];
  /** Para onde os olhos olham (-1 a 1). Vão na frente; o corpo segue depois. */
  lookX: number;
  lookY: number;
  /** Achatar e esticar. 1 = normal; acima de 1 estica na vertical e afina, com a mesma área. */
  stretch: number;
  /** O anel atrasado em relação ao corpo, no quadro de 48, e o quanto ele estica. */
  ringX: number;
  ringY: number;
  ringStretch: number;
  /** O contorno ondula como gelatina (0 = parado). */
  jelly: number;
  /** O aceno da fala: o corpo sobe e desce dentro do anel, no quadro de 48. */
  bob: number;
  /** Quanto o anel já girou sozinho, em graus. */
  ringTurn: number;
  /** A cabeça inclinada, em graus (ouvindo). Gira o corpo e os olhos juntos. */
  headTilt: number;
  /** O eco ao contrário (ouvindo): ondas que vêm de fora e entram no anel. O progresso de cada uma, de 0 a 1. */
  waves: number[];
  /** As ondas da fala, saindo do anel nas sílabas fortes. O progresso de cada uma, de 0 a 1. */
  talkWaves: number[];
  /** A expressão agora (vazio = a do estado). */
  face?: PersonaFace;
  /** Vesga (um segredo): 0 = normal, 1 = os olhos juntos no meio. */
  cross?: number;
  /** Bolhas de sabão (um segredo): o progresso de cada uma, de 0 a 1, e até onde sobem. */
  bubbles?: number[];
  bubbleRise?: number;
  /** As chaves do laboratório. */
  eyes: boolean;
  /** Pontos (pequenos e afastados) ou grandes (quadrados de cantos redondos, juntos, quase o rosto todo). */
  eyeStyle: PersonaEyeStyle;
  soft: boolean;
}

export const STILL: PersonaLive = {
  time: 0,
  spin: 0,
  gazeX: 0,
  gazeY: 0,
  impulse: 0,
  blink: 0,
  echoes: [],
  lookX: 0,
  lookY: 0,
  stretch: 1,
  ringX: 0,
  ringY: 0,
  ringStretch: 1,
  jelly: 0,
  bob: 0,
  ringTurn: 0,
  headTilt: 0,
  waves: [],
  talkWaves: [],
  eyes: true,
  eyeStyle: 'big',
  soft: true,
};

/**
 * O quadro parado de um estado (folha, SVG baixado, movimento reduzido). Pensando fica com
 * meia volta: os dois pontos entre os arcos dos lados, simétrico nos dois eixos. Sem ela,
 * os arcos ficam em cima e embaixo dos pontos e o quadro lembra um rosto. Meia volta é uma
 * posição em que a animação também assenta (PERSONA_PARTS).
 */
export const personaStill = (state: PersonaState): PersonaLive =>
  state === 'thinking'
    ? { ...STILL, lookX: 0.55, lookY: -0.7 }
    : state === 'working'
      ? { ...STILL, blink: 0.3, lookY: 0.3 }
      : state === 'speaking'
      ? { ...STILL, bob: -1.4, blink: 0.35, stretch: 1.06, talkWaves: [0.4] }
      : state === 'listening'
        ? { ...STILL, headTilt: 8, lookX: 0.2, lookY: 0.35, waves: [0.35, 0.7] }
        : STILL;

/** Uma pose: os números que desenham um estado. */
export interface PersonaPose {
  /** O anel: espessura, quanto de cada parte está desenhado (1 = fechado) e em quantas partes. */
  ringWidth: number;
  ringSweep: number;
  ringSegments: number;
  /** A forma do centro: um retângulo arredondado. Cantos: 1 = disco, 0 = quadrado. */
  shapeW: number;
  shapeH: number;
  corner: number;
  /** Giro da forma, em graus. */
  tilt: number;
  /** A forma passeia em volta do centro, em par: raio da volta (0 = no centro). */
  orbit: number;
  /** Giro contínuo, em graus por segundo: a forma gira e passeia; o anel gira ao contrário. */
  spin: number;
  /** Quanto a forma vai na direção do ponteiro. */
  gaze: number;
  /** Brilho da forma. */
  glow: number;
  /** O segundo anel, fino, por fora (0 = apagado). */
  halo: number;
  /** Só o anel gira, em graus por segundo (Pensando, Trabalhando); o corpo e o rosto ficam. */
  ringSpin: number;
  /** Os olhos (0 = sem olhos; some quando a forma vira par ou gira). */
  eyes: number;
}

/**
 * As medidas fixas, no quadro de 48: o anel, até onde a forma do centro pode chegar (sobra
 * um respiro até o anel), o segundo anel e até onde o eco vai.
 */
export const PERSONA_GEOMETRY = { frame: 48, ring: 16, inside: 13.5, halo: 21.5, echoReach: 7 };
const RING = PERSONA_GEOMETRY.ring;
const INSIDE = PERSONA_GEOMETRY.inside;

/**
 * O movimento: o componente animado (Persona.tsx) e a fala (Typed.tsx) usam estes números,
 * e a página da personalidade mostra os mesmos.
 */
export const PERSONA_MOTION = {
  /** Mola entre as poses: pouco amortecida de propósito, passa cerca de 15% do ponto e assenta. */
  spring: { stiffness: 210, damping: 15 },
  /** Antes de crescer mais que `growth`, encolhe um instante (velocidade = -crescimento × `kick`). */
  anticipation: { growth: 2.5, kick: 3 },
  /** Respiração em repouso: velocidade (rad/s) e quanto o tamanho varia. */
  breathe: { speed: 1.6, amount: 0.04 },
  /** Estímulo (tecla, sílaba): quanto a forma cresce no pico e quanto cai por segundo. */
  impulse: { grow: 0.4, decay: 4, key: 0.22, syllable: 0.55 },
  /** Piscada: duração, intervalo (s) e chance de piscar duas vezes. */
  blink: { seconds: 0.16, every: [3, 6] as const, double: 0.2 },
  /** Sem ponteiro por este tempo (ms), o olhar passeia. */
  wanderAfterMs: 2500,
  /** O eco: duração (s). */
  echoSeconds: 0.9,
  /** Tremida no erro: amplitude no quadro de 48 e quanto cai por segundo. */
  shake: { amplitude: 2.4, decay: 1.8 },
  /** A fala: passo por letra (ms), variação, pausas e o tempo de leitura de uma frase longa. */
  // No ritmo de quem fala (umas 15 a 20 letras por segundo), não de quem imprime.
  typing: { minMs: 45, maxMs: 70, sentenceMs: 3200, jitter: [0.6, 1.4] as const, commaMs: 280, periodMs: 520 },
  /**
   * O corpo macio: a mola do esticar, a do anel (que chega por último) e a gravidade dos pulos.
   * Os olhos vão rápido (sacada); o corpo vai devagar, depois deles.
   */
  body: { stretch: { stiffness: 240, damping: 8 }, ring: { stiffness: 110, damping: 9 }, gravity: 320, eyesRate: 22, bodyRate: 3.2 },
  /**
   * Vontade própria: de quanto em quanto tempo (s) ela faz algo sozinha e depois de quanto
   * tempo parada ela cochila. No canto (pequena) e em destaque (a recepção, o laboratório).
   */
  idle: { corner: { every: [8, 18] as const, dozeAfter: 180 }, featured: { every: [4, 9] as const, dozeAfter: 40 } },
  /** O que ela faz sozinha e o peso de cada ato no sorteio. */
  idleActs: [
    ['look', 0.18],
    ['blink2', 0.12],
    ['wiggle', 0.1],
    ['hum', 0.1],
    ['fly', 0.09],
    ['hop', 0.08],
    ['idea', 0.07],
    ['squish', 0.06],
    ['spinring', 0.06],
    ['peek', 0.06],
    ['stretch', 0.05],
    ['nodoff', 0.04],
    ['sneeze', 0.03],
  ] as [PersonaAct, number][],
};

/** Estados que soltam o eco, a assinatura dela. */
export const PERSONA_ECHO_ON: PersonaState[] = ['found', 'ready'];
/** Estados calmos: neles ela pisca e o olhar passeia. */
export const PERSONA_CALM: PersonaState[] = ['rest', 'attention'];

const REST: PersonaPose = {
  ringWidth: 2,
  ringSweep: 1,
  ringSegments: 1,
  shapeW: 18,
  shapeH: 18,
  corner: 1,
  tilt: 0,
  orbit: 0,
  spin: 0,
  gaze: 1,
  glow: 0,
  halo: 0,
  ringSpin: 0,
  eyes: 1,
};

// Encontrou é um quadrado de cantos bem redondos sem giro
// (era losango, onde os olhos ficavam tortos) e o erro fica com 14 (era 8): cabem os olhos.
export const PERSONA_POSES: Record<PersonaState, PersonaPose> = {
  rest: REST,
  attention: { ...REST, gaze: 1.8, halo: 0.45 },
  // Falando e ouvindo, a forma continua disco: muda o tamanho e pulsa.
  // Falando fica do tamanho do repouso; fala com o corpo (aceno) e os olhos.
  speaking: { ...REST, halo: 0 },
  // Ouvindo é quieto: cabeça inclinada, olhos no texto e o eco ao contrário entrando no anel.
  listening: { ...REST, shapeW: 19, shapeH: 19, halo: 0 },
  // Pensando e trabalhando mantêm o rosto. Só o anel se divide e gira; os olhos dizem o resto.
  thinking: { ...REST, ringSweep: 0.72, ringSegments: 2, ringSpin: 170, gaze: 1 },
  found: { ...REST, shapeW: 19, shapeH: 17, corner: 0.6, gaze: 0, glow: 0.35 },
  working: { ...REST, ringSweep: 0.55, ringSegments: 4, ringSpin: 320, shapeW: 16, shapeH: 16, corner: 0.75, gaze: 0.3 },
  ready: { ...REST, shapeW: 25, shapeH: 25, gaze: 0, glow: 0.5 },
  error: { ...REST, shapeW: 14, shapeH: 14, gaze: 0 },
};

/** Graus por segundo de giro de uma pose (0 = parada). */
export const spinOf = (pose: PersonaPose) => pose.spin;
/** Parada, a forma é disco, losango ou quadrado: iguais a cada meia volta. O giro assenta aí. */
export const PERSONA_PARTS = 2;

const round = (value: number) => Math.round(value * 100) / 100;
const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

/**
 * Um anel de raio `r`, inteiro ou em partes iguais. Cada parte fica centrada no seu eixo
 * (a primeira no ângulo `turn`): com 2 ou 4 partes, o desenho é simétrico.
 */
const ring = (r: number, width: number, sweep: number, segments: number, turn: number, extra = '') => {
  const parts = Math.max(1, Math.round(segments));
  const period = (2 * Math.PI * r) / parts;
  const dash = period * clamp(sweep);
  const dashArray = period - dash < 0.05 ? '' : ` stroke-dasharray="${round(dash)} ${round(period - dash)}"`;
  const center = (clamp(sweep) * 180) / parts;
  return `<circle r="${r}" fill="none" stroke="currentColor" stroke-width="${round(width)}" stroke-linecap="round"${dashArray} transform="rotate(${round(turn - center)})"${extra}/>`;
};

/** O eco, a assinatura dela: uma onda fina que sai do anel, cresce, desacelera e some. */
const echo = (echoes: number[]) =>
  echoes
    .map((progress) => {
      const eased = 1 - (1 - progress) ** 3;
      return `<circle r="${round(RING + eased * PERSONA_GEOMETRY.echoReach)}" fill="none" stroke="currentColor" stroke-width="1.6" opacity="${round((1 - progress) * 0.9)}"/>`;
    })
    .join('');

/** Brilho: o mesmo desenho, desfocado por trás. */
const glow = (uid: string, amount: number, body: string) =>
  amount > 0.01
    ? `<defs><filter id="${uid}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter></defs><g filter="url(#${uid})" opacity="${round(clamp(amount) * 0.85)}">${body}</g>`
    : '';

/**
 * O contorno macio. Uma superelipse (cantos 1 = círculo, 0 = quase quadrado) com
 * uma ondulação que se move pelo contorno, como gelatina. 64 pontos ligados por curvas.
 */
const softBody = (w: number, h: number, corner: number, jelly: number, time: number) => {
  const n = 2 + (1 - corner) * 6;
  const points: [number, number][] = [];
  const count = 64;
  for (let i = 0; i < count; i++) {
    const theta = (2 * Math.PI * i) / count;
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    // Ondula só depois de um estímulo; em repouso, o contorno é limpo.
    const wobble =
      1 + Math.min(1, jelly) * (0.05 * Math.sin(3 * theta + time * 7.3) + 0.03 * Math.sin(2 * theta - time * 5.1));
    points.push([
      (w / 2) * Math.sign(c) * Math.abs(c) ** (2 / n) * wobble,
      (h / 2) * Math.sign(s) * Math.abs(s) ** (2 / n) * wobble,
    ]);
  }
  const mid = (a: [number, number], b: [number, number]) => `${round((a[0] + b[0]) / 2)} ${round((a[1] + b[1]) / 2)}`;
  let d = `M${mid(points[count - 1], points[0])}`;
  for (let i = 0; i < count; i++) d += `Q${round(points[i][0])} ${round(points[i][1])} ${mid(points[i], points[(i + 1) % count])}`;
  return `${d}Z`;
};

/**
 * Os olhos, desenhados em preto numa máscara (viram recortes na forma). Medidas
 * para a forma de 18; crescem e encolhem com ela, e somem abaixo de 9.
 */
const eyesMarkup = (face: PersonaFace, size: number, visible: number, live: PersonaLive) => {
  const k = size / 18;
  const show = clamp((size - 9) / 5) * clamp(visible);
  if (show < 0.05) return '';
  const style = EYE_STYLES[live.eyeStyle] ?? EYE_STYLES.dots;
  const ew = style.w * k * show;
  const eh = style.h * k * show;
  const gap = style.gap * k;
  // Os olhos vão até perto da borda; o corpo vai menos (gaze), e chega depois.
  const lx = live.lookX * (size / 2 - gap - ew / 2) * style.travel;
  const ly = live.lookY * (size / 2) * style.rise + style.y * k;
  const open = 1 - clamp(live.blink) * 0.86;
  const stroke = round(Math.max(0.7, ew * style.stroke));
  const line = (path: string) => `<path d="${path}" fill="none" stroke="black" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return [-1, 1]
    .map((side) => {
      // Olhando de lado, o olho daquele lado cresce um pouco e o outro encolhe: dá volume.
      const depth = 1 + side * live.lookX * style.depth;
      const w = ew * depth;
      const h = eh * depth;
      const x = side * gap * (1 - 0.5 * clamp(live.cross ?? 0)) + lx;
      const y = ly;
      switch (face) {
        case 'happy':
          return line(`M${round(x - w * 0.45)} ${round(y + h * 0.18)}Q${round(x)} ${round(y - h * 0.62)} ${round(x + w * 0.45)} ${round(y + h * 0.18)}`);
        case 'closed':
          return line(`M${round(x - w * 0.45)} ${round(y)}Q${round(x)} ${round(y + h * 0.42)} ${round(x + w * 0.45)} ${round(y)}`);
        case 'squint': {
          // >  < : as pontas apontam para o centro do rosto.
          const tip = x - side * w * 0.32;
          const back = x + side * w * 0.3;
          return line(`M${round(back)} ${round(y - h * 0.32)}L${round(tip)} ${round(y)}L${round(back)} ${round(y + h * 0.32)}`);
        }
        default: {
          // Surpresa (colou, susto): olhos bem maiores e mais redondos.
          const grow = face === 'surprised' ? 1.38 : face === 'wide' ? 1.12 : 1;
          const rw = w * grow;
          // Piscando, o olho achata até virar uma barra.
          const rh = Math.max(0.6 * k, h * grow * open);
          const rx = (Math.min(rw, rh) / 2) * (face === 'surprised' ? Math.max(style.corner, 0.9) : style.corner);
          return `<rect x="${round(x - rw / 2)}" y="${round(y - rh / 2)}" width="${round(rw)}" height="${round(rh)}" rx="${round(rx)}" fill="black"/>`;
        }
      }
    })
    .join('');
};

/**
 * O eco ao contrário, de quem ouve. O eco (encontrou, pronto) sai do anel; ouvindo,
 * as ondas nascem fora, encolhem até o anel e somem: ela recebe o que a pessoa escreve.
 */
/** As ondas da fala: saem do anel, finas e mais leves que o eco de encontrar. */
const talkEcho = (waves: number[]) =>
  waves
    .map((progress) => {
      const eased = 1 - (1 - progress) ** 2;
      const r = RING + 1 + (PERSONA_GEOMETRY.echoReach - 1) * eased;
      return `<circle r="${round(r)}" fill="none" stroke="currentColor" stroke-width="0.75" opacity="${round((1 - progress) * 0.45)}"/>`;
    })
    .join('');

/**
 * A bolha de sabão (um segredo): um círculo vazado, na cor dela e fora da forma, como
 * o eco. Sobe balançando e, no fim, estoura num eco pequeno.
 */
const bubbleMarkup = (bubbles: number[], rise: number) =>
  bubbles
    .map((progress) => {
      const up = 1 - (1 - Math.min(1, progress / 0.85)) ** 2;
      const pop = clamp((progress - 0.85) / 0.15);
      const x = Math.sin(progress * 7) * 2.5;
      const y = -(RING + 3) - rise * up;
      return `<circle cx="${round(x)}" cy="${round(y)}" r="${round(2.4 + pop * 2.6)}" fill="none" stroke="currentColor" stroke-width="${round(0.7 * (1 - pop) + 0.2)}" opacity="${round(0.8 * (1 - pop))}"/>`;
    })
    .join('');

const inwardEcho = (waves: number[]) =>
  waves
    .map((progress) => {
      const eased = progress ** 1.6;
      const r = RING + PERSONA_GEOMETRY.echoReach * (1 - eased);
      const opacity = Math.sin(Math.PI * clamp(progress) ** 0.7) * (1 - clamp(progress)) ** 0.5 * 0.5 / 0.62;
      return `<circle r="${round(r)}" fill="none" stroke="currentColor" stroke-width="0.75" opacity="${round(Math.min(0.5, opacity))}"/>`;
    })
    .join('');

/** O SVG interno (sem o `<svg>`) de uma pose, no momento `live`. */
export function personaMarkup(pose: PersonaPose, live: PersonaLive, uid: string, state?: PersonaState): string {
  const breathe = 1 + Math.sin(live.time * PERSONA_MOTION.breathe.speed) * PERSONA_MOTION.breathe.amount;
  const angle = (live.spin * Math.PI) / 180;
  const ox = Math.cos(angle) * pose.orbit;
  const oy = Math.sin(angle) * pose.orbit;
  const gx = live.gazeX * pose.gaze;
  const gy = live.gazeY * pose.gaze + live.bob;
  const soft = live.soft;
  // Achatar e esticar com a mesma área: estica na vertical, afina na horizontal.
  const stretch = soft ? Math.max(0.6, live.stretch) : 1;
  const sx = 1 / Math.sqrt(stretch);
  const sy = Math.sqrt(stretch);
  const jelly = soft ? Math.max(0, live.jelly) : 0;
  // A forma pulsa (tecla, sílaba) e pisca, mas nunca encosta no anel: até onde ela chega (o
  // canto, se não for redonda, a deformação e a ondulação) + a volta + o olhar fica dentro de INSIDE.
  const corner = clamp(pose.corner);
  const reach = (Math.max(pose.shapeW, pose.shapeH) / 2) * (1 + (1 - corner) * (Math.SQRT2 - 1)) * Math.max(sx, sy) * (1 + jelly * 0.12);
  const room = (INSIDE - Math.max(0, pose.orbit) - Math.hypot(gx, gy)) / Math.max(0.1, reach);
  // Com olhos, a piscada é deles; o corpo só acompanha um pouco.
  const blinkBody = live.eyes ? 0.06 : 0.45;
  const pulse = Math.min(breathe * (1 + live.impulse * PERSONA_MOTION.impulse.grow) * (1 - live.blink * blinkBody), Math.max(0.2, room));
  const w = Math.max(0, pose.shapeW * pulse);
  const h = Math.max(0, pose.shapeH * pulse);
  const r = (Math.min(w, h) / 2) * corner;
  const rect = (x: number, y: number) =>
    soft
      ? `<path d="${softBody(w * sx, h * sy, corner, jelly, live.time)}" fill="currentColor" transform="translate(${round(x)} ${round(y)}) rotate(${round(pose.tilt + live.spin + live.headTilt)})"/>`
      : `<rect x="${round(-w / 2)}" y="${round(-h / 2)}" width="${round(w)}" height="${round(h)}" rx="${round(r)}" fill="currentColor" transform="translate(${round(x)} ${round(y)}) rotate(${round(pose.tilt + live.spin + live.headTilt)})"/>`;
  // Ao passear, são duas formas opostas: o par mantém a simetria em volta do centro.
  const paired = pose.orbit > 0.3;
  const body = rect(gx + ox, gy + oy) + (paired ? rect(gx - ox, gy - oy) : '');
  let shape = body;
  // Os olhos: recortes na forma, por uma máscara. Só com a forma inteira (sem par) e parada.
  const face = live.face ?? (state ? PERSONA_FACES[state] : 'open');
  const eyesVisible = live.eyes && !paired ? pose.eyes * clamp(1 - Math.abs(pose.spin) / 60) : 0;
  const faceSize = Math.min(w * sx, h * sy);
  const eyes = eyesVisible > 0.01 ? eyesMarkup(face, faceSize, eyesVisible, live) : '';
  const head = `translate(${round(gx + ox)} ${round(gy + oy)}) rotate(${round(live.headTilt)})`;
  const waves = inwardEcho(live.waves) + talkEcho(live.talkWaves) + bubbleMarkup(live.bubbles ?? [], live.bubbleRise ?? 20);
  let glowMask = '';
  if (eyes) {
    const mask = `${uid}m`;
    // O brilho atrás do corpo leva os mesmos recortes: senão aparece pelos olhos.
    glowMask = ` mask="url(#${mask})"`;
    shape = `<defs><mask id="${mask}" maskUnits="userSpaceOnUse" x="-24" y="-24" width="48" height="48"><rect x="-24" y="-24" width="48" height="48" fill="white"/><g transform="${head}">${eyes}</g></mask></defs><g mask="url(#${mask})">${shape}</g>`;
  }
  const ringTransform = soft
    ? ` transform="translate(${round(live.ringX)} ${round(live.ringY)}) scale(${round(1 / Math.sqrt(live.ringStretch))} ${round(Math.sqrt(live.ringStretch))})"`
    : '';
  const outer = `<g${ringTransform}>${ring(RING, pose.ringWidth, pose.ringSweep, pose.ringSegments, -90 - live.spin / 2 - live.ringTurn)}</g>`;
  const halo = clamp(pose.halo);
  const haloRing = halo > 0.01 ? ring(PERSONA_GEOMETRY.halo, 1, 1, 1, 0, ` opacity="${round(halo * 0.45)}"`) : '';
  return `<g${glowMask}>${glow(uid, pose.glow, body)}</g>${haloRing}${outer}${echo(live.echoes)}${shape}${waves}`;
}

/** O SVG completo de um estado, com a cor resolvida: para baixar e levar ao Figma. */
export function personaSvg(state: PersonaState, color: string, size = 96): string {
  const body = personaMarkup(PERSONA_POSES[state], personaStill(state), `persona-${state}`, state);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-24 -24 48 48" overflow="visible" style="color:${color}">${body}</svg>`;
}

/** Como a Chu é desenhada: os olhos, o estilo deles e o corpo macio. */
export interface PersonaLook {
  eyes: boolean;
  eyeStyle: PersonaEyeStyle;
  soft: boolean;
}

/**
 * O visual da Chu no Hub: olhos grandes e corpo macio. Só o estúdio (que existe só no servidor
 * de desenvolvimento) troca estes valores, para comparar, e só na página dele.
 */
export const PERSONA_LOOK: PersonaLook = { eyes: true, eyeStyle: 'big', soft: true };

/**
 * O que ela nota no texto digitado no console. Colar um bloco grande arregala os olhos; apagar
 * faz os olhos voltarem; terminar com "?" inclina a cabeça, curiosa.
 */
export function typedAct(before: string, after: string): PersonaAct | undefined {
  if (after.length - before.length >= 40) return 'paste';
  if (after.length < before.length) return 'erase';
  if (after.trimEnd().endsWith('?') && !before.trimEnd().endsWith('?')) return 'curious';
  return undefined;
}

/** O botão de copiar (CopyButton.astro) avisa por este evento; o Ctrl+C chega pelo "copy". */
export const PERSONA_COPIED_EVENT = 'giro:copied';

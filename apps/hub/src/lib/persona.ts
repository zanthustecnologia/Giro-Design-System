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
}

export const STILL: PersonaLive = { time: 0, spin: 0, gazeX: 0, gazeY: 0, impulse: 0, blink: 0, echoes: [] };

/**
 * O quadro parado de um estado (folha, SVG baixado, movimento reduzido). Pensando fica com
 * meia volta: os dois pontos entre os arcos dos lados, simétrico nos dois eixos. Sem ela,
 * os arcos ficam em cima e embaixo dos pontos e o quadro lembra um rosto. Meia volta é uma
 * posição em que a animação também assenta (PERSONA_PARTS).
 */
export const personaStill = (state: PersonaState): PersonaLive => (state === 'thinking' ? { ...STILL, spin: 180 } : STILL);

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
  typing: { minMs: 14, maxMs: 38, sentenceMs: 1500, jitter: [0.6, 1.4] as const, commaMs: 170, periodMs: 340 },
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
};

export const PERSONA_POSES: Record<PersonaState, PersonaPose> = {
  rest: REST,
  attention: { ...REST, gaze: 1.8, halo: 0.45 },
  // Falando e ouvindo, a forma continua disco: muda o tamanho e pulsa.
  speaking: { ...REST, shapeW: 13, shapeH: 13, halo: 0.3 },
  listening: { ...REST, shapeW: 22, shapeH: 22, halo: 0.6 },
  thinking: { ...REST, ringSweep: 0.72, ringSegments: 2, shapeW: 6, shapeH: 6, orbit: 7, spin: 300, gaze: 0 },
  found: { ...REST, shapeW: 15, shapeH: 15, corner: 0.34, tilt: 45, gaze: 0, glow: 0.35 },
  working: { ...REST, ringSweep: 0.55, ringSegments: 4, shapeW: 11, shapeH: 11, corner: 0.34, spin: 420, gaze: 0 },
  ready: { ...REST, shapeW: 27, shapeH: 27, gaze: 0, glow: 0.5 },
  error: { ...REST, shapeW: 8, shapeH: 8, gaze: 0 },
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
      return `<circle r="${round(RING + eased * PERSONA_GEOMETRY.echoReach)}" fill="none" stroke="currentColor" stroke-width="1" opacity="${round((1 - progress) * 0.7)}"/>`;
    })
    .join('');

/** Brilho: o mesmo desenho, desfocado por trás. */
const glow = (uid: string, amount: number, body: string) =>
  amount > 0.01
    ? `<defs><filter id="${uid}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter></defs><g filter="url(#${uid})" opacity="${round(clamp(amount) * 0.85)}">${body}</g>`
    : '';

/** O SVG interno (sem o `<svg>`) de uma pose, no momento `live`. */
export function personaMarkup(pose: PersonaPose, live: PersonaLive, uid: string): string {
  const breathe = 1 + Math.sin(live.time * PERSONA_MOTION.breathe.speed) * PERSONA_MOTION.breathe.amount;
  const angle = (live.spin * Math.PI) / 180;
  const ox = Math.cos(angle) * pose.orbit;
  const oy = Math.sin(angle) * pose.orbit;
  const gx = live.gazeX * pose.gaze;
  const gy = live.gazeY * pose.gaze;
  // A forma pulsa (tecla, sílaba) e pisca, mas nunca encosta no anel: até onde ela chega (o
  // canto, se não for redonda) + a volta + o olhar fica dentro de INSIDE.
  const corner = clamp(pose.corner);
  const reach = (Math.max(pose.shapeW, pose.shapeH) / 2) * (1 + (1 - corner) * (Math.SQRT2 - 1));
  const room = (INSIDE - Math.max(0, pose.orbit) - Math.hypot(gx, gy)) / Math.max(0.1, reach);
  const pulse = Math.min(breathe * (1 + live.impulse * PERSONA_MOTION.impulse.grow) * (1 - live.blink * 0.45), Math.max(0.2, room));
  const w = Math.max(0, pose.shapeW * pulse);
  const h = Math.max(0, pose.shapeH * pulse);
  const r = (Math.min(w, h) / 2) * corner;
  const rect = (x: number, y: number) =>
    `<rect x="${round(-w / 2)}" y="${round(-h / 2)}" width="${round(w)}" height="${round(h)}" rx="${round(r)}" fill="currentColor" transform="translate(${round(x)} ${round(y)}) rotate(${round(pose.tilt + live.spin)})"/>`;
  // Ao passear, são duas formas opostas: o par mantém a simetria em volta do centro.
  const shape = rect(gx + ox, gy + oy) + (pose.orbit > 0.3 ? rect(gx - ox, gy - oy) : '');
  const outer = ring(RING, pose.ringWidth, pose.ringSweep, pose.ringSegments, -90 - live.spin / 2);
  const halo = clamp(pose.halo);
  const haloRing = halo > 0.01 ? ring(PERSONA_GEOMETRY.halo, 1, 1, 1, 0, ` opacity="${round(halo * 0.45)}"`) : '';
  return `${glow(uid, pose.glow, shape)}${haloRing}${outer}${echo(live.echoes)}${shape}`;
}

/** O SVG completo de um estado, com a cor resolvida: para baixar e levar ao Figma. */
export function personaSvg(state: PersonaState, color: string, size = 96): string {
  const body = personaMarkup(PERSONA_POSES[state], personaStill(state), `persona-${state}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-24 -24 48 48" overflow="visible" style="color:${color}">${body}</svg>`;
}

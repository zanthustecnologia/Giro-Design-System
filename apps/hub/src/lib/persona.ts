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

/**
 * RASCUNHO (branch sketch/persona-viva, não vai para merge): a expressão dos olhos. Os olhos
 * são recortes na forma, na geometria do Giro: a marca continua com uma cor só e simétrica.
 * Plano completo em docs/persona-viva.md.
 */
export type PersonaFace = 'open' | 'wide' | 'happy' | 'closed' | 'squint';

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
  /** Rascunho: para onde os olhos olham (-1 a 1). Vão na frente; o corpo segue depois. */
  lookX: number;
  lookY: number;
  /** Rascunho: achatar e esticar. 1 = normal; acima de 1 estica na vertical e afina, com a mesma área. */
  stretch: number;
  /** Rascunho: o anel atrasado em relação ao corpo, no quadro de 48, e o quanto ele estica. */
  ringX: number;
  ringY: number;
  ringStretch: number;
  /** Rascunho: o contorno ondula como gelatina (0 = parado). */
  jelly: number;
  /** Rascunho: o aceno da fala: o corpo sobe e desce dentro do anel, no quadro de 48. */
  bob: number;
  /** Rascunho: a cabeça inclinada, em graus (ouvindo). Gira o corpo e os olhos juntos. */
  headTilt: number;
  /** Rascunho: o ouvido, uma mordida na borda esquerda do corpo (0 = fechado, 1 = aberto). */
  ear: number;
  /** Rascunho: o corpo inclinado para o lado, no quadro de 48 (ouvindo: para a direita, abrindo espaço para as ondas). */
  leanX: number;
  /** Rascunho: as ondas de som entrando no ouvido: o progresso de cada uma, de 0 a 1. */
  waves: number[];
  /** Rascunho: a expressão agora (vazio = a do estado). */
  face?: PersonaFace;
  /** Rascunho: as duas chaves do laboratório. */
  eyes: boolean;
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
  headTilt: 0,
  ear: 0,
  leanX: 0,
  waves: [],
  eyes: true,
  soft: true,
};

/**
 * O quadro parado de um estado (folha, SVG baixado, movimento reduzido). Pensando fica com
 * meia volta: os dois pontos entre os arcos dos lados, simétrico nos dois eixos. Sem ela,
 * os arcos ficam em cima e embaixo dos pontos e o quadro lembra um rosto. Meia volta é uma
 * posição em que a animação também assenta (PERSONA_PARTS).
 */
export const personaStill = (state: PersonaState): PersonaLive =>
  state === 'thinking' ? { ...STILL, spin: 180 } : state === 'speaking'
      ? { ...STILL, bob: -0.8, blink: 0.2 }
      : state === 'listening'
        ? { ...STILL, headTilt: 10, lookX: 0.35, lookY: 0.35, ear: 1, leanX: 2.4, waves: [0.3, 0.65] }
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
  /** Rascunho: os olhos (0 = sem olhos; some quando a forma vira par ou gira). */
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
  eyes: 1,
};

// Rascunho: Encontrou é um quadrado de cantos bem redondos sem giro
// (era losango, onde os olhos ficavam tortos) e o erro fica com 12 (era 8): cabem os olhos.
export const PERSONA_POSES: Record<PersonaState, PersonaPose> = {
  rest: REST,
  attention: { ...REST, gaze: 1.8, halo: 0.45 },
  // Falando e ouvindo, a forma continua disco: muda o tamanho e pulsa.
  // Rascunho: falando fica do tamanho do repouso; fala com o corpo (aceno) e os olhos.
  speaking: { ...REST, halo: 0.3 },
  // Rascunho: ouvindo é quieto: cabeça inclinada, olhos no texto, ouvido aberto e o corpo
  // um pouco menor e para a direita, abrindo espaço para as ondas entrarem pela esquerda.
  listening: { ...REST, shapeW: 17, shapeH: 17, halo: 0.6 },
  thinking: { ...REST, ringSweep: 0.72, ringSegments: 2, shapeW: 6, shapeH: 6, orbit: 7, spin: 300, gaze: 0, eyes: 0 },
  found: { ...REST, shapeW: 19, shapeH: 17, corner: 0.6, gaze: 0, glow: 0.35 },
  working: { ...REST, ringSweep: 0.55, ringSegments: 4, shapeW: 11, shapeH: 11, corner: 0.34, spin: 420, gaze: 0, eyes: 0 },
  ready: { ...REST, shapeW: 27, shapeH: 27, gaze: 0, glow: 0.5 },
  error: { ...REST, shapeW: 12, shapeH: 12, gaze: 0 },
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

/**
 * Rascunho: o contorno macio. Uma superelipse (cantos 1 = círculo, 0 = quase quadrado) com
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
    // Sempre um tremor mínimo de vida; o resto vem dos estímulos.
    const wobble =
      1 + jelly * (0.07 * Math.sin(3 * theta + time * 7.3) + 0.045 * Math.sin(2 * theta - time * 5.1)) + 0.012 * Math.sin(4 * theta + time * 2.3);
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
 * Rascunho: os olhos, desenhados em preto numa máscara (viram recortes na forma). Medidas
 * para a forma de 18; crescem e encolhem com ela, e somem abaixo de 9.
 */
const eyesMarkup = (face: PersonaFace, size: number, visible: number, live: PersonaLive) => {
  const k = size / 18;
  const show = clamp((size - 9) / 5) * clamp(visible);
  if (show < 0.05) return '';
  const ew = 2.7 * k * show;
  const eh = 3.7 * k * show;
  const gap = 3.4 * k;
  // Os olhos vão até perto da borda; o corpo vai menos (gaze), e chega depois.
  const lx = live.lookX * (size / 2 - gap - ew) * 0.75;
  const ly = live.lookY * (size / 2) * 0.32 - 0.7 * k;
  const open = 1 - clamp(live.blink) * 0.88;
  const stroke = round(Math.max(0.7, ew * 0.5));
  const line = (path: string) => `<path d="${path}" fill="none" stroke="black" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return [-1, 1]
    .map((side) => {
      const x = side * gap + lx;
      const y = ly;
      switch (face) {
        case 'happy':
          return line(`M${round(x - ew * 0.72)} ${round(y + eh * 0.2)}Q${round(x)} ${round(y - eh * 0.75)} ${round(x + ew * 0.72)} ${round(y + eh * 0.2)}`);
        case 'closed':
          return line(`M${round(x - ew * 0.72)} ${round(y)}Q${round(x)} ${round(y + eh * 0.5)} ${round(x + ew * 0.72)} ${round(y)}`);
        case 'squint': {
          // >  < : as pontas apontam para o centro do rosto.
          const tip = x - side * ew * 0.5;
          const back = x + side * ew * 0.45;
          return line(`M${round(back)} ${round(y - eh * 0.38)}L${round(tip)} ${round(y)}L${round(back)} ${round(y + eh * 0.38)}`);
        }
        default: {
          const grow = face === 'wide' ? 1.18 : 1;
          const rw = ew * grow;
          const rh = Math.max(0.6, eh * grow * open);
          return `<rect x="${round(x - rw / 2)}" y="${round(y - rh / 2)}" width="${round(rw)}" height="${round(rh)}" rx="${round(Math.min(rw, rh) / 2)}" fill="black"/>`;
        }
      }
    })
    .join('');
};

/**
 * Rascunho: o ouvido e as ondas. O ouvido é um furo vertical perto da borda esquerda da forma;
 * as ondas são arcos finos que vêm de fora, encolhem até o ouvido e somem.
 */
const EAR = { at: 0.92, r: 1.9, reach: 7.5, spread: 50 };
const earX = (size: number) => -(size / 2) * EAR.at;
const earHole = (size: number, ear: number) => {
  const k = size / 18;
  const open = clamp(ear);
  if (open < 0.03 || size < 9) return '';
  // Um círculo com o centro quase na borda: tira uma mordida do contorno.
  return `<circle cx="${round(earX(size))}" cy="0" r="${round(EAR.r * k * open)}" fill="black"/>`;
};
const soundWaves = (size: number, waves: number[]) => {
  const x = earX(size);
  const k = size / 18;
  const spread = (EAR.spread * Math.PI) / 180;
  return waves
    .map((progress) => {
      // De fora para dentro, mais rápido no fim, aparecendo e sumindo.
      const r = (1.4 + (EAR.reach - 1.4) * (1 - progress ** 1.4)) * k;
      const a1 = Math.PI - spread;
      const a2 = Math.PI + spread;
      const opacity = Math.sin(Math.PI * clamp(progress)) * 0.85;
      return `<path d="M${round(x + r * Math.cos(a1))} ${round(r * Math.sin(a1))}A${round(r)} ${round(r)} 0 0 0 ${round(x + r * Math.cos(a2))} ${round(r * Math.sin(a2))}" fill="none" stroke="currentColor" stroke-width="${round(Math.max(0.8, 1.1 * k))}" stroke-linecap="round" opacity="${round(opacity)}"/>`;
    })
    .join('');
};

/** O SVG interno (sem o `<svg>`) de uma pose, no momento `live`. */
export function personaMarkup(pose: PersonaPose, live: PersonaLive, uid: string, state?: PersonaState): string {
  const breathe = 1 + Math.sin(live.time * PERSONA_MOTION.breathe.speed) * PERSONA_MOTION.breathe.amount;
  const angle = (live.spin * Math.PI) / 180;
  const ox = Math.cos(angle) * pose.orbit;
  const oy = Math.sin(angle) * pose.orbit;
  const gx = live.gazeX * pose.gaze + live.leanX;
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
  const ear = paired ? '' : earHole(faceSize, live.ear);
  const eyes = (eyesVisible > 0.01 ? eyesMarkup(face, faceSize, eyesVisible, live) : '') + ear;
  const head = `translate(${round(gx + ox)} ${round(gy + oy)}) rotate(${round(live.headTilt)})`;
  const waves = ear && live.waves.length ? `<g transform="${head}">${soundWaves(faceSize, live.waves)}</g>` : '';
  if (eyes) {
    const mask = `${uid}m`;
    shape = `<defs><mask id="${mask}" maskUnits="userSpaceOnUse" x="-24" y="-24" width="48" height="48"><rect x="-24" y="-24" width="48" height="48" fill="white"/><g transform="${head}">${eyes}</g></mask></defs><g mask="url(#${mask})">${shape}</g>`;
  }
  const ringTransform = soft
    ? ` transform="translate(${round(live.ringX)} ${round(live.ringY)}) scale(${round(1 / Math.sqrt(live.ringStretch))} ${round(Math.sqrt(live.ringStretch))})"`
    : '';
  const outer = `<g${ringTransform}>${ring(RING, pose.ringWidth, pose.ringSweep, pose.ringSegments, -90 - live.spin / 2)}</g>`;
  const halo = clamp(pose.halo);
  const haloRing = halo > 0.01 ? ring(PERSONA_GEOMETRY.halo, 1, 1, 1, 0, ` opacity="${round(halo * 0.45)}"`) : '';
  return `${glow(uid, pose.glow, body)}${haloRing}${outer}${echo(live.echoes)}${shape}${waves}`;
}

/** O SVG completo de um estado, com a cor resolvida: para baixar e levar ao Figma. */
export function personaSvg(state: PersonaState, color: string, size = 96): string {
  const body = personaMarkup(PERSONA_POSES[state], personaStill(state), `persona-${state}`, state);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-24 -24 48 48" overflow="visible" style="color:${color}">${body}</svg>`;
}

import { useEffect, useId, useRef, type MutableRefObject } from 'react';

import {
  PERSONA_CALM,
  PERSONA_ECHO_ON,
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
} from '../../lib/persona';
import { sketch } from '../../lib/persona-sketch';

/**
 * Rascunho: os atos dela, sozinha ou pedidos pelo laboratório. Olhar em volta, pulinho,
 * espreguiçar, balançar, susto, cochilar e acordar.
 */
export type PersonaAct = 'look' | 'hop' | 'stretch' | 'wiggle' | 'startle' | 'doze' | 'wake';

export interface PersonaSignal {
  /** Estímulo de 0 a 1 (tecla, sílaba da fala). Quem segura o sinal o faz decair. */
  impulse: number;
  /** Rascunho: um ato pedido de fora (o laboratório). Ela faz e limpa. */
  act?: PersonaAct;
}

/** As medidas do movimento estão em lib/persona.ts (PERSONA_MOTION), com a geometria. */
const { spring: SPRING, anticipation, blink, shake: SHAKE } = PERSONA_MOTION;
/** Medidas que crescem com antecipação: antes de crescer, encolhem um instante. */
const SIZES: (keyof PersonaPose)[] = ['shapeW', 'shapeH'];

/**
 * Rascunho: o comportamento. No canto (pequena), ela age pouco, para não tirar a atenção de
 * quem trabalha; em destaque (laboratório, recepção), age mais.
 */
/** Os atos que ela escolhe sozinha, com o peso de cada um. No canto, só olhar em volta. */
const IDLE_ACTS: [PersonaAct, number][] = [
  ['look', 0.4],
  ['wiggle', 0.2],
  ['stretch', 0.2],
  ['hop', 0.2],
];
const BEHAVIOR = {
  quiet: { actEvery: [20, 45] as const, dozeAfter: 90, acts: [['look', 1]] as [PersonaAct, number][] },
  full: { actEvery: [5, 10] as const, dozeAfter: 25, acts: IDLE_ACTS },
};
/** Rascunho: as molas do corpo. Mais soltas que a da pose: é o que dá o balanço. */
const BODY = {
  stretch: { stiffness: 240, damping: 8 },
  ring: { stiffness: 110, damping: 9 },
  gravity: 320,
  /** Os olhos vão rápido (sacada); o corpo vai devagar, depois deles. */
  eyesRate: 22,
  bodyRate: 3.2,
};
/**
 * Rascunho: a fala no ritmo de quem fala. O texto chega a uma vogal a cada 50 a 80 ms; ela
 * bate no máximo uma sílaba a cada 170 a 280 ms (umas 4 por segundo), com força variando
 * entre sílaba forte e fraca. O pulso e o esticar são pequenos, como uma boca abrindo.
 */
/**
 * Rascunho: ouvir é quieto. Sem pulso a cada tecla: a cabeça inclina, os olhos acompanham o
 * texto (avançam a cada tecla e voltam no fim da linha) e, quando a pessoa para de digitar,
 * ela faz "uhum": um aceno curto e uma piscada.
 */
const LISTEN = { step: 0.1, start: -0.5, end: 0.6, pause: 0.6, nod: 26, tilt: 10, tiltRate: 4, waveEvery: 1.1, waveSeconds: 1.1, waveGap: 0.35, waveMax: 3 };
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

const random = (min: number, max: number) => min + Math.random() * (max - min);
const pick = (items: [PersonaAct, number][]) => {
  let roll = Math.random() * items.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [item, weight] of items) {
    roll -= weight;
    if (roll <= 0) return item;
  }
  return items[0][0];
};

/**
 * A personalidade do Giro para IA, viva. Desenha a pose do estado (lib/persona.ts) e passa
 * de uma pose à outra por mola, com antecipação; olha para o ponteiro (e, sem ponteiro, o
 * olhar passeia), pisca em repouso, pulsa com os estímulos, solta um eco ao encontrar e ao
 * terminar, e treme no erro. Com movimento reduzido, mostra o quadro parado de cada estado.
 *
 * Rascunho: o corpo achata e estica, ondula e balança; o anel chega atrasado; os olhos vão
 * na frente do corpo, em sacadas; e ela tem vontade própria: olha em volta, se espreguiça,
 * dá pulinhos, cochila quando ninguém mexe e acorda quando o ponteiro chega perto.
 */
export default function Persona({
  state = 'rest',
  size = 32,
  signal,
}: {
  state?: PersonaState;
  size?: number;
  signal?: MutableRefObject<PersonaSignal>;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const group = useRef<SVGGElement>(null);
  const target = useRef(state);
  target.current = state;
  const uid = `persona${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const behavior = size >= 80 ? BEHAVIOR.full : BEHAVIOR.quiet;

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
    let act: { name: PersonaAct; t: number; airborne?: boolean } | undefined;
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
      start('startle');
    };
    const start = (name: PersonaAct) => {
      if (name === 'doze') {
        dozing = true;
        dozeLock = live.time + 3;
        act = undefined;
        return;
      }
      if (name === 'wake') {
        dozing = true;
        wake();
        return;
      }
      act = { name, t: 0 };
      if (name === 'startle') {
        face = { face: 'wide', until: live.time + 0.9 };
        stretch.speed += 6;
        lift.v = -24;
        jelly += 0.6;
      }
      if (name === 'wiggle') jelly = Math.max(jelly, 1);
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
      // Cochilando, só acorda se o ponteiro chegar perto.
      if (dozing && live.time > dozeLock && distance < 260) wake();
    };
    const onScroll = () => {
      activeAt = live.time;
      if (dozing && live.time > dozeLock) wake();
      const y = window.scrollY;
      curious = { y: Math.sign(y - lastScroll) || curious.y, until: live.time + 0.7 };
      lastScroll = y;
    };
    let lastScroll = window.scrollY;
    // Um clique nela: pulinho e olhos felizes.
    const onPress = () => {
      wake();
      start('hop');
      face = { face: 'happy', until: live.time + 0.9 };
    };
    // O tema trocou: susto.
    const theme = new MutationObserver(() => start('startle'));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    element.addEventListener('pointerdown', onPress);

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

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const current = target.current;
      const goal = PERSONA_POSES[current];
      live.eyes = sketch.eyes;
      live.eyeStyle = sketch.eyeStyle;
      live.soft = sketch.soft;

      if (still.matches) {
        const key = `${current}${sketch.eyes}${sketch.eyeStyle}${sketch.soft}`;
        if (drawn !== key) {
          g.removeAttribute('transform');
          g.innerHTML = personaMarkup(goal, { ...personaStill(current), eyes: sketch.eyes, eyeStyle: sketch.eyeStyle, soft: sketch.soft }, uid, current);
          drawn = key;
        }
        previous = current;
        frame = requestAnimationFrame(tick);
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
        // Pronto: comemora com um pulinho.
        if (current === 'ready') start('hop');
        else if (!calm) act = undefined;
        if (!calm) dozing = false;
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

      // Vontade própria: em estado calmo, de vez em quando faz algo; parada por muito tempo, cochila.
      if (calm && !dozing && !act && t > actAt) {
        start(pick(behavior.acts));
        actAt = t + random(...behavior.actEvery);
      }
      if (calm && !dozing && t - activeAt > behavior.dozeAfter) start('doze');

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
      if (dozing) {
        wantX = 0;
        wantY = 0.5;
      }

      // Os atos: cada um mexe nos olhos, no corpo e na expressão por um tempo.
      let stretchGoal = 1 + (current === 'speaking' ? talk.level * TALK.stretch : current === 'listening' ? 0 : live.impulse * 0.12);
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
              jelly += 0.7;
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
          default:
            act = undefined;
        }
      }
      if (dozing) stretchGoal = 0.94 + 0.05 * Math.sin(t * 1.3);

      // Olhos rápidos; o corpo vai depois, mais devagar e menos longe.
      const eyeEase = 1 - Math.exp(-dt * BODY.eyesRate);
      eyes.x += (wantX - eyes.x) * eyeEase;
      eyes.y += (wantY - eyes.y) * eyeEase;
      const bodyEase = 1 - Math.exp(-dt * BODY.bodyRate);
      body.x += (wantX * 0.85 - body.x) * bodyEase;
      body.y += (wantY * 0.85 - body.y) * bodyEase;
      live.lookX = eyes.x;
      live.lookY = eyes.y;
      live.gazeX = body.x;
      live.gazeY = body.y;

      // Piscada: de vez em quando, às vezes dupla. Cochilando, os olhos já estão fechados.
      if (calm && !dozing && blinkT < 0 && t > blinkAt) blinkT = 0;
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

      // O corpo: achatar e esticar, o pulo, a ondulação e o anel atrasado.
      stretch.speed += (BODY.stretch.stiffness * (stretchGoal - stretch.value) - BODY.stretch.damping * stretch.speed) * dt;
      stretch.value += stretch.speed * dt;
      if (act?.name === 'hop' || lift.y < 0 || lift.v !== 0) {
        lift.v += BODY.gravity * dt;
        lift.y = Math.min(0, lift.y + lift.v * dt);
        if (lift.y >= 0 && lift.v > 0 && act?.name !== 'hop') lift.v = 0;
      }
      jelly *= Math.exp(-dt * 2.4);
      const ringGoal = { x: live.gazeX * pose.gaze * 0.35, y: live.gazeY * pose.gaze * 0.35, stretch: 1 + (stretch.value - 1) * 0.45 };
      ring.vx += (BODY.ring.stiffness * (ringGoal.x - ring.x) - BODY.ring.damping * ring.vx) * dt;
      ring.vy += (BODY.ring.stiffness * (ringGoal.y - ring.y) - BODY.ring.damping * ring.vy) * dt;
      ring.vs += (BODY.ring.stiffness * (ringGoal.stretch - ring.stretch) - BODY.ring.damping * ring.vs) * dt;
      ring.x += ring.vx * dt;
      ring.y += ring.vy * dt;
      ring.stretch += ring.vs * dt;
      const bobGoal = current === 'speaking' ? -talk.level * TALK.bob : 0;
      bob.v += (300 * (bobGoal - bob.y) - 16 * bob.v) * dt;
      bob.y += bob.v * dt;
      live.bob = bob.y;
      listen.tilt += ((current === 'listening' ? listen.side * LISTEN.tilt : 0) - listen.tilt) * (1 - Math.exp(-dt * LISTEN.tiltRate));
      live.headTilt = listen.tilt;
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

      live.echoes = live.echoes.map((progress) => progress + dt / PERSONA_MOTION.echoSeconds).filter((progress) => progress < 1);

      if (signal) {
        live.impulse = signal.current.impulse;
        // Uma tecla: o estímulo subiu desde o último quadro.
        const keyed = signal.current.impulse > listen.lastRaw + 0.05;
        signal.current.impulse = Math.max(0, signal.current.impulse - dt * PERSONA_MOTION.impulse.decay);
        listen.lastRaw = signal.current.impulse;
        if (current === 'listening') {
          if (keyed) {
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
      } else live.impulse = 0;
      shake = Math.max(0, shake - dt * SHAKE.decay);

      g.setAttribute('transform', `translate(${(Math.sin(t * 50) * shake * SHAKE.amplitude).toFixed(2)} ${live.soft ? lift.y.toFixed(2) : 0})`);
      g.innerHTML = personaMarkup(pose, live, uid, current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      element.removeEventListener('pointerdown', onPress);
    };
  }, [signal, uid, behavior]);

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

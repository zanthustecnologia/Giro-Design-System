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
  type PersonaLive,
  type PersonaPose,
  type PersonaState,
} from '../../lib/persona';

export interface PersonaSignal {
  /** Estímulo de 0 a 1 (tecla, sílaba da fala). Quem segura o sinal o faz decair. */
  impulse: number;
}

/** As medidas do movimento estão em lib/persona.ts (PERSONA_MOTION), com a geometria. */
const { spring: SPRING, anticipation, blink, shake: SHAKE } = PERSONA_MOTION;
/** Medidas que crescem com antecipação: antes de crescer, encolhem um instante. */
const SIZES: (keyof PersonaPose)[] = ['shapeW', 'shapeH'];

/**
 * A personalidade do Giro para IA, viva. Desenha a pose do estado (lib/persona.ts) e passa
 * de uma pose à outra por mola, com antecipação; olha para o ponteiro (e, sem ponteiro, o
 * olhar passeia), pisca em repouso, pulsa com os estímulos, solta um eco ao encontrar e ao
 * terminar, e treme no erro. Com movimento reduzido, mostra o quadro parado de cada estado.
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

  useEffect(() => {
    const element = svg.current;
    const g = group.current;
    if (!element || !g) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    const gaze = { x: 0, y: 0, tx: 0, ty: 0, moved: 0 };
    const onPointer = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, distance / 160);
      gaze.tx = (dx / distance) * reach;
      gaze.ty = (dy / distance) * reach;
      gaze.moved = performance.now();
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const pose: PersonaPose = { ...PERSONA_POSES[target.current] };
    const keys = Object.keys(pose) as (keyof PersonaPose)[];
    const speed = Object.fromEntries(keys.map((key) => [key, 0])) as Record<keyof PersonaPose, number>;
    const live: PersonaLive = { ...STILL, echoes: [] };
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

      if (still.matches) {
        if (drawn !== current) {
          g.removeAttribute('transform');
          g.innerHTML = personaMarkup(goal, personaStill(current), uid);
          drawn = current;
        }
        previous = current;
        frame = requestAnimationFrame(tick);
        return;
      }
      drawn = '';

      // Mudou de estado: antecipação, eco e tremida.
      if (current !== previous) {
        for (const key of SIZES) {
          const growth = goal[key] - pose[key];
          if (growth > anticipation.growth) speed[key] = -growth * anticipation.kick;
        }
        if (PERSONA_ECHO_ON.includes(current)) live.echoes.push(0);
        if (current === 'error') shake = 1;
        previous = current;
      }

      // Mola, em passos curtos para ficar estável em qualquer taxa de quadros.
      for (let left = dt; left > 0; left -= 1 / 240) {
        const h = Math.min(left, 1 / 240);
        for (const key of keys) {
          const force = SPRING.stiffness * (goal[key] - pose[key]) - SPRING.damping * speed[key];
          speed[key] += force * h;
          pose[key] += speed[key] * h;
        }
      }

      live.time += dt;
      // Gira enquanto o estado pede; ao parar, termina a volta e assenta na posição de repouso.
      if (spinOf(goal) > 1) live.spin += Math.max(0, spinOf(pose)) * dt;
      else {
        const step = 360 / PERSONA_PARTS;
        const rest = Math.ceil(live.spin / step - 1e-6) * step;
        live.spin += (rest - live.spin) * (1 - Math.exp(-dt * 5));
      }
      if (live.spin > 3600) live.spin -= 3600;

      // Sem ponteiro por um tempo, o olhar passeia devagar.
      const calm = PERSONA_CALM.includes(current);
      if (calm && now - gaze.moved > PERSONA_MOTION.wanderAfterMs) {
        gaze.tx = 0.6 * Math.sin(live.time * 0.37);
        gaze.ty = 0.45 * Math.sin(live.time * 0.53 + 1);
      }
      const ease = 1 - Math.exp(-dt * 6);
      gaze.x += (gaze.tx - gaze.x) * ease;
      gaze.y += (gaze.ty - gaze.y) * ease;
      live.gazeX = gaze.x;
      live.gazeY = gaze.y;

      // Piscada: de vez em quando, às vezes dupla.
      if (calm && blinkT < 0 && live.time > blinkAt) blinkT = 0;
      if (blinkT >= 0) {
        blinkT += dt;
        live.blink = blinkT < blink.seconds ? Math.sin((Math.PI * blinkT) / blink.seconds) : 0;
        if (blinkT >= blink.seconds) {
          blinkT = -1;
          blinkAt = live.time + (Math.random() < blink.double ? 0.12 : blinkMin + Math.random() * (blinkMax - blinkMin));
        }
      } else live.blink = 0;

      live.echoes = live.echoes.map((progress) => progress + dt / PERSONA_MOTION.echoSeconds).filter((progress) => progress < 1);

      if (signal) {
        live.impulse = signal.current.impulse;
        signal.current.impulse = Math.max(0, signal.current.impulse - dt * PERSONA_MOTION.impulse.decay);
      } else live.impulse = 0;
      shake = Math.max(0, shake - dt * SHAKE.decay);

      g.setAttribute('transform', `translate(${(Math.sin(live.time * 50) * shake * SHAKE.amplitude).toFixed(2)} 0)`);
      g.innerHTML = personaMarkup(pose, live, uid);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [signal, uid]);

  return (
    <svg
      ref={svg}
      className="persona"
      width={size}
      height={size}
      viewBox="-24 -24 48 48"
      aria-hidden="true"
    >
      <g ref={group} />
    </svg>
  );
}

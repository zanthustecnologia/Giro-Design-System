import { Button, ToggleButton } from '@giro-ds/react';
import { useEffect, useRef, useState, type MutableRefObject } from 'react';

import Persona, { type PersonaAct, type PersonaSignal } from './Persona';
import { PERSONA_MOTION, PERSONA_ORDER, PERSONA_STATES, type PersonaState } from '../../lib/persona';
import { setSketch, sketch } from '../../lib/persona-sketch';

/**
 * RASCUNHO (branch sketch/persona-viva, não vai para merge): o estúdio da personalidade, só
 * ela, sem o resto do Hub. Grande no centro e nos tamanhos de verdade ao lado; estados, atos,
 * as chaves de olhos e corpo macio, e o tema. Plano em docs/persona-viva.md.
 */

/** Uma conversa de exemplo: o que acontece de abrir o console até copiar. */
const SCRIPT: { state: PersonaState; ms: number }[] = [
  { state: 'attention', ms: 800 },
  { state: 'speaking', ms: 1400 },
  { state: 'listening', ms: 1800 },
  { state: 'thinking', ms: 1400 },
  { state: 'found', ms: 1100 },
  { state: 'listening', ms: 1000 },
  { state: 'working', ms: 1200 },
  { state: 'ready', ms: 1800 },
  { state: 'rest', ms: 0 },
];

/** Batidas de quem fala (sílabas) e de quem digita (teclas). */
const BEAT_MS: Partial<Record<PersonaState, number>> = { speaking: 110, listening: 170 };

const ACTS: { act: PersonaAct; label: string }[] = [
  { act: 'look', label: 'Olhar em volta' },
  { act: 'hop', label: 'Pulinho' },
  { act: 'stretch', label: 'Espreguiçar' },
  { act: 'wiggle', label: 'Balançar' },
  { act: 'startle', label: 'Susto' },
  { act: 'doze', label: 'Cochilar' },
  { act: 'wake', label: 'Acordar' },
];

/** Os tamanhos em que ela aparece no Hub. */
const SIZES = [
  { size: 28, where: 'Canto' },
  { size: 48, where: 'Console' },
  { size: 88, where: 'Recepção' },
];

export default function PersonaStudio() {
  const [state, setState] = useState<PersonaState>('rest');
  const [playing, setPlaying] = useState(false);
  const [eyes, setEyes] = useState(true);
  const [big, setBig] = useState(true);
  const [soft, setSoft] = useState(true);
  const [dark, setDark] = useState(false);
  // Um sinal por personalidade: o ato e as batidas vão para todas.
  const signals = useRef<MutableRefObject<PersonaSignal>[]>([...Array(SIZES.length + 1)].map(() => ({ current: { impulse: 0 } })));
  const timers = useRef<number[]>([]);

  useEffect(() => {
    setEyes(sketch.eyes);
    setBig(sketch.eyeStyle === 'big');
    setSoft(sketch.soft);
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);

  const stop = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setPlaying(false);
  };
  useEffect(() => stop, []);

  // Ouvindo: alguém digitando de verdade, palavra a palavra (3 a 8 teclas), com pausas.
  useEffect(() => {
    if (state !== 'listening') return;
    let id = 0;
    const word = (left: number) => {
      signals.current.forEach(({ current: signal }) => (signal.impulse = Math.min(1, signal.impulse + PERSONA_MOTION.impulse.key)));
      const pause = left > 1 ? 90 + Math.random() * 110 : Math.random() < 0.35 ? 900 + Math.random() * 700 : 250 + Math.random() * 250;
      id = window.setTimeout(() => word(left > 1 ? left - 1 : 3 + Math.floor(Math.random() * 6)), pause);
    };
    word(5);
    return () => window.clearTimeout(id);
  }, [state]);

  // Falando: as sílabas continuam enquanto o estado estiver na vez.
  useEffect(() => {
    const beat = state === 'speaking' ? BEAT_MS.speaking : undefined;
    if (!beat) return;
    const id = window.setInterval(() => {
      if (Math.random() < 0.8)
        signals.current.forEach(({ current: signal }) => (signal.impulse = Math.max(signal.impulse, PERSONA_MOTION.impulse.syllable)));
    }, beat);
    return () => window.clearInterval(id);
  }, [state]);

  const play = () => {
    stop();
    setPlaying(true);
    let at = 0;
    for (const step of SCRIPT) {
      timers.current.push(window.setTimeout(() => setState(step.state), at));
      at += step.ms;
    }
    timers.current.push(window.setTimeout(() => setPlaying(false), at));
  };

  const act = (name: PersonaAct) => {
    stop();
    setState('rest');
    signals.current.forEach(({ current: signal }) => (signal.act = name));
  };

  return (
    <div className="pstudio">
      <div className="pstudio__stage">
        <Persona state={state} size={320} signal={signals.current[0]} />
        <p className="pstudio__now" aria-live="polite">
          {PERSONA_STATES[state].label}
        </p>
      </div>
      <ul className="pstudio__sizes">
        {SIZES.map(({ size, where }, index) => (
          <li key={size}>
            <Persona state={state} size={size} signal={signals.current[index + 1]} />
            <span>
              {where}, {size} px
            </span>
          </li>
        ))}
      </ul>
      <div className="pstudio__controls">
        <div className="pstudio__row" role="group" aria-label="Estados">
          {PERSONA_ORDER.map((name) => (
            <ToggleButton
              key={name}
              mode="simple"
              size="sm"
              label={PERSONA_STATES[name].label}
              pressed={state === name}
              onPressedChange={() => {
                stop();
                setState(name);
              }}
            />
          ))}
          <Button size="sm" variant="outlined" loading={playing} onClick={play}>
            Ver uma conversa
          </Button>
        </div>
        <div className="pstudio__row" role="group" aria-label="Atos">
          {ACTS.map(({ act: name, label }) => (
            <Button key={name} size="sm" variant="text" onClick={() => act(name)}>
              {label}
            </Button>
          ))}
        </div>
        <div className="pstudio__row" role="group" aria-label="Rascunho">
          <ToggleButton
            mode="simple"
            size="sm"
            label="Olhos"
            pressed={eyes}
            onPressedChange={(pressed) => {
              setEyes(pressed);
              setSketch({ eyes: pressed });
            }}
          />
          <ToggleButton
            mode="simple"
            size="sm"
            label="Olhos grandes"
            pressed={big}
            onPressedChange={(pressed) => {
              setBig(pressed);
              setSketch({ eyeStyle: pressed ? 'big' : 'dots' });
            }}
          />
          <ToggleButton
            mode="simple"
            size="sm"
            label="Corpo macio"
            pressed={soft}
            onPressedChange={(pressed) => {
              setSoft(pressed);
              setSketch({ soft: pressed });
            }}
          />
          <ToggleButton
            mode="simple"
            size="sm"
            label="Tema escuro"
            pressed={dark}
            onPressedChange={(pressed) => {
              setDark(pressed);
              if (pressed) document.documentElement.dataset.theme = 'dark';
              else delete document.documentElement.dataset.theme;
              try {
                localStorage.setItem('giro-hub-theme', pressed ? 'dark' : 'light');
              } catch {
                // Sem armazenamento: vale só agora.
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

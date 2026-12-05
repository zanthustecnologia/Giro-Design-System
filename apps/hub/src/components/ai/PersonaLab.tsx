import { Button, ToggleButton } from '@giro-ds/react';
import { useEffect, useRef, useState } from 'react';

import Persona, { type PersonaSignal } from './Persona';
import { PERSONA_MOTION, PERSONA_ORDER, PERSONA_STATES, type PersonaState } from '../../lib/persona';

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

/** A personalidade grande, cada estado por nome e a sequência de uma conversa. */
export default function PersonaLab() {
  const [state, setState] = useState<PersonaState>('rest');
  const [playing, setPlaying] = useState(false);
  const signal = useRef<PersonaSignal>({ impulse: 0 });
  const timers = useRef<number[]>([]);

  const stop = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setPlaying(false);
  };

  useEffect(() => stop, []);

  // Falando e Ouvindo: as batidas continuam enquanto o estado estiver na vez.
  useEffect(() => {
    const beat = BEAT_MS[state];
    if (!beat) return;
    const id = window.setInterval(() => {
      if (Math.random() < 0.8) signal.current.impulse = Math.max(signal.current.impulse, PERSONA_MOTION.impulse.syllable);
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

  return (
    <div className="plab">
      <div className="plab__stage">
        <Persona state={state} size={168} signal={signal} />
        <p className="plab__now" aria-live="polite">
          {PERSONA_STATES[state].label}
        </p>
      </div>
      <div className="plab__controls">
        <div className="plab__states" role="group" aria-label="Estados">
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
        </div>
        <div className="plab__actions">
          <Button size="sm" variant="outlined" loading={playing} onClick={play}>
            Ver uma conversa
          </Button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';

import Persona, { type PersonaSignal } from './Persona';
import Typed from './Typed';
import { PERSONA_MOTION, type PersonaState } from '../../lib/persona';
import { readMs } from '../../lib/persona-voice';

interface Props {
  /** O que ela diz ao chegar, frase a frase (lib/persona-voice.ts). A última fica. */
  lines: string[];
  size?: number;
}

/**
 * A personalidade guiando uma página de Giro e IA. Ela se apresenta e, quando a pessoa passa
 * o mouse ou o foco por um elemento com `data-persona-say`, diz a frase dele; ao sair, volta
 * à última frase. Os botões com `data-ai-open` abrem o console (AiFab).
 */
export default function PersonaGuide({ lines, size = 88 }: Props) {
  const [index, setIndex] = useState(0);
  const [aside, setAside] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(true);
  const signal = useRef<PersonaSignal>({ impulse: 0 });
  const timer = useRef<number | undefined>(undefined);
  const text = aside ?? lines[index];

  useEffect(() => {
    const said = (event: Event) => (event.target as Element | null)?.closest?.<HTMLElement>('[data-persona-say]');
    const enter = (event: Event) => {
      const element = said(event);
      if (element?.dataset.personaSay) setAside(element.dataset.personaSay);
    };
    const leave = (event: Event) => {
      const element = said(event);
      const next = (event as FocusEvent | PointerEvent).relatedTarget as Element | null;
      if (element && !element.contains(next)) setAside(null);
    };
    document.addEventListener('pointerover', enter);
    document.addEventListener('pointerout', leave);
    document.addEventListener('focusin', enter);
    document.addEventListener('focusout', leave);
    return () => {
      document.removeEventListener('pointerover', enter);
      document.removeEventListener('pointerout', leave);
      document.removeEventListener('focusin', enter);
      document.removeEventListener('focusout', leave);
      window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => setSpeaking(true), [text]);

  // Na apresentação, cada frase digitada espera a leitura e dá lugar à próxima.
  const done = () => {
    setSpeaking(false);
    if (aside || index >= lines.length - 1) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => setIndex((current) => Math.min(current + 1, lines.length - 1)),
      readMs(text),
    );
  };

  const state: PersonaState = speaking ? 'speaking' : 'attention';

  return (
    <div className="pguide">
      <div className="pguide__core">
        <Persona state={state} size={size} signal={signal} secrets="reception" />
      </div>
      <p className="pguide__say" aria-live="polite">
        {/* Um só bloco, centralizado na altura reservada: o texto e o cursor ficam juntos. */}
        <span className="pguide__line">
          <Typed
            text={text}
            onDone={done}
            onSyllable={() => {
              signal.current.impulse = Math.max(signal.current.impulse, PERSONA_MOTION.impulse.syllable);
            }}
          />
        </span>
      </p>
    </div>
  );
}

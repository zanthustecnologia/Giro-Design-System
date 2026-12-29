import { useEffect, useRef, useState } from 'react';

import { PERSONA_MOTION } from '../../lib/persona';

const { typing } = PERSONA_MOTION;

/** Vogais: cada uma é uma sílaba, onde a personalidade pulsa. */
const VOWEL = /[aeiouáéíóúâêôãõàü]/i;

/** Pausas de quem fala: mais longa no fim da frase, curta na vírgula. */
const pauseAfter = (char: string) => (/[.!?…]/.test(char) ? typing.periodMs : /[,;:]/.test(char) ? typing.commaMs : 0);

/**
 * A fala da personalidade, digitada com ritmo de gente: a velocidade varia, ela pausa na
 * vírgula e no ponto, e avisa a cada sílaba (`onSyllable`) para a forma pulsar. O leitor de
 * tela recebe a frase inteira de uma vez. Com movimento reduzido, a frase aparece inteira.
 */
export default function Typed({
  text,
  onDone,
  onSyllable,
}: {
  text: string;
  /** Terminou de digitar. */
  onDone?: () => void;
  /** Digitou uma vogal: a forma pulsa. */
  onSyllable?: () => void;
}) {
  const [count, setCount] = useState(0);
  const done = useRef(onDone);
  const syllable = useRef(onSyllable);
  done.current = onDone;
  syllable.current = onSyllable;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(text.length);
      done.current?.();
      return;
    }
    setCount(0);
    let typed = 0;
    let id = 0;
    // Frases longas digitam mais rápido: sem as pausas, nenhuma leva muito mais que um segundo e meio.
    const step = Math.max(typing.minMs, Math.min(typing.maxMs, typing.sentenceMs / Math.max(1, text.length)));
    const [slow, fast] = typing.jitter;
    const next = () => {
      typed += 1;
      setCount(typed);
      const char = text[typed - 1] ?? '';
      if (VOWEL.test(char)) syllable.current?.();
      if (typed >= text.length) {
        done.current?.();
        return;
      }
      id = window.setTimeout(next, step * (slow + Math.random() * (fast - slow)) + pauseAfter(char));
    };
    id = window.setTimeout(next, step);
    return () => window.clearTimeout(id);
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        <span className="typed__caret" data-typing={count < text.length || undefined} />
      </span>
    </>
  );
}

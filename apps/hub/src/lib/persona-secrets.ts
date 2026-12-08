/**
 * Os segredos da personalidade: reações escondidas, para quem usa o Hub descobrir sem querer.
 *
 * Esta é a lista que roda no navegador: só o id, onde vale, o que ela faz e de quanto em quanto
 * tempo. Os nomes e os gatilhos escritos ficam em persona-secrets-studio.ts, que só o estúdio
 * lê. Nada daqui vai para a documentação do Hub, o /llms.txt, os /ai/*.md ou as falas dela.
 * As regras estão em docs/persona-viva.md, "Os segredos".
 */
import { useEffect, type MutableRefObject } from 'react';

import type { PersonaAct } from '../components/ai/Persona';

/** Onde ela está: no canto (o botão), no console ou em destaque numa página (recepção). */
export type SecretPlace = 'corner' | 'console' | 'reception';

/** Um passo do que ela faz: o ato e, se ele pede, o lado, a direção ou a variação. */
export interface PersonaCue {
  act: PersonaAct;
  /** -1 esquerda, 1 direita. */
  side?: number;
  /** Para onde olhar, de -1 a 1. */
  x?: number;
  y?: number;
  variant?: 'big' | 'catch' | 'snore';
}

export interface Secret {
  where: SecretPlace[];
  cues: PersonaCue[];
  /** Entra no sorteio dos atos sozinha, com peso baixo; no máximo um raro por sessão. */
  rare?: boolean;
  /** Intervalo mínimo entre dois disparos (ms). O padrão é SECRET_COOLDOWN. */
  cooldown?: number;
}

/** Cada segredo dispara no máximo uma vez neste intervalo (ms). */
export const SECRET_COOLDOWN = 30_000;

/** A lista. A ordem é a do estúdio. */
export const SECRETS = {} satisfies Record<string, Secret>;

export type SecretId = keyof typeof SECRETS;

/** O que veio junto com o gatilho: a direção, o elemento, o lado da outra janela. */
export interface SecretDetail {
  x?: number;
  y?: number;
  side?: number;
  target?: Element;
  /** Bom dia ou boa noite que combina com a hora. */
  fits?: boolean;
  /** A segunda parte de um segredo (o ponteiro voltou, a janela alargou). */
  after?: boolean;
}

type Listener = (id: SecretId, detail: SecretDetail) => void;

const listeners = new Set<Listener>();
const firedAt = new Map<SecretId, number>();

/** Com movimento reduzido, nenhum segredo dispara (o estúdio dispara à mão). */
export const secretsStill = () => typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Pode disparar agora? Se pode, marca o disparo: o intervalo vale para a página inteira. */
export function claimSecret(id: SecretId) {
  if (secretsStill() || document.hidden) return false;
  const now = Date.now();
  const secret: Secret = SECRETS[id];
  if (now - (firedAt.get(id) ?? -Infinity) < (secret.cooldown ?? SECRET_COOLDOWN)) return false;
  firedAt.set(id, now);
  return true;
}

/**
 * Um detector da página achou um gatilho. `free` é a segunda parte de um segredo que já
 * disparou (não conta o intervalo de novo).
 */
export function emitSecret(id: SecretId, detail: SecretDetail = {}, free = false) {
  if (free ? secretsStill() : !claimSecret(id)) return;
  listeners.forEach((listener) => listener(id, detail));
}

/** O que ela faz para um segredo. Alguns dependem do momento. */
export function cuesFor(id: SecretId, detail: SecretDetail = {}): PersonaCue[] {
  void detail;
  const secret: Secret = SECRETS[id];
  return secret.cues;
}

/**
 * Os detectores da página (teclado, janela, tema, tempo): um ouvinte de cada tipo, ligado
 * quando a primeira personalidade com segredos aparece e desligado quando a última sai.
 */
const DETECTORS: (() => () => void)[] = [];
let cleanups: (() => void)[] = [];

const subscribe = (listener: Listener) => {
  listeners.add(listener);
  if (listeners.size === 1) cleanups = DETECTORS.map((detector) => detector());
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    cleanups.forEach((cleanup) => cleanup());
    cleanups = [];
  };
};

/** Um segredo vale aqui? No estúdio, com os segredos ligados, valem todos. */
export const secretHere = (id: SecretId, place: SecretPlace | 'studio') => {
  const secret: Secret = SECRETS[id];
  return place === 'studio' || secret.where.includes(place);
};

/**
 * Liga os segredos numa personalidade: os detectores da página avisam, e `react` decide o que
 * ela faz. Sem `place`, ela não tem segredos (os tamanhos de exemplo do estúdio, a folha).
 */
export function usePersonaSecrets(place: SecretPlace | 'studio' | undefined, react: MutableRefObject<Listener | undefined>) {
  useEffect(() => {
    if (!place) return;
    return subscribe((id, detail) => {
      if (secretHere(id, place)) react.current?.(id, detail);
    });
  }, [place, react]);
}


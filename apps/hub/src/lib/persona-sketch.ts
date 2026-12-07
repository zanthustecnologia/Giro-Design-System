/**
 * RASCUNHO (branch sketch/persona-viva, não vai para merge): as chaves do laboratório para
 * comparar a personalidade com e sem olhos, e com o corpo macio ou rígido. Guardadas neste
 * navegador, valem para todas as personalidades da página (o botão do canto também).
 * Plano completo em docs/persona-viva.md.
 */
import type { PersonaAct } from '../components/ai/Persona';

export interface PersonaSketch {
  eyes: boolean;
  eyeStyle: 'dots' | 'big';
  soft: boolean;
}

const KEY = 'giro-persona-sketch';

export const sketch: PersonaSketch = { eyes: true, eyeStyle: 'big', soft: true };

if (typeof window !== 'undefined') {
  try {
    Object.assign(sketch, JSON.parse(window.localStorage.getItem(KEY) ?? '{}'));
  } catch {
    // Valor estragado: fica o padrão.
  }
}

export function setSketch(patch: Partial<PersonaSketch>) {
  Object.assign(sketch, patch);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(sketch));
  } catch {
    // Sem armazenamento: vale só nesta página.
  }
}

/**
 * Rascunho: o que ela nota no texto digitado no console. Colar um bloco grande arregala os
 * olhos; apagar faz os olhos voltarem; terminar com "?" inclina a cabeça, curiosa.
 */
export function typedAct(before: string, after: string): PersonaAct | undefined {
  if (after.length - before.length >= 40) return 'paste';
  if (after.length < before.length) return 'erase';
  if (after.trimEnd().endsWith('?') && !before.trimEnd().endsWith('?')) return 'curious';
  return undefined;
}

/** Rascunho: quem copia algo na página (botão de copiar) avisa por este evento; Ctrl+C já chega pelo "copy". */
export const PERSONA_COPIED_EVENT = 'giro:copied';

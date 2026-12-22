import type { Locale } from '../../../types/common.types';

/** Minutos em um dia. Os horários são tratados como minutos desde a meia-noite (0–1439). */
export const MINUTES_IN_DAY = 24 * 60;

export type Period = 'AM' | 'PM';

export type PartialTimeStatus = 'valid' | 'invalid' | 'incomplete';

export interface TimeConstraints {
  hourStep: number;
  minuteStep: number;
  /** Primeiro horário permitido, em minutos desde a meia-noite */
  min?: number;
  /** Último horário permitido, em minutos desde a meia-noite */
  max?: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

export const is12h = (locale: Locale) => locale === 'en-us';

/** Converte "HH:mm" (24 h) em minutos desde a meia-noite. Retorna null se o texto não for um horário válido. */
export const parseTimeValue = (value: string | null | undefined): number | null => {
  if (typeof value !== 'string') return null;
  const match = value.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
};

/** Converte minutos desde a meia-noite em "HH:mm" (24 h): o formato do value, em qualquer locale. */
export const toTimeValue = (totalMinutes: number): string => {
  return `${pad(Math.floor(totalMinutes / 60))}:${pad(totalMinutes % 60)}`;
};

export const to12h = (hours24: number): { hours12: number; period: Period } => {
  return { hours12: hours24 % 12 === 0 ? 12 : hours24 % 12, period: hours24 < 12 ? 'AM' : 'PM' };
};

export const to24h = (hours12: number, period: Period): number => {
  const base = hours12 % 12;
  return period === 'PM' ? base + 12 : base;
};

/** Texto exibido no campo: "14:30" em pt-br e "02:30 PM" em en-us. */
export const formatTime = (totalMinutes: number, locale: Locale): string => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (!is12h(locale)) return `${pad(hours)}:${pad(minutes)}`;
  const { hours12, period } = to12h(hours);
  return `${pad(hours12)}:${pad(minutes)} ${period}`;
};

/**
 * Máscara do campo: os dois-pontos entram sozinhos ("1430" → "14:30").
 * Em en-us, "a" ou "p" digitados depois dos minutos viram " AM" ou " PM".
 * `isDeleting` indica que a pessoa está apagando: aí um período incompleto ("02:30 P") some
 * de uma vez, em vez de ser completado de novo.
 */
export const applyTimeMask = (raw: string, locale: Locale, isDeleting = false): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  let masked = digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits;

  if (is12h(locale) && digits.length === 4) {
    const letters = raw.replace(/[^a-zA-Z]/g, '').toUpperCase();
    const periodLetter = letters.match(/[AP]/)?.[0];
    const isTruncated = isDeleting && !/[AP]M/.test(letters);
    if (periodLetter && !isTruncated) {
      masked += ` ${periodLetter}M`;
    }
  }

  return masked;
};

/** Valida o que já foi digitado, sem esperar o horário completo. */
export const validatePartialTime = (masked: string, locale: Locale): PartialTimeStatus => {
  if (masked.length === 0) return 'incomplete';
  const [hoursPart = '', minutesPart = ''] = masked.split(/[:\s]/);

  if (hoursPart.length === 2 && Number(hoursPart) > 23) return 'invalid';
  if (minutesPart.length >= 1 && Number(minutesPart[0]) > 5) return 'invalid';

  if (parseTypedTime(masked, locale) !== null) return 'valid';
  return 'incomplete';
};

/**
 * Lê o texto digitado e devolve minutos desde a meia-noite, ou null se ainda não for um horário completo.
 * Em en-us, aceita 12 h com período ("02:30 PM") e também 24 h digitado direto ("1430" → 02:30 PM);
 * "00:mm" vira 12:mm AM.
 */
export const parseTypedTime = (masked: string, locale: Locale): number | null => {
  const match = masked.match(/^(\d{2}):(\d{2})(?: (AM|PM))?$/);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3] as Period | undefined;
  if (hours > 23 || minutes > 59) return null;

  if (!is12h(locale)) return period ? null : hours * 60 + minutes;

  if (period) {
    if (hours < 1 || hours > 12) return null;
    return to24h(hours, period) * 60 + minutes;
  }
  // Sem período, só é completo quando não há ambiguidade: 00 ou 13–23 já dizem se é AM ou PM
  if (hours === 0 || hours >= 13) return hours * 60 + minutes;
  return null;
};

export const isAlignedToStep = (totalMinutes: number, { hourStep, minuteStep }: TimeConstraints): boolean => {
  return Math.floor(totalMinutes / 60) % hourStep === 0 && (totalMinutes % 60) % minuteStep === 0;
};

export const isInRange = (totalMinutes: number, { min, max }: TimeConstraints): boolean => {
  if (min !== undefined && totalMinutes < min) return false;
  if (max !== undefined && totalMinutes > max) return false;
  return true;
};

export const isAllowed = (totalMinutes: number, constraints: TimeConstraints) =>
  isAlignedToStep(totalMinutes, constraints) && isInRange(totalMinutes, constraints);

/** Todos os horários que respeitam o passo (sem olhar a faixa), em ordem. */
export const getStepSlots = (constraints: TimeConstraints): number[] => {
  const slots: number[] = [];
  for (let h = 0; h < 24; h += constraints.hourStep) {
    for (let m = 0; m < 60; m += constraints.minuteStep) {
      slots.push(h * 60 + m);
    }
  }
  return slots;
};

/** Todos os horários que podem ser escolhidos: no passo e dentro da faixa. */
export const getAllowedSlots = (constraints: TimeConstraints): number[] => {
  return getStepSlots(constraints).filter((slot) => isInRange(slot, constraints));
};

/** Horário mais próximo dentro de `slots`; no empate, fica com o mais tarde. */
export const nearestSlot = (target: number, slots: number[]): number | null => {
  let best: number | null = null;
  for (const slot of slots) {
    const distance = Math.abs(slot - target);
    const bestDistance = best === null ? Infinity : Math.abs(best - target);
    if (distance < bestDistance || (distance === bestDistance && best !== null && slot > best)) {
      best = slot;
    }
  }
  return best;
};

/** Leva um horário digitado para o passo mais próximo: com passo de 15 min, 08:10 vira 08:15. */
export const snapToStep = (totalMinutes: number, constraints: TimeConstraints): number => {
  return nearestSlot(totalMinutes, getStepSlots(constraints)) ?? totalMinutes;
};

/**
 * Ajusta o rascunho da caixa depois que uma coluna mudou: mantém a hora pedida e procura o minuto
 * permitido mais perto. Se nenhum minuto dessa hora for permitido, vai ao horário permitido mais perto.
 */
export const resolveDraft = (requested: number, constraints: TimeConstraints): number => {
  const allowed = getAllowedSlots(constraints);
  if (allowed.length === 0) return requested;
  if (allowed.includes(requested)) return requested;
  const hour = Math.floor(requested / 60);
  const sameHour = allowed.filter((slot) => Math.floor(slot / 60) === hour);
  return nearestSlot(requested, sameHour.length > 0 ? sameHour : allowed) ?? requested;
};

/** Mensagem de erro de faixa, dizendo como corrigir. */
export const getRangeMessage = (locale: Locale, constraints: TimeConstraints): string => {
  const { min, max } = constraints;
  const minText = min !== undefined ? formatTime(min, locale) : '';
  const maxText = max !== undefined ? formatTime(max, locale) : '';
  if (locale === 'en-us') {
    if (min !== undefined && max !== undefined) return `Choose a time between ${minText} and ${maxText}`;
    if (min !== undefined) return `Choose a time from ${minText}`;
    return `Choose a time until ${maxText}`;
  }
  if (min !== undefined && max !== undefined) return `Escolha um horário entre ${minText} e ${maxText}`;
  if (min !== undefined) return `Escolha um horário a partir de ${minText}`;
  return `Escolha um horário até ${maxText}`;
};

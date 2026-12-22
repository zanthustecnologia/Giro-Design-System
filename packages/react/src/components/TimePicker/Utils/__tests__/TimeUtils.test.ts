import { describe, it, expect } from 'vitest';

import {
  applyTimeMask,
  formatTime,
  getRangeMessage,
  parseTimeValue,
  parseTypedTime,
  resolveDraft,
  snapToStep,
  toTimeValue,
  validatePartialTime,
} from '../TimeUtils';

describe('TimeUtils', () => {
  it('lê e escreve o value em HH:mm (24 h)', () => {
    expect(parseTimeValue('14:30')).toBe(870);
    expect(parseTimeValue('25:00')).toBeNull();
    expect(parseTimeValue('14:60')).toBeNull();
    expect(parseTimeValue(null)).toBeNull();
    expect(toTimeValue(870)).toBe('14:30');
    expect(toTimeValue(5)).toBe('00:05');
  });

  it('formata em 24 h no pt-br e em 12 h com período no en-us', () => {
    expect(formatTime(870, 'pt-br')).toBe('14:30');
    expect(formatTime(870, 'en-us')).toBe('02:30 PM');
    expect(formatTime(5, 'en-us')).toBe('12:05 AM');
    expect(formatTime(720, 'en-us')).toBe('12:00 PM');
  });

  it('aplica a máscara: os dois-pontos entram sozinhos', () => {
    expect(applyTimeMask('1', 'pt-br')).toBe('1');
    expect(applyTimeMask('143', 'pt-br')).toBe('14:3');
    expect(applyTimeMask('1430', 'pt-br')).toBe('14:30');
    expect(applyTimeMask('14:305', 'pt-br')).toBe('14:30');
    expect(applyTimeMask('ab14x30', 'pt-br')).toBe('14:30');
  });

  it('no en-us, "a" e "p" depois dos minutos viram AM e PM', () => {
    expect(applyTimeMask('0230p', 'en-us')).toBe('02:30 PM');
    expect(applyTimeMask('02:30 a', 'en-us')).toBe('02:30 AM');
    expect(applyTimeMask('02p', 'en-us')).toBe('02');
    expect(applyTimeMask('02:30 P', 'en-us', true)).toBe('02:30');
    expect(applyTimeMask('02:30 PM', 'en-us', true)).toBe('02:30 PM');
  });

  it('valida o horário enquanto é digitado', () => {
    expect(validatePartialTime('2', 'pt-br')).toBe('incomplete');
    expect(validatePartialTime('25', 'pt-br')).toBe('invalid');
    expect(validatePartialTime('14:6', 'pt-br')).toBe('invalid');
    expect(validatePartialTime('14:3', 'pt-br')).toBe('incomplete');
    expect(validatePartialTime('14:30', 'pt-br')).toBe('valid');
    expect(validatePartialTime('02:30', 'en-us')).toBe('incomplete');
    expect(validatePartialTime('02:30 PM', 'en-us')).toBe('valid');
    expect(validatePartialTime('14:30', 'en-us')).toBe('valid');
  });

  it('no en-us, aceita 24 h digitado direto e "00" como meia-noite', () => {
    expect(parseTypedTime('14:30', 'en-us')).toBe(870);
    expect(parseTypedTime('00:15', 'en-us')).toBe(15);
    expect(parseTypedTime('12:00 AM', 'en-us')).toBe(0);
    expect(parseTypedTime('13:00 PM', 'en-us')).toBeNull();
    expect(parseTypedTime('02:30 PM', 'pt-br')).toBeNull();
  });

  it('leva o horário digitado ao passo mais próximo', () => {
    const constraints = { hourStep: 1, minuteStep: 15 };
    expect(snapToStep(8 * 60 + 10, constraints)).toBe(8 * 60 + 15);
    expect(snapToStep(8 * 60 + 5, constraints)).toBe(8 * 60);
    expect(snapToStep(23 * 60 + 58, constraints)).toBe(23 * 60 + 45);
  });

  it('ao trocar a hora, mantém a hora e procura o minuto permitido mais perto', () => {
    const constraints = { hourStep: 1, minuteStep: 15, min: 8 * 60, max: 18 * 60 };
    expect(resolveDraft(18 * 60 + 30, constraints)).toBe(18 * 60);
    expect(resolveDraft(7 * 60, constraints)).toBe(8 * 60);
    expect(resolveDraft(10 * 60 + 15, constraints)).toBe(10 * 60 + 15);
  });

  it('diz como corrigir quando o horário está fora da faixa', () => {
    expect(getRangeMessage('pt-br', { hourStep: 1, minuteStep: 1, min: 480, max: 1080 }))
      .toBe('Escolha um horário entre 08:00 e 18:00');
    expect(getRangeMessage('pt-br', { hourStep: 1, minuteStep: 1, min: 480 }))
      .toBe('Escolha um horário a partir de 08:00');
    expect(getRangeMessage('en-us', { hourStep: 1, minuteStep: 1, max: 1080 }))
      .toBe('Choose a time until 06:00 PM');
  });
});

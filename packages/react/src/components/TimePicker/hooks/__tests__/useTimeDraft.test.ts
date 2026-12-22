import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { getAllowedSlots } from '../../Utils/TimeUtils';
import { useTimeDraft } from '../useTimeDraft';

import type { TimeConstraints } from '../../Utils/TimeUtils';

const setup = (constraints: TimeConstraints, twelveHour = false) => {
  const allowedSlots = getAllowedSlots(constraints);
  const hasRange = constraints.min !== undefined || constraints.max !== undefined;
  return renderHook(() => useTimeDraft({ twelveHour, constraints, allowedSlots, hasRange }));
};

const labels = (options: { label: string }[]) => options.map((option) => option.label);

describe('useTimeDraft', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('sem faixa, as colunas seguem o passo', () => {
    const { result } = setup({ hourStep: 6, minuteStep: 15 });
    expect(labels(result.current.hourOptions)).toEqual(['00', '06', '12', '18']);
    expect(labels(result.current.minuteOptions)).toEqual(['00', '15', '30', '45']);
  });

  it('com faixa, a coluna de horas só tem as horas possíveis e os minutos fora dela ficam desabilitados', () => {
    const { result } = setup({ hourStep: 1, minuteStep: 15, min: 8 * 60 + 30, max: 10 * 60 });
    expect(labels(result.current.hourOptions)).toEqual(['08', '09', '10']);

    act(() => result.current.resetDraft(8 * 60 + 30));
    const disabled = result.current.minuteOptions.filter((option) => option.disabled).map((option) => option.label);
    expect(disabled).toEqual(['00', '15']);
  });

  it('resetDraft parte do valor salvo, levado para o horário permitido mais perto', () => {
    const { result } = setup({ hourStep: 1, minuteStep: 15 });
    act(() => result.current.resetDraft(9 * 60 + 8));
    expect(result.current.draft).toBe(9 * 60 + 15);
  });

  it('resetDraft sem valor parte do horário permitido mais perto de agora', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 0, 1, 7, 40));
    const { result } = setup({ hourStep: 1, minuteStep: 30, min: 8 * 60, max: 12 * 60 });
    act(() => result.current.resetDraft(null));
    expect(result.current.draft).toBe(8 * 60);
  });

  it('trocar a hora mantém os minutos e cai num horário permitido', () => {
    const { result } = setup({ hourStep: 1, minuteStep: 15, min: 8 * 60, max: 10 * 60 });
    act(() => result.current.resetDraft(8 * 60 + 45));
    act(() => result.current.selectHour(2)); // 10 h: só 10:00 é permitido
    expect(result.current.draft).toBe(10 * 60);
  });

  it('em 12 h, trocar o período leva a mesma hora para o outro lado do dia', () => {
    const { result } = setup({ hourStep: 1, minuteStep: 1 }, true);
    act(() => result.current.resetDraft(9 * 60 + 30));
    expect(result.current.hourOptions[result.current.hourIndex].label).toBe('09');
    expect(result.current.periodIndex).toBe(0);

    act(() => result.current.selectPeriod(1));
    expect(result.current.draft).toBe(21 * 60 + 30);
  });
});

import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { getAllowedSlots } from '../../Utils/TimeUtils';
import { useTimeInput } from '../useTimeInput';

import type { TimeConstraints } from '../../Utils/TimeUtils';

type Params = Parameters<typeof useTimeInput>[0];

const setup = (overrides: Partial<Params> = {}, constraints: TimeConstraints = { hourStep: 1, minuteStep: 1 }) => {
  const onChange = vi.fn();
  const onTypedTime = vi.fn();
  const hook = renderHook((props: Partial<Params>) => useTimeInput({
    value: undefined,
    defaultValue: undefined,
    onChange,
    locale: 'pt-br',
    constraints,
    allowedSlots: getAllowedSlots(constraints),
    onTypedTime,
    ...overrides,
    ...props,
  }), { initialProps: {} });
  return { ...hook, onChange, onTypedTime };
};

describe('useTimeInput', () => {
  it('aplica a máscara enquanto digita e só emite com o horário completo', () => {
    const { result, onChange, onTypedTime } = setup();
    act(() => result.current.handleTextChange('083'));
    expect(result.current.displayValue).toBe('08:3');
    expect(onChange).not.toHaveBeenCalled();

    act(() => result.current.handleTextChange('08:30'));
    expect(onChange).toHaveBeenCalledWith('08:30');
    expect(onTypedTime).toHaveBeenCalledWith(8 * 60 + 30);
    expect(result.current.committedValue).toBe('08:30');
  });

  it('leva o horário digitado para o passo', () => {
    const { result, onChange } = setup({}, { hourStep: 1, minuteStep: 15 });
    act(() => result.current.handleTextChange('08:10'));
    expect(onChange).toHaveBeenCalledWith('08:15');
  });

  it('horário que não existe vira erro "invalid" e limpa o valor', () => {
    const { result, onChange } = setup({ defaultValue: '08:00' });
    act(() => result.current.handleTextChange('25'));
    expect(result.current.internalError).toBe('invalid');
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('horário fora da faixa vira erro "range" e continua na tela', () => {
    const { result } = setup({}, { hourStep: 1, minuteStep: 1, min: 8 * 60, max: 18 * 60 });
    act(() => result.current.handleTextChange('19:00'));
    expect(result.current.internalError).toBe('range');
    act(() => result.current.discardPartial());
    expect(result.current.displayValue).toBe('19:00');
  });

  it('ao sair do campo, um horário pela metade volta ao valor salvo', () => {
    const { result } = setup({ defaultValue: '08:00' });
    act(() => result.current.handleTextChange('09'));
    expect(result.current.displayValue).toBe('09');
    act(() => result.current.discardPartial());
    expect(result.current.displayValue).toBe('08:00');
  });

  it('em modo controlado, um value novo vindo de fora descarta o que estava sendo digitado', () => {
    const { result, rerender } = setup({ value: '08:00' });
    act(() => result.current.handleTextChange('1'));
    expect(result.current.displayValue).toBe('1');
    rerender({ value: '09:45' });
    expect(result.current.displayValue).toBe('09:45');
  });

  it('commit grava o valor da caixa e não emite de novo o mesmo valor', () => {
    const { result, onChange } = setup({ defaultValue: '08:00' });
    act(() => result.current.commit('08:00'));
    expect(onChange).not.toHaveBeenCalled();
    act(() => result.current.commit('10:30'));
    expect(onChange).toHaveBeenCalledWith('10:30');
    expect(result.current.committedMinutes).toBe(10 * 60 + 30);
  });
});

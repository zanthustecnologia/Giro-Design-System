import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import {
  applyTimeMask,
  formatTime,
  isInRange,
  nearestSlot,
  parseTimeValue,
  parseTypedTime,
  snapToStep,
  toTimeValue,
  validatePartialTime,
} from '../Utils/TimeUtils';

import type { ITimePickerProps } from '../TimePicker.types';
import type { TimeConstraints } from '../Utils/TimeUtils';

/** Erro do que está sendo digitado: horário que não existe ou fora da faixa */
export type TimeInputError = '' | 'invalid' | 'range';

interface IUseTimeInputParams {
  value: ITimePickerProps['value'];
  defaultValue: ITimePickerProps['defaultValue'];
  onChange: ITimePickerProps['onChange'];
  locale: NonNullable<ITimePickerProps['locale']>;
  constraints: TimeConstraints;
  /** Horários permitidos, em minutos desde 00:00, já filtrados por passo e faixa */
  allowedSlots: number[];
  /** Chamado quando a digitação forma um horário válido (já levado para o passo), em minutos */
  onTypedTime?: (minutes: number) => void;
}

/**
 * Campo de texto do TimePicker: guarda o valor (controlado ou não), o texto enquanto a pessoa digita,
 * aplica a máscara, leva o horário completo para o passo e confere a faixa.
 *
 * @param params - Valor, valor inicial e onChange do componente, locale, restrições, horários permitidos
 * e o callback de horário digitado.
 * @returns O valor salvo (`"HH:mm"` e em minutos), o texto a mostrar no campo, o erro interno, `commit`
 * para gravar um valor vindo da caixa, `handleTextChange` para o onChange do campo e
 * `discardPartial` para o blur.
 */
export const useTimeInput = ({
  value,
  defaultValue,
  onChange,
  locale,
  constraints,
  allowedSlots,
  onTypedTime,
}: IUseTimeInputParams) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue ?? null);
  const committedValue = isControlled ? value : internalValue;
  const committedMinutes = parseTimeValue(committedValue);

  const [tempText, setTempText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [internalError, setInternalError] = useState<TimeInputError>('');

  // Último valor que o próprio componente emitiu, para distinguir mudanças vindas de fora
  const lastEmittedRef = useRef<string | null | undefined>(committedValue);

  const displayValue = isEditing
    ? tempText
    : (committedMinutes !== null ? formatTime(committedMinutes, locale) : '');

  const stopEditing = () => {
    setIsEditing(false);
    setTempText('');
  };

  // Em modo controlado, um value novo vindo de fora descarta o que estava sendo digitado
  useEffect(() => {
    if (!isControlled) return;
    if (value !== lastEmittedRef.current) {
      setIsEditing(false);
      setTempText('');
      setInternalError('');
    }
    lastEmittedRef.current = value;
  }, [isControlled, value]);

  const emit = (next: string | null) => {
    if (next === committedValue) return;
    lastEmittedRef.current = next;
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  /** Grava um valor escolhido na caixa e descarta o que estava sendo digitado. */
  const commit = (next: string | null) => {
    emit(next);
    stopEditing();
    setInternalError('');
  };

  const showText = (masked: string, raw: string) => {
    // O TextField guarda o que foi digitado no próprio estado. Se a máscara devolver o mesmo texto que
    // já estava na tela (ex.: apagou os dois-pontos), o value não muda e ele ficaria com o texto cru;
    // passar pelo texto cru primeiro força o campo a se alinhar com a máscara.
    if (masked === displayValue && raw !== masked) {
      flushSync(() => {
        setIsEditing(true);
        setTempText(raw);
      });
    }
    setIsEditing(true);
    setTempText(masked);
  };

  const handleTextChange = (raw: string) => {
    const masked = applyTimeMask(raw, locale, raw.length < displayValue.length);

    if (masked === '') {
      commit(null);
      return;
    }

    showText(masked, raw);

    const status = validatePartialTime(masked, locale);
    if (status === 'invalid') {
      setInternalError('invalid');
      emit(null);
      return;
    }
    if (status === 'incomplete') {
      setInternalError('');
      return;
    }

    // Completo: leva para o passo (08:10 → 08:15 com passo de 15) e confere a faixa.
    // Dentro da faixa, arredonda só entre os horários permitidos: com faixa 08:05–18:10 e passo de 15,
    // 18:10 vira 18:00 (e não 18:15, fora da faixa). Sem nenhum horário permitido, cai no passo e dá erro.
    const typed = parseTypedTime(masked, locale) as number;
    const snapped = isInRange(typed, constraints)
      ? nearestSlot(typed, allowedSlots) ?? snapToStep(typed, constraints)
      : snapToStep(typed, constraints);
    if (!isInRange(snapped, constraints)) {
      setInternalError('range');
      emit(null);
      return;
    }

    commit(toTimeValue(snapped));
    onTypedTime?.(snapped);
  };

  /**
   * Ao sair do campo: horário pela metade não vale e volta a mostrar o valor salvo.
   * Um horário completo com erro continua na tela para a pessoa ver o que corrigir.
   */
  const discardPartial = () => {
    if (isEditing && !internalError) stopEditing();
  };

  return {
    committedValue,
    committedMinutes,
    displayValue,
    internalError,
    commit,
    handleTextChange,
    discardPartial,
  };
};

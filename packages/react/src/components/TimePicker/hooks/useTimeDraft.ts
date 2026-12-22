import { useCallback, useMemo, useState } from 'react';

import { nearestSlot, resolveDraft, to12h, to24h } from '../Utils/TimeUtils';

import type { TimeColumnOption } from '../components/TimeColumn/TimeColumn';
import type { Period, TimeConstraints } from '../Utils/TimeUtils';

const PERIODS: Period[] = ['AM', 'PM'];

const pad = (n: number) => String(n).padStart(2, '0');

interface IUseTimeDraftParams {
  /** Mostra as colunas em 12 h (com a coluna de período) */
  twelveHour: boolean;
  constraints: TimeConstraints;
  /** Horários permitidos, em minutos desde 00:00, já filtrados por passo e faixa */
  allowedSlots: number[];
  /** Há minTime ou maxTime: as colunas param nas pontas em vez de dar a volta */
  hasRange: boolean;
}

/**
 * Rascunho da caixa do TimePicker: rolar as colunas muda só o rascunho, e o campo só muda ao salvar.
 * Monta as opções de cada coluna (horas, minutos e, em 12 h, período) a partir do passo e da faixa.
 *
 * @param params - Formato de 12 h, restrições normalizadas, horários permitidos e se há faixa.
 * @returns O rascunho em minutos e o setter, `resetDraft` para abrir a caixa, as opções e o índice
 * selecionado de cada coluna e os callbacks de seleção de cada uma.
 */
export const useTimeDraft = ({ twelveHour, constraints, allowedSlots, hasRange }: IUseTimeDraftParams) => {
  const [draft, setDraft] = useState(0);

  /** Ao abrir a caixa: parte do valor salvo ou, sem valor, do horário permitido mais perto de agora. */
  const resetDraft = (committedMinutes: number | null) => {
    if (committedMinutes !== null) {
      setDraft(resolveDraft(committedMinutes, constraints));
      return;
    }
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    setDraft(nearestSlot(nowMinutes, allowedSlots) ?? nowMinutes);
  };

  const draftHours = Math.floor(draft / 60);
  const draftMinutes = draft % 60;
  const { hours12: draftHours12, period: draftPeriod } = to12h(draftHours);

  const hasSlotInHour = useCallback(
    (hours24: number) => allowedSlots.some((slot) => Math.floor(slot / 60) === hours24),
    [allowedSlots]
  );

  const hourOptions = useMemo<TimeColumnOption[]>(() => {
    if (!twelveHour) {
      const options: TimeColumnOption[] = [];
      for (let h = 0; h < 24; h += constraints.hourStep) {
        // Com faixa, a coluna de horas só tem as horas que dá para escolher e para nas pontas
        if (!hasRange || hasSlotInHour(h)) options.push({ value: h, label: pad(h) });
      }
      return options;
    }
    return [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
      .filter((h12) => to24h(h12, draftPeriod) % constraints.hourStep === 0)
      .map((h12) => ({
        value: h12,
        label: pad(h12),
        disabled: !hasSlotInHour(to24h(h12, draftPeriod)),
      }));
  }, [twelveHour, constraints.hourStep, hasRange, hasSlotInHour, draftPeriod]);

  const minuteOptions = useMemo<TimeColumnOption[]>(() => {
    const options: TimeColumnOption[] = [];
    for (let m = 0; m < 60; m += constraints.minuteStep) {
      // Minutos fora da faixa aparecem apagados e não podem ser escolhidos
      options.push({ value: m, label: pad(m), disabled: !allowedSlots.includes(draftHours * 60 + m) });
    }
    return options;
  }, [constraints.minuteStep, allowedSlots, draftHours]);

  const periodOptions = useMemo<TimeColumnOption[]>(() => PERIODS.map((period, index) => ({
    value: index,
    label: period,
    disabled: !allowedSlots.some((slot) => (slot < 12 * 60) === (period === 'AM')),
  })), [allowedSlots]);

  const hourIndex = Math.max(0, hourOptions.findIndex((o) => o.value === (twelveHour ? draftHours12 : draftHours)));
  const minuteIndex = Math.max(0, minuteOptions.findIndex((o) => o.value === draftMinutes));
  const periodIndex = draftPeriod === 'AM' ? 0 : 1;

  const selectHour = (index: number) => {
    const hours = hourOptions[index].value;
    const hours24 = twelveHour ? to24h(hours, draftPeriod) : hours;
    setDraft(resolveDraft(hours24 * 60 + draftMinutes, constraints));
  };

  const selectMinute = (index: number) => {
    setDraft(resolveDraft(draftHours * 60 + minuteOptions[index].value, constraints));
  };

  const selectPeriod = (index: number) => {
    const hours24 = to24h(draftHours12, PERIODS[index]);
    setDraft(resolveDraft(hours24 * 60 + draftMinutes, constraints));
  };

  return {
    draft,
    setDraft,
    resetDraft,
    hourOptions,
    minuteOptions,
    periodOptions,
    hourIndex,
    minuteIndex,
    periodIndex,
    selectHour,
    selectMinute,
    selectPeriod,
  };
};

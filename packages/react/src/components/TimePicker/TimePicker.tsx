import { Clock16Regular } from '@fluentui/react-icons';
import clsx from 'clsx';
import React, { useCallback, useEffect, useId, useMemo, useRef, useState, KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';

import { forwardRef } from '../../utils/forwardRef';
import Button from '../Button';
import Popover from '../Popover';
import TextField from '../TextField';
import TimeColumn from './components/TimeColumn/TimeColumn';
import styles from './TimePicker.module.scss';
import {
  applyTimeMask,
  formatTime,
  getAllowedSlots,
  getRangeMessage,
  is12h,
  isInRange,
  nearestSlot,
  parseTimeValue,
  parseTypedTime,
  resolveDraft,
  snapToStep,
  to12h,
  to24h,
  toTimeValue,
  validatePartialTime,
} from './Utils/TimeUtils';

import type { TimeColumnOption } from './components/TimeColumn/TimeColumn';
import type { ITimePickerProps } from './TimePicker.types';
import type { Period, TimeConstraints } from './Utils/TimeUtils';

const TEXTS = {
  'pt-br': {
    title: 'Selecione o horário',
    cancel: 'Cancelar',
    save: 'Salvar',
    hours: 'Horas',
    minutes: 'Minutos',
    period: 'Período',
    invalid: 'Horário inválido',
    fallbackLabel: 'Horário',
    placeholder: 'hh:mm',
  },
  'en-us': {
    title: 'Select time',
    cancel: 'Cancel',
    save: 'Save',
    hours: 'Hours',
    minutes: 'Minutes',
    period: 'Period',
    invalid: 'Invalid time',
    fallbackLabel: 'Time',
    placeholder: 'hh:mm AM',
  },
};

const PERIODS: Period[] = ['AM', 'PM'];

/** Passo inválido (0, negativo, fracionado ou maior que a coluna) vira 1 */
const normalizeStep = (step: number | undefined, limit: number) =>
  Number.isInteger(step) && (step as number) >= 1 && (step as number) < limit ? (step as number) : 1;

const pad = (n: number) => String(n).padStart(2, '0');

const TimePicker = forwardRef<HTMLInputElement, ITimePickerProps>((
  {
    locale = 'pt-br',
    label,
    helperText,
    required = false,
    value,
    defaultValue,
    onChange,
    onBlur,
    error = false,
    errorMessage,
    minTime,
    maxTime,
    hourStep,
    minuteStep,
    showPicker = true,
    pickerSide = 'bottom',
    pickerAlign = 'start',
    name,
    disabled = false,
    scale = 1,
    id,
    className,
    style,
    'data-testid': testId,
    ...rest
  },
  ref
) => {
  const texts = TEXTS[locale] ?? TEXTS['pt-br'];
  const twelveHour = is12h(locale);

  // O id do consumidor vai para o input (o mesmo elemento que recebe o ref), para um label externo achar o campo
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const boxId = `${fieldId}-time-picker`;
  const titleId = `${fieldId}-time-picker-title`;

  const constraints = useMemo<TimeConstraints>(() => ({
    hourStep: normalizeStep(hourStep, 24),
    minuteStep: normalizeStep(minuteStep, 60),
    min: parseTimeValue(minTime) ?? undefined,
    max: parseTimeValue(maxTime) ?? undefined,
  }), [hourStep, minuteStep, minTime, maxTime]);
  const hasRange = constraints.min !== undefined || constraints.max !== undefined;
  const allowedSlots = useMemo(() => getAllowedSlots(constraints), [constraints]);
  // Faixa e passo que não deixam nenhum horário (ex.: minTime depois de maxTime) são erro de configuração
  const hasNoSlots = allowedSlots.length === 0;

  useEffect(() => {
    if (hasNoSlots && typeof process !== 'undefined' && process.env.NODE_ENV !== 'production') {
      console.warn(
        `TimePicker: minTime (${minTime ?? '-'}), maxTime (${maxTime ?? '-'}) e o passo não deixam nenhum horário válido. `
        + 'A faixa precisa estar dentro do mesmo dia (minTime ≤ maxTime).'
      );
    }
  }, [hasNoSlots, minTime, maxTime]);

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue ?? null);
  const committedValue = isControlled ? value : internalValue;
  const committedMinutes = parseTimeValue(committedValue);

  const [tempText, setTempText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [internalError, setInternalError] = useState<'' | 'invalid' | 'range'>('');
  const [isOpen, setIsOpen] = useState(false);
  // Rascunho da caixa: rolar muda só o rascunho; o campo muda quando a pessoa toca em Salvar
  const [draft, setDraft] = useState(0);
  const [columnFocusRequest, setColumnFocusRequest] = useState(0);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  // Evita que devolver o foco ao campo (depois de fechar a caixa) a reabra pelo onFocus
  const skipOpenOnFocusRef = useRef(false);
  // Último valor que o próprio componente emitiu, para distinguir mudanças vindas de fora
  const lastEmittedRef = useRef<string | null | undefined>(committedValue);

  const setInputRef = useCallback((node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
  }, [ref]);

  const displayValue = isEditing
    ? tempText
    : (committedMinutes !== null ? formatTime(committedMinutes, locale) : '');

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

  useEffect(() => {
    if (disabled) setIsOpen(false);
  }, [disabled]);

  const emit = (next: string | null) => {
    if (next === committedValue) return;
    lastEmittedRef.current = next;
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  const focusInput = () => {
    const input = inputRef.current;
    if (!input || document.activeElement === input) return;
    skipOpenOnFocusRef.current = true;
    input.focus();
    // Se o foco não chegou (ex.: campo desabilitado), a flag não pode ficar presa
    skipOpenOnFocusRef.current = false;
  };

  const isFocusInsideBox = () => !!boxRef.current?.contains(document.activeElement);

  const getInitialDraft = () => {
    if (committedMinutes !== null) return resolveDraft(committedMinutes, constraints);
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    return nearestSlot(nowMinutes, allowedSlots) ?? nowMinutes;
  };

  const openPicker = () => {
    if (disabled || !showPicker || isOpen) return;
    setDraft(getInitialDraft());
    setIsOpen(true);
  };

  const closePicker = (restoreFocus: boolean) => {
    setIsOpen(false);
    if (restoreFocus) focusInput();
  };

  // Clique fora da caixa e do campo fecha sem mudar nada. O Popover em modo âncora não faz isso sozinho.
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (wrapperRef.current?.contains(target) || boxRef.current?.contains(target)) return;
      setIsOpen(false);
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [isOpen]);

  // ↓ no campo leva o foco para a coluna de horas. A caixa fica num Portal e pode ainda não existir
  // no DOM logo depois de abrir, então tenta por alguns frames.
  useEffect(() => {
    if (!isOpen || columnFocusRequest === 0) return undefined;
    let frame = 0;
    let attempts = 0;
    const tryFocus = () => {
      const column = boxRef.current?.querySelector<HTMLElement>('[role="spinbutton"]');
      if (column) {
        column.focus();
        return;
      }
      attempts += 1;
      if (attempts < 10) frame = requestAnimationFrame(tryFocus);
    };
    tryFocus();
    return () => cancelAnimationFrame(frame);
  }, [isOpen, columnFocusRequest]);

  const handleSave = () => {
    // O rascunho só vira valor se for um horário permitido; sem nenhum horário possível, Salvar não grava nada
    if (!allowedSlots.includes(draft)) return;
    emit(toTimeValue(draft));
    setIsEditing(false);
    setTempText('');
    setInternalError('');
    closePicker(true);
  };

  const handleCancel = () => closePicker(true);

  // ─── Digitação ────────────────────────────────────────────────────────────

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
      setIsEditing(false);
      setTempText('');
      setInternalError('');
      emit(null);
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

    setInternalError('');
    setIsEditing(false);
    setTempText('');
    emit(toTimeValue(snapped));
    if (isOpen) setDraft(snapped);
  };

  const handleFocus = () => {
    if (skipOpenOnFocusRef.current) {
      skipOpenOnFocusRef.current = false;
      return;
    }
    openPicker();
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    // Horário pela metade não vale: ao sair do campo, volta a mostrar o valor salvo.
    // Um horário completo com erro continua na tela para a pessoa ver o que corrigir.
    if (isEditing && !internalError) {
      setIsEditing(false);
      setTempText('');
    }
    onBlur?.(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const { key } = event;

    if (key === 'ArrowDown') {
      if (disabled || !showPicker) return;
      event.preventDefault();
      openPicker();
      setColumnFocusRequest((n) => n + 1);
      return;
    }

    if (key === 'Enter') {
      // Fechada, o Enter segue para o formulário
      if (isOpen) {
        event.preventDefault();
        setIsOpen(false);
      }
      return;
    }

    if (key === 'Escape') {
      if (isOpen) {
        event.preventDefault();
        setIsOpen(false);
      }
      return;
    }

    if (key === 'Tab') {
      if (isOpen) setIsOpen(false);
      return;
    }

    if (event.ctrlKey || event.metaKey || event.altKey || key.length !== 1) return;

    // Só números; em en-us, também "a" e "p" para o período
    const isAllowedChar = /\d/.test(key) || (twelveHour && /[ap]/i.test(key));
    if (!isAllowedChar) event.preventDefault();
  };

  // ─── Caixa ────────────────────────────────────────────────────────────────

  const handleBoxKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    // O Tab passa de coluna em coluna e pelos botões, sem sair da caixa; Esc volta para o campo
    const focusables = Array.from(
      boxRef.current?.querySelectorAll<HTMLElement>('[role="spinbutton"], button:not([disabled])') ?? []
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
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

  // ─── Mensagens ────────────────────────────────────────────────────────────

  const internalErrorText = internalError === 'range' || (internalError === 'invalid' && hasRange)
    ? getRangeMessage(locale, constraints)
    : internalError === 'invalid'
      ? texts.invalid
      : '';
  // Prioridade: erro do que está sendo digitado > erro externo (error + errorMessage) > helperText
  const displayErrorMessage = internalErrorText || (error ? errorMessage : undefined);
  const hasError = error || !!internalError;

  const containerStyle = { '--giro-scale': scale } as React.CSSProperties;

  return (
    <div
      ref={wrapperRef}
      className={clsx(styles.timePicker, className)}
      style={{ ...containerStyle, ...style }}
      {...rest}
    >
      <Popover
        open={showPicker && isOpen}
        onOpenChange={(open) => {
          if (open) return;
          // Esc com o foco na caixa: fecha sem mudar e devolve o foco ao campo
          const restoreFocus = isFocusInsideBox();
          closePicker(restoreFocus);
        }}
        asAnchor
        ariaLabelledBy={titleId}
        className={styles.popoverContent}
        side={pickerSide}
        align={pickerAlign}
        sideOffset={8}
        trigger={
          // Âncora é o campo inteiro (label + input + ajuda): a caixa abre 8 px abaixo do texto de ajuda
          <div className={styles.anchor}>
          <TextField
            ref={setInputRef}
            className={styles.textfieldContainer}
            type="text"
            inputMode="numeric"
            icon={
              <Clock16Regular
                onClick={!disabled && showPicker ? () => (isOpen ? setIsOpen(false) : openPicker()) : undefined}
                className={clsx(styles.timePickerIcon, (disabled || !showPicker) && styles.timePickerIconDisabled)}
              />
            }
            onChange={(next: string | number) => handleTextChange(String(next))}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onClick={openPicker}
            autoComplete="off"
            value={displayValue}
            helperText={helperText || undefined}
            errorMessage={displayErrorMessage || undefined}
            error={hasError || undefined}
            required={required}
            label={label}
            disabled={disabled}
            scale={scale}
            id={fieldId}
            data-testid={testId}
            placeholder={texts.placeholder}
            aria-label={label ? undefined : texts.fallbackLabel}
            aria-haspopup={showPicker ? 'dialog' : undefined}
            aria-expanded={showPicker ? isOpen : undefined}
            aria-controls={showPicker && isOpen ? boxId : undefined}
          />
          </div>
        }
        content={
          // O conteúdo do Popover já é o role="dialog", com o título como nome; esta é só a caixa visual.
          // O onKeyDown cuida do Tab entre as colunas e os botões; a caixa em si não recebe foco.
          // eslint-disable-next-line jsx-a11y/no-static-element-interactions
          <div
            ref={boxRef}
            id={boxId}
            className={styles.box}
            style={containerStyle}
            onKeyDown={handleBoxKeyDown}
          >
            <p id={titleId} className={styles.title}>{texts.title}</p>

            <div className={styles.columns}>
              <div className={styles.selection} aria-hidden="true" />
              <TimeColumn
                options={hourOptions}
                selectedIndex={hourIndex}
                onSelect={selectHour}
                wrap={!hasRange}
                ariaLabel={texts.hours}
                onEnter={handleSave}
              />
              <div className={styles.separator} aria-hidden="true">:</div>
              <TimeColumn
                options={minuteOptions}
                selectedIndex={minuteIndex}
                onSelect={selectMinute}
                wrap={!hasRange}
                ariaLabel={texts.minutes}
                onEnter={handleSave}
              />
              {twelveHour && (
                <TimeColumn
                  options={periodOptions}
                  selectedIndex={periodIndex}
                  onSelect={selectPeriod}
                  wrap={false}
                  ariaLabel={texts.period}
                  onEnter={handleSave}
                />
              )}
            </div>

            <div className={styles.footer}>
              <Button variant="outlined" size="lg" fullWidth onClick={handleCancel}>
                {texts.cancel}
              </Button>
              <Button variant="filled" size="lg" fullWidth onClick={handleSave} disabled={hasNoSlots}>
                {texts.save}
              </Button>
            </div>
          </div>
        }
      />
      {/* Como num campo nativo, desabilitado não é enviado no formulário */}
      {name && <input type="hidden" name={name} value={committedValue ?? ''} disabled={disabled} />}
    </div>
  );
});

TimePicker.displayName = 'TimePicker';

export default React.memo(TimePicker);

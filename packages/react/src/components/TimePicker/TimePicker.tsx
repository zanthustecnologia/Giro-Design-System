import { Clock16Regular } from '@fluentui/react-icons';
import clsx from 'clsx';
import React, { useCallback, useEffect, useId, useMemo, useRef, useState, KeyboardEvent } from 'react';

import { forwardRef } from '../../utils/forwardRef';
import Button from '../Button';
import Popover from '../Popover';
import TextField from '../TextField';
import TimeColumn from './components/TimeColumn/TimeColumn';
import { useTimeDraft } from './hooks/useTimeDraft';
import { useTimeInput } from './hooks/useTimeInput';
import styles from './TimePicker.module.scss';
import {
  getAllowedSlots,
  getRangeMessage,
  is12h,
  parseTimeValue,
  toTimeValue,
} from './Utils/TimeUtils';

import type { ITimePickerProps } from './TimePicker.types';
import type { TimeConstraints } from './Utils/TimeUtils';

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

/** Passo inválido (0, negativo, fracionado ou maior que a coluna) vira 1 */
const normalizeStep = (step: number | undefined, limit: number) =>
  Number.isInteger(step) && (step as number) >= 1 && (step as number) < limit ? (step as number) : 1;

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

  const [isOpen, setIsOpen] = useState(false);
  // Desabilitado ou sem caixa, ela fecha; quando volta, não reabre sozinha. O ajuste é feito no render
  // (e não num useEffect): o React refaz o render antes de pintar, sem um frame com a caixa aberta.
  const canOpen = showPicker && !disabled;
  if (isOpen && !canOpen) setIsOpen(false);
  const isPickerOpen = isOpen && canOpen;
  const [columnFocusRequest, setColumnFocusRequest] = useState(0);

  // Rascunho da caixa: rolar muda só o rascunho; o campo muda quando a pessoa toca em Salvar
  const {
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
  } = useTimeDraft({ twelveHour, constraints, allowedSlots, hasRange });

  const {
    committedValue,
    committedMinutes,
    displayValue,
    internalError,
    commit,
    handleTextChange,
    discardPartial,
  } = useTimeInput({
    value,
    defaultValue,
    onChange,
    locale,
    constraints,
    allowedSlots,
    // Com a caixa aberta, o horário digitado também move as colunas
    onTypedTime: (minutes) => { if (isPickerOpen) setDraft(minutes); },
  });

  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  // Evita que devolver o foco ao campo (depois de fechar a caixa) a reabra pelo onFocus
  const skipOpenOnFocusRef = useRef(false);

  const setInputRef = useCallback((node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
  }, [ref]);

  const focusInput = () => {
    const input = inputRef.current;
    if (!input || document.activeElement === input) return;
    skipOpenOnFocusRef.current = true;
    input.focus();
    // Se o foco não chegou (ex.: campo desabilitado), a flag não pode ficar presa
    skipOpenOnFocusRef.current = false;
  };

  const isFocusInsideBox = () => !!boxRef.current?.contains(document.activeElement);

  const openPicker = () => {
    if (!canOpen || isPickerOpen) return;
    resetDraft(committedMinutes);
    setIsOpen(true);
  };

  const closePicker = (restoreFocus: boolean) => {
    setIsOpen(false);
    if (restoreFocus) focusInput();
  };

  // Clique fora da caixa e do campo fecha sem mudar nada. O Popover em modo âncora não faz isso sozinho.
  useEffect(() => {
    if (!isPickerOpen) return undefined;
    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (wrapperRef.current?.contains(target) || boxRef.current?.contains(target)) return;
      setIsOpen(false);
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [isPickerOpen]);

  // ↓ no campo leva o foco para a coluna de horas. A caixa fica num Portal e pode ainda não existir
  // no DOM logo depois de abrir, então tenta por alguns frames.
  useEffect(() => {
    if (!isPickerOpen || columnFocusRequest === 0) return undefined;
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
  }, [isPickerOpen, columnFocusRequest]);

  const handleSave = () => {
    // O rascunho só vira valor se for um horário permitido; sem nenhum horário possível, Salvar não grava nada
    if (!allowedSlots.includes(draft)) return;
    commit(toTimeValue(draft));
    closePicker(true);
  };

  const handleCancel = () => closePicker(true);

  // ─── Digitação ────────────────────────────────────────────────────────────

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
    discardPartial();
    onBlur?.(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const { key } = event;

    if (key === 'ArrowDown') {
      if (!canOpen) return;
      event.preventDefault();
      openPicker();
      setColumnFocusRequest((n) => n + 1);
      return;
    }

    if (key === 'Enter') {
      // Fechada, o Enter segue para o formulário
      if (isPickerOpen) {
        event.preventDefault();
        setIsOpen(false);
      }
      return;
    }

    if (key === 'Escape') {
      if (isPickerOpen) {
        event.preventDefault();
        setIsOpen(false);
      }
      return;
    }

    if (key === 'Tab') {
      if (isPickerOpen) setIsOpen(false);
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
        open={isPickerOpen}
        onOpenChange={(open) => {
          if (open) return;
          // Esc com o foco na caixa: fecha sem mudar e devolve o foco ao campo
          const restoreFocus = isFocusInsideBox();
          closePicker(restoreFocus);
        }}
        asAnchor
        ariaLabelledBy={titleId}
        className={styles['timePicker__popover']}
        side={pickerSide}
        align={pickerAlign}
        sideOffset={8}
        trigger={
          // Âncora é o campo inteiro (label + input + ajuda): a caixa abre 8 px abaixo do texto de ajuda
          <div className={styles['timePicker__anchor']}>
          <TextField
            ref={setInputRef}
            className={styles['timePicker__field']}
            type="text"
            inputMode="numeric"
            icon={
              <Clock16Regular
                onClick={canOpen ? () => (isPickerOpen ? setIsOpen(false) : openPicker()) : undefined}
                className={clsx(styles['timePicker__icon'], !canOpen && styles['timePicker__icon--disabled'])}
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
            aria-expanded={showPicker ? isPickerOpen : undefined}
            aria-controls={isPickerOpen ? boxId : undefined}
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
            className={styles['timePicker__box']}
            style={containerStyle}
            onKeyDown={handleBoxKeyDown}
          >
            <p id={titleId} className={styles['timePicker__title']}>{texts.title}</p>

            <div className={styles['timePicker__columns']}>
              <div className={styles['timePicker__selection']} aria-hidden="true" />
              <TimeColumn
                options={hourOptions}
                selectedIndex={hourIndex}
                onSelect={selectHour}
                wrap={!hasRange}
                ariaLabel={texts.hours}
                onEnter={handleSave}
              />
              <div className={styles['timePicker__separator']} aria-hidden="true">:</div>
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

            <div className={styles['timePicker__footer']}>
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

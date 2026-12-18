import { Calendar16Regular } from '@fluentui/react-icons';
import clsx from 'clsx';
import React, { useState, useEffect, useRef, useCallback, useId, KeyboardEvent } from 'react';

import { forwardRef } from '../../utils/forwardRef';
import Calendar from '../Calendar/Calendar';
import { getCalendarDayFocusTarget, getNextTabbableAfter, getTabbablesIn } from '../Calendar/calendarFocus';
import Popover from '../Popover';
import TextField from '../TextField';
import styles from './DatePicker.module.scss';
import {
  formatDate,
  parseDate,
  applyDateMask,
  isValidDateFormat,
  validatePartialDate,
  isDateInRange,
  formatDateRange,
  applyDateRangeMask,
  splitDateRange,
  DATE_LENGTH,
  DATE_RANGE_LENGTH,
} from './Utils/DateUtils';

import type { DatePickerProps } from './DatePicker.types';
import type { DateRange } from '../Calendar/Calendar.types';

type DatePickerValue = Date | DateRange | null;
type InternalError = '' | 'invalid' | 'range' | 'order';

/** Data que define o mês exibido no calendário: a própria data ou o início do intervalo. */
const getMonthDate = (next: DatePickerValue | undefined): Date | undefined =>
  next instanceof Date ? next : (next?.from ?? undefined);

const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(({
  mode = 'single',
  locale = 'pt-br',
  calendarSide = 'bottom',
  calendarAlign = 'start',
  helperText,
  required = false,
  label,
  value,
  defaultValue,
  onChange,
  disabled = false,
  error = false,
  errorMessage,
  minDate,
  maxDate,
  showCalendar = true,
  'data-testid': testId,
  scale = 1,
  id,
  className,
  style,
  ...rest
}, ref) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const calendarId = `${fieldId}-calendar`;

  const containerStyle = { '--giro-scale': scale } as React.CSSProperties;

  const isRange = mode === 'range';
  // `value`, `defaultValue` e `onChange` mudam de tipo conforme o `mode`; internamente
  // são tratados como a união dos dois e lidos de acordo com `isRange`.
  const emitChange = onChange as ((next: DatePickerValue) => void) | undefined;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<DatePickerValue>(defaultValue || null);
  const [tempInputValue, setTempInputValue] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [internalError, setInternalError] = useState<InternalError>('');
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
  // Mês exibido no calendário: abre no mês da data selecionada (no modo `range`, do início
  // do intervalo) ou no mês atual, se não houver
  const [currentDate, setCurrentDate] = useState<Date>(
    () => getMonthDate(value) ?? getMonthDate(defaultValue) ?? new Date()
  );
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const calendarContainerRef = useRef<HTMLDivElement>(null);
  // Evita que devolver o foco ao input (após fechar o calendário) o reabra pelo onFocus
  const skipOpenOnFocusRef = useRef(false);
  const focusDayFrameRef = useRef<number | null>(null);

  const currentValue = (isControlled ? value : internalValue) ?? null;
  const currentSelectedDate = isRange ? null : (currentValue as Date | null);
  const currentRange = isRange ? (currentValue as DateRange | null) : null;
  const isRangeComplete = !!(currentRange?.from && currentRange?.to);

  const setInputRefs = useCallback((node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  }, [ref]);

  // Em modo controlado, acompanha mudanças externas do value (compara por timestamp para não
  // resetar o mês navegado quando o pai recria o mesmo Date a cada render). No modo `range`,
  // acompanha só o início: o fim pode estar num mês para o qual o usuário navegou.
  const controlledTime = getMonthDate(value)?.getTime() ?? null;
  useEffect(() => {
    if (controlledTime !== null) setCurrentDate(new Date(controlledTime));
  }, [controlledTime]);
  const hasValidationError = error || !!internalError;
  const formattedValue = isRange
    ? formatDateRange(currentRange, locale)
    : (currentSelectedDate ? formatDate(currentSelectedDate, locale) : '');
  const displayValue = isEditing ? tempInputValue : formattedValue;

  const datePlaceholder = locale === 'en-us' ? 'MM/DD/YYYY' : 'DD/MM/YYYY';
  const placeholder = isRange ? `${datePlaceholder} - ${datePlaceholder}` : datePlaceholder;

  // Um <label htmlFor={id}> externo só é conhecido depois de montar; o aria-label padrão o encobriria
  const [hasExternalLabel, setHasExternalLabel] = useState(false);
  // O <label htmlFor> aponta para o id do campo: reavalia quando ele muda
  useEffect(() => {
    setHasExternalLabel(!!inputRef.current?.labels?.length);
  }, [fieldId]);

  // Com label (prop ou <label htmlFor> externo), o nome acessível vem dele; sem label, usa um nome conforme o locale
  const fallbackAriaLabel = label || hasExternalLabel ? undefined : (locale === 'en-us' ? 'Date' : 'Data');
  const invalidDateMessage = locale === 'en-us' ? 'Invalid date' : 'Data inválida';
  const outOfRangeMessage = locale === 'en-us' ? 'Date out of allowed range' : 'Data fora do intervalo permitido';
  const invalidOrderMessage = locale === 'en-us'
    ? 'End date cannot be before start date'
    : 'A data final não pode ser anterior à inicial';
  const internalErrorText = internalError === 'invalid'
    ? invalidDateMessage
    : internalError === 'range'
      ? outOfRangeMessage
      : internalError === 'order'
        ? invalidOrderMessage
        : '';
  // Prioridade, igual ao TextField: erro externo (error + errorMessage) > validação interna > helperText
  const displayErrorMessage = (error ? errorMessage : undefined) || internalErrorText;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      const isInsideWrapper = wrapperRef.current?.contains(target as Node);
      const isInsideCalendar = !!target.closest?.('[data-radix-popper-content-wrapper]');
      if (!isInsideWrapper && !isInsideCalendar) {
        setIsCalendarOpen(false);
      }
    }
    if (isCalendarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCalendarOpen]);

  useEffect(() => () => {
    if (focusDayFrameRef.current !== null) cancelAnimationFrame(focusDayFrameRef.current);
  }, []);

  const isFocusInsideCalendar = () =>
    !!calendarContainerRef.current?.contains(document.activeElement);

  const focusInput = () => {
    const input = inputRef.current;
    if (!input || document.activeElement === input) return;
    skipOpenOnFocusRef.current = true;
    input.focus();
    // Se o foco não chegou (ex.: input desabilitado), não deixa a flag presa
    skipOpenOnFocusRef.current = false;
  };

  // O calendário é renderizado num Portal e pode ainda não existir no DOM quando acabou de abrir;
  // tenta por alguns frames até encontrar o dia que deve receber o foco.
  // Com `onlyIfSide`, só foca se o calendário tiver sido desenhado daquele lado do campo.
  const focusCalendarDay = (attempt = 0, onlyIfSide?: string) => {
    const day = getCalendarDayFocusTarget(calendarContainerRef.current);
    const side = onlyIfSide ? getRenderedCalendarSide() : undefined;
    if (day && side !== null) {
      if (!onlyIfSide || side === onlyIfSide) day.focus();
      focusDayFrameRef.current = null;
      return;
    }
    if (attempt < 10) {
      focusDayFrameRef.current = requestAnimationFrame(() => focusCalendarDay(attempt + 1, onlyIfSide));
    }
  };

  // Lado em que o Popover realmente desenhou o calendário: ele vira sozinho quando falta espaço,
  // então pode diferir do calendarSide. Retorna null enquanto o Radix ainda não posicionou o
  // conteúdo (até lá o wrapper fica fora da tela em translate(0, -200%) e o data-side é o pedido).
  const getRenderedCalendarSide = () => {
    const content = calendarContainerRef.current?.closest<HTMLElement>('[data-side]');
    const wrapper = content?.closest<HTMLElement>('[data-radix-popper-content-wrapper]');
    if (!content || wrapper?.style.transform.includes('-200%')) return null;
    return content.getAttribute('data-side');
  };

  const commitValue = useCallback((next: DatePickerValue) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    emitChange?.(next);
    setIsEditing(false);
    setTempInputValue('');
    setInternalError('');
  }, [isControlled, emitChange]);

  const handleDateChange = useCallback((next: DatePickerValue) => {
    commitValue(next);
    const monthDate = getMonthDate(next);
    if (monthDate) {
      setCurrentDate(monthDate);
    }
  }, [commitValue]);

  /** Limpa o valor sem sair do modo de edição (o texto digitado continua no campo). */
  const clearValueKeepingText = () => {
    if (!isControlled) setInternalValue(null);
    emitChange?.(null);
  };

  const handleIconClick = () => {
    if (!showCalendar) return;
    setIsCalendarOpen((prev) => !prev);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const { key } = event;

    // ↓ ou Alt+↓: abre o calendário (se preciso) e leva o foco para o dia selecionado / hoje
    if (key === 'ArrowDown') {
      event.preventDefault();
      if (!showCalendar) return;
      if (!isCalendarOpen) setIsCalendarOpen(true);
      focusCalendarDay();
      return;
    }

    // ↑: entra no calendário só quando ele está desenhado acima do campo. Fechado, só abre se
    // calendarSide="top"; mesmo assim, se o Popover o virar para baixo, abre sem mover o foco.
    if (key === 'ArrowUp') {
      event.preventDefault();
      if (!showCalendar) return;
      if (!isCalendarOpen) {
        if (calendarSide !== 'top') return;
        setIsCalendarOpen(true);
      }
      focusCalendarDay(0, 'top');
      return;
    }

    if (key === 'Enter' && isRange) {
      // O intervalo digitado já é aplicado ao completar; o Enter só fecha ou abre o calendário
      if (isCalendarOpen) {
        if (isRangeComplete) setIsCalendarOpen(false);
        event.preventDefault();
        return;
      }
      if (showCalendar) {
        setIsCalendarOpen(true);
        event.preventDefault();
        return;
      }
    }

    if (key === 'Enter') {
      if (isCalendarOpen) {
        if (currentSelectedDate) {
          setIsCalendarOpen(false);
          event.preventDefault();
          return;
        }
        if (tempInputValue.length === DATE_LENGTH && isValidDateFormat(tempInputValue, locale)) {
          const parsedDate = parseDate(tempInputValue, locale);
          if (parsedDate && !isNaN(parsedDate.getTime())) {
            if (!isDateInRange(parsedDate, minDate, maxDate)) {
              setInternalError('range');
              event.preventDefault();
              return;
            }
            handleDateChange(parsedDate);
            setIsCalendarOpen(false);
            event.preventDefault();
            return;
          }
        }
      } else if (showCalendar) {
        setIsCalendarOpen(true);
        event.preventDefault();
        return;
      }
    }

    if (key === 'Escape') {
      if (isCalendarOpen) {
        setIsCalendarOpen(false);
        event.preventDefault();
        return;
      }
    }

    // Tab/Shift+Tab nunca podem ser bloqueados (evita keyboard trap).
    // O calendário fecha porque o Popover em modo asAnchor não fecha sozinho ao perder o foco.
    if (key === 'Tab') {
      if (isCalendarOpen) setIsCalendarOpen(false);
      return;
    }

    // Atalhos (colar, copiar, recortar, selecionar tudo). O valor colado passa pela máscara em handleTextFieldChange.
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const controlKeys = [
      'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Home', 'End',
    ];

    if (controlKeys.includes(key)) {
      return;
    }

    if (!/^\d$/.test(key)) {
      event.preventDefault();
    }
  };

  const handleDaySelect = (newSelectedDate: Date) => {
    const shouldRestoreFocus = isFocusInsideCalendar();
    setIsCalendarOpen(false);
    handleDateChange(newSelectedDate);
    if (shouldRestoreFocus) focusInput();
  };

  const handleRangeSelect = (range: DateRange | undefined) => {
    if (!range?.from) {
      commitValue(null);
      return;
    }
    // O react-day-picker marca o primeiro clique como `{ from: dia, to: dia }`. Aqui ele
    // vira `{ from: dia, to: undefined }`, para o campo e o `onChange` mostrarem que falta o fim.
    const isSameDay = !!range.to && range.to.getTime() === range.from.getTime();
    const next: DateRange = { from: range.from, to: isSameDay ? undefined : range.to };
    // Não muda o mês exibido: o fim pode estar em outro mês, já navegado pelo usuário
    commitValue(next);
    if (next.to) {
      const shouldRestoreFocus = isFocusInsideCalendar();
      setIsCalendarOpen(false);
      if (shouldRestoreFocus) focusInput();
    }
  };

  const handleFocus = () => {
    if (skipOpenOnFocusRef.current) {
      skipOpenOnFocusRef.current = false;
      return;
    }
    if (!disabled && showCalendar) {
      setIsCalendarOpen(true);
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const input = event.currentTarget;
    const pasted = event.clipboardData.getData('text');
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    handleTextFieldChange(input.value.slice(0, start) + pasted + input.value.slice(end));
  };

  // Clicar no campo já focado (ex.: depois de escolher um dia, quando o foco volta ao input)
  // não dispara onFocus, então o clique também abre o calendário
  const handleInputClick = () => {
    if (!disabled && showCalendar && !isCalendarOpen) {
      setIsCalendarOpen(true);
    }
  };

  // Dentro do calendário o Tab percorre os controles (mês anterior, próximo mês, ano, dia) e só
  // sai nas bordas: Tab no último fecha e segue para o próximo componente; Shift+Tab no primeiro
  // fecha e volta para o input. O destino é calculado à mão porque o calendário fica num Portal
  // no fim do <body>.
  const handleCalendarKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const active = document.activeElement as HTMLElement | null;

    // Grade de mês/ano aberta (role="dialog" aria-modal): o Tab circula dentro dela e o Escape a fecha
    const overlay = active?.closest<HTMLElement>('[data-calendar-overlay]');
    if (overlay) {
      const inOverlay = getTabbablesIn(overlay);
      const first = inOverlay[0];
      const last = inOverlay[inOverlay.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    const inside = getTabbablesIn(calendarContainerRef.current);
    const edge = event.shiftKey ? inside[0] : inside[inside.length - 1];
    // Fora das bordas, o Tab segue a ordem normal entre os controles do calendário
    if (edge && active !== edge) return;

    event.preventDefault();
    setIsCalendarOpen(false);
    const next = event.shiftKey
      ? null
      : getNextTabbableAfter(inputRef.current, calendarContainerRef.current);
    if (next) {
      next.focus();
    } else {
      focusInput();
    }
  };

  // Escape com o foco na grade de mês/ano fecha só a grade (tratado pelo Calendar), não o calendário
  const handleEscapeKeyDown = (event: globalThis.KeyboardEvent) => {
    if ((event.target as Element | null)?.closest?.('[data-calendar-overlay]')) {
      event.preventDefault();
    }
  };

  const handleRangeTextChange = (text: string) => {
    const maskedValue = applyDateRangeMask(text, locale);

    setTempInputValue(maskedValue);
    setIsEditing(true);

    if (maskedValue === '') {
      setInternalError('');
      handleDateChange(null);
      setCurrentDate(new Date());
      return;
    }

    const [startText, endText] = splitDateRange(maskedValue);
    const startResult = validatePartialDate(startText, locale);
    const endResult = endText ? validatePartialDate(endText, locale) : 'incomplete';

    if (startResult === 'invalid' || endResult === 'invalid') {
      setInternalError('invalid');
      if (maskedValue.length === DATE_RANGE_LENGTH) clearValueKeepingText();
      return;
    }

    setInternalError('');
    if (maskedValue.length !== DATE_RANGE_LENGTH) return;

    const from = parseDate(startText, locale);
    const to = parseDate(endText, locale);
    if (!from || !to) return;

    if (!isDateInRange(from, minDate, maxDate) || !isDateInRange(to, minDate, maxDate)) {
      setInternalError('range');
      clearValueKeepingText();
      return;
    }
    if (to.getTime() < from.getTime()) {
      setInternalError('order');
      clearValueKeepingText();
      return;
    }
    handleDateChange({ from, to });
  };

  const handleTextFieldChange = (value: string) => {
    if (isRange) {
      handleRangeTextChange(value);
      return;
    }

    const maskedValue = applyDateMask(value, locale);

    setTempInputValue(maskedValue);
    setIsEditing(true);

    if (maskedValue === '') {
      setInternalError('');
      handleDateChange(null);
      setCurrentDate(new Date());
      return;
    }

    const result = validatePartialDate(maskedValue, locale);

    if (result === 'invalid') {
      setInternalError('invalid');
      if (maskedValue.length === DATE_LENGTH) clearValueKeepingText();
    } else if (result === 'valid') {
      setInternalError('');
      if (maskedValue.length === DATE_LENGTH) {
        const parsedDate = parseDate(maskedValue, locale);
        if (parsedDate) {
          if (!isDateInRange(parsedDate, minDate, maxDate)) {
            setInternalError('range');
            clearValueKeepingText();
            return;
          }
          handleDateChange(parsedDate);
          setCurrentDate(parsedDate);
        }
      }
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={clsx(styles.datePicker, className)}
      style={{ ...containerStyle, ...style }}
      {...rest}
    >
        <Popover
          open={showCalendar && isCalendarOpen}
          onOpenChange={(open) => {
            if (!showCalendar) return;
            // Fechou por Escape com o foco dentro do calendário: devolve o foco ao input
            if (!open && isFocusInsideCalendar()) focusInput();
            setIsCalendarOpen(open);
          }}
          onEscapeKeyDown={handleEscapeKeyDown}
          asAnchor={true}
          trigger={
            <TextField
              ref={setInputRefs}
              className={styles.textfieldContainer}
              type="text"
              inputMode="numeric"
              icon={
                <Calendar16Regular 
                  onClick={!disabled ? handleIconClick : undefined}
                  className={clsx(
                    styles.datePickerIcon,
                    disabled && styles.datePickerIconDisabled
                  )}
                />
              }
              onChange={(e: string | number) => {
                handleTextFieldChange(String(e));
              }}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onClick={handleInputClick}
              onPaste={handlePaste}
              autoComplete="off"
              value={displayValue}
              helperText={helperText || undefined}
              errorMessage={displayErrorMessage || undefined}
              error={hasValidationError || undefined}
              maxLength={isRange ? DATE_RANGE_LENGTH : DATE_LENGTH}
              required={required}
              label={label}
              disabled={disabled}
              scale={scale}
              id={fieldId}
              data-testid={testId}
              placeholder={placeholder}
              aria-label={fallbackAriaLabel}
              aria-haspopup="dialog"
              aria-expanded={showCalendar && isCalendarOpen}
              // Só aponta para o calendário quando ele existe no DOM (o Popover desmonta o conteúdo fechado)
              aria-controls={showCalendar && isCalendarOpen ? calendarId : undefined}
            />       
          }
          content={
            // Delegação do Tab para os botões do calendário; o container não recebe foco
            // eslint-disable-next-line jsx-a11y/no-static-element-interactions
            <div ref={calendarContainerRef} onKeyDown={handleCalendarKeyDown}>
            <Calendar
              {...(isRange
                ? {
                  mode: 'range' as const,
                  selectedRange: currentRange,
                  onRangeSelect: handleRangeSelect,
                }
                : {
                  mode: 'single' as const,
                  selected: currentSelectedDate,
                  onDaySelect: handleDaySelect,
                  onClear: () => {
                    handleDateChange(null);
                    setCurrentDate(new Date());
                  },
                })}
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              locale={locale}
              format={locale === 'en-us' ? 'mm/dd/yyyy' : 'dd/mm/yyyy'}
              minDate={minDate}
              maxDate={maxDate}
              scale={scale}
              id={calendarId}
            />
            </div>
          }
          side={calendarSide}
          align={calendarAlign}
          sideOffset={8}
        />         
    </div>
  );
});

DatePicker.displayName = 'DatePicker';

export default React.memo(DatePicker);
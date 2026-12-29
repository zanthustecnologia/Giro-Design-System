import { Calendar16Regular } from '@fluentui/react-icons';
import clsx from 'clsx';
import React, { useState, useEffect, useRef, useCallback, useId, KeyboardEvent } from 'react';

import { forwardRef } from '../../utils/forwardRef';
import Calendar from '../Calendar/Calendar';
import Popover from '../Popover';
import TextField from '../TextField';
import styles from './DatePicker.module.scss';
import { useCalendarFocus } from './hooks/useCalendarFocus';
import { formatDate, parseDate, applyDateMask, isValidDateFormat, validatePartialDate, isDateInRange } from './Utils/DateUtils';

import type { DatePickerProps } from './DatePicker.types';

const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(({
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

  const isControlled = value !== undefined;
  const [internalDate, setInternalDate] = useState<Date | null>(defaultValue || null);
  const [tempInputValue, setTempInputValue] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [internalError, setInternalError] = useState<string>('');
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
  // Mês exibido no calendário: abre no mês da data selecionada (ou no mês atual, se não houver)
  const [currentDate, setCurrentDate] = useState<Date>(() => value ?? defaultValue ?? new Date());
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const {
    calendarContainerRef,
    focusCalendar,
    focusInput,
    isFocusInsideCalendar,
    consumeSkipOpenOnFocus,
    handleCalendarKeyDown,
    handleEscapeKeyDown,
  } = useCalendarFocus({ inputRef, setIsCalendarOpen });

  const currentSelectedDate = isControlled ? value : internalDate;

  const setInputRefs = useCallback((node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  }, [ref]);

  // Em modo controlado, acompanha mudanças externas do value (compara por timestamp para não
  // resetar o mês navegado quando o pai recria o mesmo Date a cada render)
  const controlledTime = value ? value.getTime() : null;
  useEffect(() => {
    if (controlledTime !== null) setCurrentDate(new Date(controlledTime));
  }, [controlledTime]);
  const hasValidationError = error || !!internalError;
  const displayValue = isEditing ? tempInputValue : (currentSelectedDate ? formatDate(currentSelectedDate, locale) : '');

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
  const internalErrorText = internalError === 'invalid'
    ? invalidDateMessage
    : internalError === 'range'
      ? outOfRangeMessage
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

  const handleDateChange = useCallback((newDate: Date | null) => {
    if (!isControlled) {
      setInternalDate(newDate);
    }
    onChange?.(newDate);
    setIsEditing(false);
    setTempInputValue('');
    setInternalError('');
    if (newDate) {
      setCurrentDate(newDate);
    }
  }, [isControlled, onChange]);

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
      focusCalendar();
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
      focusCalendar(0, 'top');
      return;
    }

    if (key === 'Enter') {
      if (isCalendarOpen) {
        if (currentSelectedDate) {
          setIsCalendarOpen(false);
          event.preventDefault();
          return;
        }
        if (tempInputValue.length === 10 && isValidDateFormat(tempInputValue, locale)) {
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

  // O react-day-picker trata acionar o dia já selecionado (clique ou Enter/Espaço) como desmarcar,
  // e o Calendar avisa por onClear. No DatePicker isso confirma a data: mantém o valor, fecha o
  // calendário e devolve o foco ao campo. Para apagar a data, o usuário limpa o texto do campo.
  const handleSelectedDayReselect = () => {
    const shouldRestoreFocus = isFocusInsideCalendar();
    setIsCalendarOpen(false);
    if (shouldRestoreFocus) focusInput();
  };

  const handleFocus = () => {
    if (consumeSkipOpenOnFocus()) return;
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

  const handleTextFieldChange = (value: string) => {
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
      if (maskedValue.length === 10) {
        if (!isControlled) setInternalDate(null);
        onChange?.(null);
      }
    } else if (result === 'valid') {
      setInternalError('');
      if (maskedValue.length === 10) {
        const parsedDate = parseDate(maskedValue, locale);
        if (parsedDate) {
          if (!isDateInRange(parsedDate, minDate, maxDate)) {
            setInternalError('range');
            if (!isControlled) setInternalDate(null);
            onChange?.(null);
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
              maxLength={10}
              required={required}
              label={label}
              disabled={disabled}
              scale={scale}
              id={fieldId}
              data-testid={testId}
              placeholder={locale === 'en-us' ? 'MM/DD/YYYY' : 'DD/MM/YYYY'}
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
              selected={currentSelectedDate}
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              onDaySelect={handleDaySelect}
              locale={locale}
              format={locale === 'en-us' ? 'mm/dd/yyyy' : 'dd/mm/yyyy'}
              minDate={minDate}
              maxDate={maxDate}
              scale={scale}
              id={calendarId}
              onClear={handleSelectedDayReselect}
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
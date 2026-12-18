import { Calendar16Regular } from '@fluentui/react-icons';
import clsx from 'clsx';
import React, { useState, useEffect, useRef, useCallback, useId, KeyboardEvent } from 'react';

import Calendar from '../Calendar/Calendar';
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

const DatePicker: React.FC<DatePickerProps> = ({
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
  error: externalError,
  minDate,
  maxDate,
  showCalendar = true,
  'data-testid': testId,
  scale = 1,
  id,
  className,
  style,
  ...rest
}) => {
  const fieldId = useId();
  const calendarId = `${fieldId}-calendar`;

  const containerStyle = { '--giro-scale': scale } as React.CSSProperties;

  const isRange = mode === 'range';
  const emitChange = onChange as ((next: DatePickerValue) => void) | undefined;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<DatePickerValue>(defaultValue || null);
  const [tempInputValue, setTempInputValue] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [internalError, setInternalError] = useState<InternalError>('');
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const wrapperRef = useRef<HTMLDivElement>(null);

  const currentValue = (isControlled ? value : internalValue) ?? null;
  const currentSelectedDate = isRange ? null : (currentValue as Date | null);
  const currentRange = isRange ? (currentValue as DateRange | null) : null;
  const isRangeComplete = !!(currentRange?.from && currentRange?.to);
  const hasValidationError = !!(externalError || internalError);
  const formattedValue = isRange
    ? formatDateRange(currentRange, locale)
    : (currentSelectedDate ? formatDate(currentSelectedDate, locale) : '');
  const displayValue = isEditing ? tempInputValue : formattedValue;

  const datePlaceholder = locale === 'en-us' ? 'MM/DD/YYYY' : 'DD/MM/YYYY';
  const placeholder = isRange ? `${datePlaceholder} - ${datePlaceholder}` : datePlaceholder;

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
  const combinedHelperText = internalErrorText
    ? internalErrorText
    : externalError && helperText
      ? `${helperText} • ${externalError}`
      : externalError || helperText || '';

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
    const monthDate = next instanceof Date ? next : next?.from;
    if (monthDate) {
      setCurrentDate(monthDate);
    }
  }, [commitValue]);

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

    if (key === 'Enter' && isRange) {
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

    const controlKeys = [
      'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight',
    ];

    if (controlKeys.includes(key)) {
      return;
    }

    if (!/^\d$/.test(key)) {
      event.preventDefault();
    }
  };

  const handleDaySelect = (newSelectedDate: Date) => {
    setIsCalendarOpen(false);
    handleDateChange(newSelectedDate);
  };

  const handleRangeSelect = (range: DateRange | undefined) => {
    if (!range?.from) {
      commitValue(null);
      return;
    }
    const isSameDay = !!range.to && range.to.getTime() === range.from.getTime();
    const next: DateRange = { from: range.from, to: isSameDay ? undefined : range.to };
    commitValue(next);
    if (next.to) setIsCalendarOpen(false);
  };

  const handleFocus = () => {
    if (!disabled && showCalendar) {
      setIsCalendarOpen(true);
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
      id={id}
      className={clsx(styles.datePicker, className)}
      style={{ ...containerStyle, ...style }}
      {...rest}
    >
        <Popover
          open={showCalendar && isCalendarOpen}
          onOpenChange={(open) => {
            if (showCalendar) setIsCalendarOpen(open);
          }}
          asAnchor={true}
          trigger={
            <TextField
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
              autoComplete="off"
              value={displayValue}
              helperText={!hasValidationError ? (helperText || undefined) : undefined}
              errorMessage={hasValidationError ? combinedHelperText : undefined}
              error={hasValidationError ? true : undefined}
              maxLength={isRange ? DATE_RANGE_LENGTH : DATE_LENGTH}
              required={required}
              label={label}
              disabled={disabled}
              scale={scale}
              id={fieldId}
              data-testid={testId}
              placeholder={placeholder}
              aria-label="Open calendar"
              aria-expanded={showCalendar && isCalendarOpen}
              aria-controls={calendarId}
              aria-invalid={hasValidationError}
              aria-describedby={hasValidationError ? undefined : (helperText ? `${fieldId}-help` : undefined)}
            />       
          }
          content={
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
          }
          side={calendarSide}
          align={calendarAlign}
          sideOffset={8}
        />         
    </div>
  );
};

export default React.memo(DatePicker);
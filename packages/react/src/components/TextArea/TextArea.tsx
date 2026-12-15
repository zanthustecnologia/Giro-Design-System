import clsx from 'clsx';
import React, { useState, useCallback, useId, useEffect } from 'react';

import { forwardRef } from '../../utils/forwardRef';

import styles from './TextArea.module.scss';
import useInputKeyboardValue from '../../hooks/useInputKeyboardValue';
import LabelComponent from '../../shared/Label';
import VirtualKeyboard from '../VirtualKeyboard';

import type { TextAreaProps } from './TextArea.types';

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>((
  {
    className,
    value,
    label,
    placeholder,
    onChange,
    disabled = false,
    maxLength,
    required = false,
    helperText,
    tooltipText,
    tooltipSide = 'bottom',
    tooltipAlign = 'start',
    errorMessage,
    error,
    id,
    onBlur,
    onFocus,
    name,
    resize = 'vertical',
    charCount = false,
    height,
    virtualKeyboard,
    ...rest
  },
  ref
) => {
    const normalizeValue = (val: string | undefined): string => {
      return val === undefined || val === null ? '' : String(val);
    };

    const [textareaValue, setTextareaValue] = useState(normalizeValue(value));
    const [textareaError, setTextareaError] = useState('');
    const { internalRef: textareaRef, setRefs: setTextareaRefs } = useInputKeyboardValue(ref);
    const generatedId = useId();
    const componentId = id || generatedId;

    useEffect(() => {
      setTextareaValue(normalizeValue(value));
    }, [value]);

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newValue = e.target.value;

        if (!disabled && (!maxLength || newValue.length <= maxLength)) {
          setTextareaValue(newValue);
          onChange?.(newValue);
        }
      },
      [disabled, maxLength, onChange]
    );

    const handleBlur = useCallback(
      (e: React.FocusEvent<HTMLTextAreaElement>) => {
        if (required && textareaValue.trim() === '') {
          setTextareaError(errorMessage || 'Campo obrigatório.');
        } else {
          setTextareaError('');
        }
        onBlur?.(e);
      },
      [textareaValue, required, errorMessage, onBlur]
    );

    const handleFocus = useCallback(
      (e: React.FocusEvent<HTMLTextAreaElement>) => {
        onFocus?.(e);
      },
      [onFocus]
    );

    const hasError = Boolean(textareaError) || Boolean(error);
    // Prioridade: erro externo (error + errorMessage) > validação interna > helperText
    const errorText = (error ? errorMessage : undefined) || textareaError;
    const helperContent = errorText || helperText;
    const helperId = helperContent
      ? `${componentId}-${hasError ? 'error' : 'helper'}`
      : undefined;

    const containerClass = clsx(
      styles.container,
      disabled && styles.disabled,
      hasError && !disabled && styles.error,
      className
    );

    return (
      <div className={containerClass}>
        {label && (
          <LabelComponent
            htmlFor={componentId}
            required={required}
            tooltip={!!tooltipText}
            tooltipText={tooltipText}
            side={tooltipSide}
            align={tooltipAlign}
            error={hasError}
            disabled={disabled}
          >
            {label}
          </LabelComponent>
        )}

        <div className={styles.inputWrapper}>
          <div className={styles.inputContainer}>
            <textarea
              {...rest}
              ref={setTextareaRefs}
              id={componentId}
              name={name}
              value={textareaValue}
              placeholder={placeholder}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              maxLength={maxLength}
              disabled={disabled}
              aria-invalid={hasError}
              aria-required={required}
              aria-describedby={helperId}
              style={{ resize, height }}
              inputMode={(virtualKeyboard === 'default' || virtualKeyboard === 'numeric') ? 'none' : rest.inputMode}
            />
          </div>

          {/*
            Região viva sempre montada: o leitor de tela só anuncia mudanças numa região
            que já existia antes do conteúdo chegar. Vazia, ela reserva a altura de uma linha (:empty no SCSS),
            e o aria-describedby só aponta para ela quando há texto.
          */}
          <div className={clsx(styles.footer, { [styles.footerWithoutHelper]: !helperContent })}>
            <span
              id={helperId}
              className={styles.helperText}
              aria-live="polite"
            >
              {helperContent}
            </span>

            {charCount && maxLength && (
              <span className={styles.charCount}>
                {textareaValue.length}/{maxLength}
              </span>
            )}
          </div>
        </div>

        {(virtualKeyboard === 'default' || virtualKeyboard === 'numeric') && (
          <div className="virtualKeyboardWrapper">
            <VirtualKeyboard
              variant="native"
              type={virtualKeyboard}
              maxLength={maxLength}
              value={textareaValue}
              targetRef={textareaRef}
              onChange={(val: string) => {
                if (!disabled && (!maxLength || val.length <= maxLength)) {
                  setTextareaValue(val);
                  onChange?.(val);
                }
              }}
            />
          </div>
        )}
      </div>
    );
});

TextArea.displayName = 'TextArea';

export default React.memo(TextArea);

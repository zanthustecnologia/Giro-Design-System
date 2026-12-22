import clsx from 'clsx';
import React, { KeyboardEvent } from 'react';

import styles from './TimeColumn.module.scss';
import { trackTransform, useColumnGesture } from '../../hooks/useColumnGesture';

export interface TimeColumnOption {
  value: number;
  label: string;
  disabled?: boolean;
}

interface ITimeColumnProps {
  options: TimeColumnOption[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  /** Sem faixa, a coluna dá a volta (23 → 00); com faixa, para nas pontas */
  wrap: boolean;
  /** Nome para o leitor de tela: "Horas", "Minutos" ou "Período" */
  ariaLabel: string;
  /** Enter na coluna salva a caixa */
  onEnter: () => void;
}

/** Linhas desenhadas: uma a mais em cada ponta, para não abrir buraco enquanto a coluna se move */
const RENDERED_OFFSETS = [-3, -2, -1, 0, 1, 2, 3];

const TimeColumn: React.FC<ITimeColumnProps> = ({ options, selectedIndex, onSelect, wrap, ariaLabel, onEnter }) => {
  const {
    columnRef,
    trackRef,
    offset,
    effectiveWrap,
    step,
    consumeClick,
    pointerHandlers,
  } = useColumnGesture({ options, selectedIndex, onSelect, wrap });

  // ─── Teclado ──────────────────────────────────────────────────────────────

  // Teclas no padrão ARIA de spinbutton: ↑ aumenta e ↓ diminui o valor
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        step(1);
        break;
      case 'ArrowDown':
        event.preventDefault();
        step(-1);
        break;
      case 'PageUp':
        event.preventDefault();
        step(5);
        break;
      case 'PageDown':
        event.preventDefault();
        step(-5);
        break;
      case 'Home': {
        event.preventDefault();
        const first = options.findIndex((option) => !option.disabled);
        if (first >= 0 && first !== selectedIndex) onSelect(first);
        break;
      }
      case 'End': {
        event.preventDefault();
        let last = -1;
        options.forEach((option, index) => { if (!option.disabled) last = index; });
        if (last >= 0 && last !== selectedIndex) onSelect(last);
        break;
      }
      case 'Enter':
        event.preventDefault();
        onEnter();
        break;
      default:
        break;
    }
  };

  const selected = options[selectedIndex];
  // Limites numéricos, independentes da ordem de exibição: em 12 h a coluna é 12, 1, …, 11
  const enabledValues = options.filter((option) => !option.disabled).map((option) => option.value);
  const valueMin = enabledValues.length > 0 ? Math.min(...enabledValues) : undefined;
  const valueMax = enabledValues.length > 0 ? Math.max(...enabledValues) : undefined;

  return (
    <div
      ref={columnRef}
      className={styles.timeColumn}
      role="spinbutton"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuenow={selected?.value}
      aria-valuetext={selected?.label}
      aria-valuemin={valueMin}
      aria-valuemax={valueMax}
      onKeyDown={handleKeyDown}
      {...pointerHandlers}
    >
      <div ref={trackRef} className={styles['timeColumn__track']} style={{ transform: trackTransform(offset) }}>
        {RENDERED_OFFSETS.map((rowOffset) => {
          let index = selectedIndex + rowOffset;
          if (effectiveWrap) index = (index + options.length) % options.length;
          const option = index >= 0 && index < options.length ? options[index] : undefined;
          const distance = Math.abs(rowOffset);

          if (!option) {
            return <div key={rowOffset} className={clsx(styles['timeColumn__option'], styles['timeColumn__option--blank'])} aria-hidden="true" />;
          }

          return (
            <div
              key={rowOffset}
              aria-hidden="true"
              data-value={option.value}
              data-selected={rowOffset === 0 || undefined}
              className={clsx(
                styles['timeColumn__option'],
                distance === 0 && styles['timeColumn__option--selected'],
                distance === 1 && styles['timeColumn__option--near'],
                distance >= 2 && styles['timeColumn__option--far'],
                option.disabled && styles['timeColumn__option--disabled'],
              )}
              onClick={() => {
                if (consumeClick()) return;
                if (!option.disabled && index !== selectedIndex) onSelect(index);
              }}
            >
              {option.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimeColumn;

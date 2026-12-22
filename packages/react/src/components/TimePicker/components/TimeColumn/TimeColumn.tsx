import clsx from 'clsx';
import React, { useEffect, useLayoutEffect, useRef, useState, KeyboardEvent, PointerEvent } from 'react';

import styles from './TimeColumn.module.scss';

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

/** Linhas visíveis na coluna: duas acima do selecionado, o selecionado e duas abaixo */
const VISIBLE_ROWS = 5;
/** Linhas desenhadas: uma a mais em cada ponta, para não abrir buraco enquanto a coluna se move */
const RENDERED_OFFSETS = [-3, -2, -1, 0, 1, 2, 3];
/** Distância, em px, que o dedo ou o mouse precisam andar antes de virar arraste */
const DRAG_THRESHOLD = 4;
/** Delta de roda a partir do qual o evento é de mouse com "dente" (um passo por evento) */
const WHEEL_NOTCH = 48;
/** Atrito da inércia: a velocidade é multiplicada por isto a cada ms */
const FRICTION = 0.995;
/** Abaixo desta velocidade (px/ms) a inércia para e a coluna se encaixa */
const MIN_VELOCITY = 0.05;
/** Nas pontas de uma faixa, quanto a coluna estica antes de voltar (fração de uma linha) */
const EDGE_STRETCH = 0.35;
const SETTLE_ANIMATION: KeyframeAnimationOptions = { duration: 180, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' };

/** Posição da trilha: a linha -3 fica escondida acima, então a base é uma linha para cima. */
const trackTransform = (offsetPx: number) => `translateY(calc(-1 * var(--time-picker-row-height) - ${offsetPx}px))`;
const trackTransformRows = (rows: number) => `translateY(calc(${rows - 1} * var(--time-picker-row-height)))`;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Próximo índice habilitado na direção pedida, ou null se a coluna parar antes. */
const findEnabled = (options: TimeColumnOption[], from: number, direction: 1 | -1, wrap: boolean): number | null => {
  const count = options.length;
  let index = from;
  for (let attempt = 0; attempt < count; attempt += 1) {
    index += direction;
    if (wrap) index = (index + count) % count;
    else if (index < 0 || index >= count) return null;
    if (!options[index].disabled) return index;
  }
  return null;
};

const moveBy = (options: TimeColumnOption[], from: number, steps: number, wrap: boolean): number => {
  const direction = steps > 0 ? 1 : -1;
  let index = from;
  for (let i = 0; i < Math.abs(steps); i += 1) {
    const next = findEnabled(options, index, direction, wrap);
    if (next === null) break;
    index = next;
  }
  return index;
};

type Motion = 'idle' | 'drag' | 'glide' | 'wheel';

const TimeColumn: React.FC<ITimeColumnProps> = ({ options, selectedIndex, onSelect, wrap, ariaLabel, onEnter }) => {
  const columnRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // Com menos de 5 opções, dar a volta repetiria valores na tela
  const effectiveWrap = wrap && options.length >= VISIBLE_ROWS;

  // Os handlers de gesto leem sempre o estado mais recente por aqui
  const latest = useRef({ options, selectedIndex, onSelect, wrap: effectiveWrap });
  latest.current = { options, selectedIndex, onSelect, wrap: effectiveWrap };

  // Deslocamento da trilha em px enquanto a coluna se move; positivo = números subindo (rumo aos próximos)
  const [offset, setOffset] = useState(0);
  const offsetRef = useRef(0);
  const motion = useRef<Motion>('idle');
  const glideFrame = useRef(0);
  const wheelTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const setTrackOffset = (value: number) => {
    offsetRef.current = value;
    setOffset(value);
  };

  const rowHeight = () => (columnRef.current?.offsetHeight || 48 * VISIBLE_ROWS) / VISIBLE_ROWS;

  /**
   * Move a trilha `delta` px. Cada vez que passa de meia linha, a opção selecionada anda um passo e o
   * deslocamento volta uma linha, então o número segue o dedo sem salto. Retorna true se bateu na ponta.
   */
  const advance = (delta: number): boolean => {
    const row = rowHeight();
    const { options: opts, wrap: canWrap, onSelect: select } = latest.current;
    let current = latest.current.selectedIndex;
    let next = offsetRef.current + delta;
    let hitEdge = false;

    while (Math.abs(next) > row / 2) {
      const direction = next > 0 ? 1 : -1;
      const target = findEnabled(opts, current, direction, canWrap);
      if (target === null) {
        hitEdge = true;
        next = direction * Math.min(Math.abs(next), row * EDGE_STRETCH);
        break;
      }
      current = target;
      next -= direction * row;
    }

    if (current !== latest.current.selectedIndex) {
      latest.current.selectedIndex = current;
      select(current);
    }
    setTrackOffset(next);
    return hitEdge;
  };

  /** Encaixa na linha mais perto, com uma animação curta. */
  const settle = () => {
    motion.current = 'idle';
    const from = offsetRef.current;
    setTrackOffset(0);
    if (from !== 0 && !prefersReducedMotion()) {
      trackRef.current?.animate?.([{ transform: trackTransform(from) }, { transform: trackTransform(0) }], SETTLE_ANIMATION);
    }
  };

  const stopGlide = () => {
    cancelAnimationFrame(glideFrame.current);
    clearTimeout(wheelTimer.current);
  };

  /** Inércia: depois de soltar, a coluna continua na velocidade do gesto e vai freando. */
  const glide = (velocity: number) => {
    if (prefersReducedMotion() || Math.abs(velocity) < MIN_VELOCITY * 2) {
      settle();
      return;
    }
    motion.current = 'glide';
    let speed = velocity;
    let last = performance.now();
    const frame = (now: number) => {
      const elapsed = Math.min(32, now - last);
      last = now;
      const hitEdge = advance(speed * elapsed);
      speed *= FRICTION ** elapsed;
      if (hitEdge || Math.abs(speed) < MIN_VELOCITY) {
        settle();
        return;
      }
      glideFrame.current = requestAnimationFrame(frame);
    };
    glideFrame.current = requestAnimationFrame(frame);
  };

  // Passo único (teclado, clique, roda com "dente"): a troca desliza em vez de saltar.
  // Durante arraste e inércia, quem desenha o movimento é o deslocamento da trilha.
  const previousIndex = useRef(selectedIndex);
  useLayoutEffect(() => {
    const previous = previousIndex.current;
    previousIndex.current = selectedIndex;
    if (previous === selectedIndex || motion.current !== 'idle' || prefersReducedMotion()) return;
    let rows = selectedIndex - previous;
    if (effectiveWrap) {
      const count = options.length;
      if (rows > count / 2) rows -= count;
      if (rows < -count / 2) rows += count;
    }
    if (Math.abs(rows) > 3) return;
    trackRef.current?.animate?.([{ transform: trackTransformRows(rows) }, { transform: trackTransformRows(0) }], SETTLE_ANIMATION);
  }, [selectedIndex, effectiveWrap, options.length]);

  const step = (steps: number) => {
    const { options: opts, selectedIndex: current, onSelect: select, wrap: canWrap } = latest.current;
    const next = moveBy(opts, current, steps, canWrap);
    if (next !== current) select(next);
  };

  // A roda precisa de listener não passivo para impedir que a página role junto.
  // Mouse com "dente" anda um passo por evento; trackpad move a coluna de forma contínua.
  useEffect(() => {
    const column = columnRef.current;
    if (!column) return undefined;
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      if (Math.abs(delta) >= WHEEL_NOTCH || prefersReducedMotion()) {
        if (motion.current === 'wheel') settle();
        step(delta > 0 ? 1 : -1);
        return;
      }
      stopGlide();
      motion.current = 'wheel';
      advance(delta);
      wheelTimer.current = setTimeout(settle, 120);
    };
    column.addEventListener('wheel', handleWheel, { passive: false });
    return () => column.removeEventListener('wheel', handleWheel);
    // advance, settle e step só leem refs (latest, offsetRef, motion), então o listener pode ficar fixo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => stopGlide, []);

  // ─── Arraste ──────────────────────────────────────────────────────────────

  const drag = useRef<{
    startY: number;
    lastY: number;
    dragging: boolean;
    pointerId: number;
    samples: { time: number; y: number }[];
  } | null>(null);
  const suppressClick = useRef(false);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    // Tocar durante a inércia segura a coluna onde ela está
    if (motion.current === 'glide' || motion.current === 'wheel') {
      stopGlide();
      motion.current = 'idle';
    }
    suppressClick.current = false;
    drag.current = {
      startY: event.clientY,
      lastY: event.clientY,
      dragging: false,
      pointerId: event.pointerId,
      samples: [{ time: event.timeStamp, y: event.clientY }],
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    if (!state.dragging) {
      if (Math.abs(state.startY - event.clientY) < DRAG_THRESHOLD) return;
      state.dragging = true;
      suppressClick.current = true;
      motion.current = 'drag';
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    // Dedo para cima → números sobem → próximos valores
    advance(state.lastY - event.clientY);
    state.lastY = event.clientY;
    state.samples.push({ time: event.timeStamp, y: event.clientY });
    while (state.samples.length > 2 && event.timeStamp - state.samples[0].time > 100) state.samples.shift();
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    drag.current = null;
    if (!state?.dragging) {
      // Um toque que segurou a coluna no meio do movimento (inércia ou roda) cancelou o encaixe: encaixa aqui
      if (offsetRef.current !== 0) settle();
      return;
    }
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    // Velocidade dos últimos ~100 ms do gesto, em px/ms
    const first = state.samples[0];
    const elapsed = event.timeStamp - first.time;
    const velocity = elapsed > 0 ? (first.y - event.clientY) / elapsed : 0;
    glide(velocity);
  };

  const handlePointerCancel = () => {
    // Com ou sem arraste, a coluna não pode ficar entre duas linhas
    if (drag.current?.dragging || offsetRef.current !== 0) settle();
    drag.current = null;
  };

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
      className={styles.column}
      role="spinbutton"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuenow={selected?.value}
      aria-valuetext={selected?.label}
      aria-valuemin={valueMin}
      aria-valuemax={valueMax}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      <div ref={trackRef} className={styles.track} style={{ transform: trackTransform(offset) }}>
        {RENDERED_OFFSETS.map((rowOffset) => {
          let index = selectedIndex + rowOffset;
          if (effectiveWrap) index = (index + options.length) % options.length;
          const option = index >= 0 && index < options.length ? options[index] : undefined;
          const distance = Math.abs(rowOffset);

          if (!option) {
            return <div key={rowOffset} className={clsx(styles.option, styles.optionBlank)} aria-hidden="true" />;
          }

          return (
            <div
              key={rowOffset}
              aria-hidden="true"
              data-value={option.value}
              data-selected={rowOffset === 0 || undefined}
              className={clsx(
                styles.option,
                distance === 0 && styles.optionSelected,
                distance === 1 && styles.optionNear,
                distance >= 2 && styles.optionFar,
                option.disabled && styles.optionDisabled,
              )}
              onClick={() => {
                if (suppressClick.current) {
                  suppressClick.current = false;
                  return;
                }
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

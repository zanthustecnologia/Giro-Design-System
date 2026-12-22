import { act, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import TimeColumn from '../../components/TimeColumn/TimeColumn';

import type { TimeColumnOption } from '../../components/TimeColumn/TimeColumn';

// O jsdom não tem PointerEvent: sem ele, os eventos de arraste chegam sem clientY/button/pointerId
if (typeof window.PointerEvent === 'undefined') {
  class PointerEventPolyfill extends MouseEvent {
    pointerId: number;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 0;
    }
  }
  window.PointerEvent = PointerEventPolyfill as unknown as typeof PointerEvent;
}

const minutes: TimeColumnOption[] = Array.from({ length: 60 }, (_, m) => ({ value: m, label: String(m).padStart(2, '0') }));

/** Coluna controlada, como o TimePicker usa: onSelect muda o índice selecionado */
const Column = ({ options = minutes, initial = 0, wrap = true }: { options?: TimeColumnOption[]; initial?: number; wrap?: boolean }) => {
  const [index, setIndex] = React.useState(initial);
  return <TimeColumn options={options} selectedIndex={index} onSelect={setIndex} wrap={wrap} ariaLabel="Minutos" onEnter={() => {}} />;
};

const getColumn = () => screen.getByRole('spinbutton');
const valueNow = () => Number(getColumn().getAttribute('aria-valuenow'));
const trackTransform = () => (getColumn().firstElementChild as HTMLElement).style.transform;

/** Arrasta para cima de 300 para 200 px em 20 ms (5 px/ms) e solta. O jsdom não mede, então a linha tem 48 px. */
const flickUp = (column: HTMLElement) => {
  fireEvent.pointerDown(column, { button: 0, pointerId: 1, clientY: 300 });
  act(() => { vi.advanceTimersByTime(10); });
  fireEvent.pointerMove(column, { pointerId: 1, clientY: 250 });
  act(() => { vi.advanceTimersByTime(10); });
  fireEvent.pointerMove(column, { pointerId: 1, clientY: 200 });
  fireEvent.pointerUp(column, { pointerId: 1, clientY: 200 });
};

const runGlide = () => act(() => { vi.advanceTimersByTime(3000); });

describe('useColumnGesture', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance', 'Date', 'setTimeout', 'clearTimeout'] });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('o arraste anda uma opção a cada linha percorrida', () => {
    render(<Column />);
    const column = getColumn();
    fireEvent.pointerDown(column, { button: 0, pointerId: 1, clientY: 300 });
    fireEvent.pointerMove(column, { pointerId: 1, clientY: 250 });
    fireEvent.pointerMove(column, { pointerId: 1, clientY: 200 });
    // 100 px = 2 linhas de 48 px, sobrando 4 px de deslocamento
    expect(valueNow()).toBe(2);
    expect(trackTransform()).toContain('- 4px');
  });

  it('inércia: depois de soltar um gesto rápido, a coluna continua andando, freia e se encaixa', () => {
    render(<Column />);
    flickUp(getColumn());
    expect(valueNow()).toBe(2);

    act(() => { vi.advanceTimersByTime(100); });
    const midGlide = valueNow();
    expect(midGlide).toBeGreaterThan(2);

    runGlide();
    expect(valueNow()).toBeGreaterThan(midGlide);
    expect(trackTransform()).toContain('- 0px');

    // Parou de vez: mais tempo não muda nada
    const settled = valueNow();
    runGlide();
    expect(valueNow()).toBe(settled);
  });

  it('com movimento reduzido, soltar não continua a coluna', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce'), media: query }));
    render(<Column />);
    flickUp(getColumn());
    runGlide();
    expect(valueNow()).toBe(2);
    expect(trackTransform()).toContain('- 0px');
  });

  it('sem dar a volta, a inércia para na última opção habilitada', () => {
    const options = minutes.slice(0, 8).map((option) => ({ ...option, disabled: option.value === 7 }));
    render(<Column options={options} initial={2} wrap={false} />);
    flickUp(getColumn());
    runGlide();
    expect(valueNow()).toBe(6);
    expect(trackTransform()).toContain('- 0px');
  });

  it('tocar durante a inércia segura a coluna onde ela está', () => {
    render(<Column />);
    const column = getColumn();
    flickUp(column);
    act(() => { vi.advanceTimersByTime(100); });

    fireEvent.pointerDown(column, { button: 0, pointerId: 2, clientY: 200 });
    const held = valueNow();
    runGlide();
    expect(valueNow()).toBe(held);

    fireEvent.pointerUp(column, { pointerId: 2, clientY: 200 });
    expect(trackTransform()).toContain('- 0px');
  });

  it('o clique no fim de um arraste não seleciona a linha clicada', () => {
    render(<Column />);
    const column = getColumn();
    fireEvent.pointerDown(column, { button: 0, pointerId: 1, clientY: 300 });
    fireEvent.pointerMove(column, { pointerId: 1, clientY: 252 });
    fireEvent.pointerCancel(column);
    const afterDrag = valueNow();
    fireEvent.click(column.querySelector(`[data-value="${afterDrag + 2}"]`) as Element);
    expect(valueNow()).toBe(afterDrag);
  });
});

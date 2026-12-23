import { useEffect, useRef } from 'react';

import { getNextTabbableAfter, getTabbablesIn } from '../../../utils/tabbable';
import { getCalendarFocusTarget } from '../../Calendar/calendarFocus';

import type { KeyboardEvent, RefObject } from 'react';

interface UseCalendarFocusParams {
  /** `<input>` do campo de data, para onde o foco volta ao sair do calendário. */
  inputRef: RefObject<HTMLInputElement | null>;
  /** Abre ou fecha o calendário. */
  setIsCalendarOpen: (open: boolean) => void;
}

/**
 * Controle de foco entre o campo do `DatePicker` e o calendário, que fica num Portal no fim do
 * `<body>`: levar o foco ao calendário, devolvê-lo ao campo e tratar `Tab`/`Esc` dentro dele.
 *
 * @returns
 * - `calendarContainerRef`: ref do contêiner do calendário.
 * - `focusCalendar`: leva o foco ao dia (ou, sem dia habilitado, a um controle) do calendário.
 * - `focusInput`: devolve o foco ao campo sem reabrir o calendário.
 * - `isFocusInsideCalendar`: se o foco está dentro do calendário.
 * - `consumeSkipOpenOnFocus`: no `onFocus` do campo, indica se o foco veio de `focusInput` (e
 *   portanto não deve reabrir o calendário).
 * - `handleCalendarKeyDown`: `onKeyDown` do contêiner do calendário (`Tab` nas bordas).
 * - `handleEscapeKeyDown`: `onEscapeKeyDown` do Popover (`Esc` na grade de mês/ano).
 */
export const useCalendarFocus = ({ inputRef, setIsCalendarOpen }: UseCalendarFocusParams) => {
  const calendarContainerRef = useRef<HTMLDivElement>(null);
  // Evita que devolver o foco ao input (após fechar o calendário) o reabra pelo onFocus
  const skipOpenOnFocusRef = useRef(false);
  const focusFrameRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (focusFrameRef.current !== null) cancelAnimationFrame(focusFrameRef.current);
  }, []);

  const isFocusInsideCalendar = () =>
    !!calendarContainerRef.current?.contains(document.activeElement);

  const consumeSkipOpenOnFocus = () => {
    const skip = skipOpenOnFocusRef.current;
    skipOpenOnFocusRef.current = false;
    return skip;
  };

  const focusInput = () => {
    const input = inputRef.current;
    if (!input || document.activeElement === input) return;
    skipOpenOnFocusRef.current = true;
    input.focus();
    // Se o foco não chegou (ex.: input desabilitado), não deixa a flag presa
    skipOpenOnFocusRef.current = false;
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

  // O calendário é renderizado num Portal e pode ainda não existir no DOM quando acabou de abrir;
  // tenta por alguns frames até encontrar o dia (ou, sem dia habilitado, o controle) que deve
  // receber o foco. Com `onlyIfSide`, só foca se o calendário tiver sido desenhado daquele lado.
  const focusCalendar = (attempt = 0, onlyIfSide?: string) => {
    const target = getCalendarFocusTarget(calendarContainerRef.current);
    const side = onlyIfSide ? getRenderedCalendarSide() : undefined;
    if (target && side !== null) {
      if (!onlyIfSide || side === onlyIfSide) target.focus();
      focusFrameRef.current = null;
      return;
    }
    if (attempt < 10) {
      focusFrameRef.current = requestAnimationFrame(() => focusCalendar(attempt + 1, onlyIfSide));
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

  return {
    calendarContainerRef,
    focusCalendar,
    focusInput,
    isFocusInsideCalendar,
    consumeSkipOpenOnFocus,
    handleCalendarKeyDown,
    handleEscapeKeyDown,
  };
};

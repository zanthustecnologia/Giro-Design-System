import { useEffect, useRef } from 'react';

import type { UseSelectKeyboardProps, UseSelectKeyboardReturn } from '../Select.types';
import type React from 'react';

/** Linhas da lista: opções (do Radix ou próprias) e itens-pai (`data-select-row`). */
const ROW_SELECTOR = '[role="option"], [data-select-row]';

const getNavigableRows = (content: HTMLElement): HTMLElement[] =>
  Array.from(content.querySelectorAll<HTMLElement>(ROW_SELECTOR)).filter(
    (row) => !row.hasAttribute('data-disabled') && row.getAttribute('aria-disabled') !== 'true'
  );

const isSelectedRow = (row: HTMLElement): boolean =>
  row.getAttribute('aria-selected') === 'true' ||
  row.getAttribute('data-selected') === 'true' ||
  row.getAttribute('data-state') === 'checked';

/**
 * Navegação por teclado e foco inicial da lista do `Select`.
 *
 * O Radix só navega pelos próprios `Select.Item`. Na variante `checkbox` e em listas
 * com itens-pai (`children`), as linhas próprias ficam fora dessa navegação; este hook
 * cuida delas:
 *
 * - `ArrowUp`, `ArrowDown`, `Home` e `End` percorrem todas as linhas habilitadas;
 * - com `search`, `ArrowUp` na primeira linha devolve o foco ao campo de busca;
 * - o primeiro foco de cada abertura vai para a linha selecionada, depois para o
 *   item-pai recolhido que contém o selecionado (`data-contains-selected`) e, por
 *   último, para a primeira linha. O Radix foca o primeiro `Select.Item` quando não há
 *   seleção, o que pularia os itens-pai. Só o primeiro foco é corrigido, para não
 *   atrapalhar as setas e o mouse.
 *
 * @returns Handlers para o `onKeyDown` e o `onFocus` do `Select.Content`.
 */
export function useSelectKeyboard({
  items,
  variant,
  search,
  isOpen,
  searchInputRef,
}: UseSelectKeyboardProps): UseSelectKeyboardReturn {
  const initialFocusPendingRef = useRef(false);

  // Itens fora do Select.Item do Radix não entram na navegação por setas dele.
  const hasCustomRows =
    variant === 'checkbox' || items.some((item) => item.children && item.children.length > 0);

  // Arma a correção do foco inicial a cada abertura.
  useEffect(() => {
    initialFocusPendingRef.current = isOpen;
  }, [isOpen]);

  const handleContentKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;

    const rows = getNavigableRows(e.currentTarget);
    if (rows.length === 0) return;

    const currentRow = (e.target as HTMLElement).closest<HTMLElement>(ROW_SELECTOR);
    const currentIndex = currentRow ? rows.indexOf(currentRow) : -1;

    const searchInput = searchInputRef.current;
    if (search && searchInput && e.key === 'ArrowUp' && currentIndex === 0) {
      e.preventDefault();
      searchInput.focus();
      return;
    }

    if (!hasCustomRows) return;
    const lastIndex = rows.length - 1;

    let nextIndex: number;
    if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = lastIndex;
    else if (e.key === 'ArrowDown') nextIndex = Math.min(currentIndex + 1, lastIndex);
    else nextIndex = currentIndex === -1 ? lastIndex : Math.max(currentIndex - 1, 0);

    e.preventDefault();
    rows[nextIndex].focus();
  };

  const handleContentFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!initialFocusPendingRef.current) return;
    initialFocusPendingRef.current = false;
    if (!hasCustomRows || search) return;

    const rows = getNavigableRows(e.currentTarget);
    const initialRow =
      rows.find(isSelectedRow) ??
      rows.find((row) => row.hasAttribute('data-contains-selected')) ??
      rows[0];
    if (initialRow && initialRow !== e.target) initialRow.focus();
  };

  return { handleContentKeyDown, handleContentFocus };
}

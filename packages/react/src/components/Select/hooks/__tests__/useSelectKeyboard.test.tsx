/**
 * O hook age sobre o DOM do Radix Select (linhas, foco inicial), então é testado
 * pelo `Select` com o Radix real (sem mock), dirigido por userEvent. O
 * `Select.test.tsx` mocka o `radix-ui` inteiro e não cobre o foco de verdade.
 */
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import Select from '../../Select';

import type { SelectItemProps } from '../../Select.types';

// APIs que o Radix Select usa e o jsdom não implementa.
beforeAll(() => {
  Element.prototype.scrollIntoView ??= vi.fn();
  Element.prototype.hasPointerCapture ??= vi.fn(() => false);
  Element.prototype.releasePointerCapture ??= vi.fn();
  Element.prototype.setPointerCapture ??= vi.fn();
});

const items: SelectItemProps[] = [
  { value: 'a', text: 'Alfa' },
  { value: 'b', text: 'Bravo' },
  { value: 'c', text: 'Charlie' },
];

const nested: SelectItemProps[] = [
  { value: 'p1', text: 'Pai 1', children: [{ value: 'c1', text: 'Filho 1' }, { value: 'c2', text: 'Filho 2' }] },
  { value: 'p2', text: 'Pai 2', children: [{ value: 'c3', text: 'Filho 3' }] },
];

const openWithKeyboard = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.tab();
  expect(screen.getByRole('combobox')).toHaveFocus();
  await user.keyboard('{Enter}');
  await screen.findByRole('listbox');
};

describe('useSelectKeyboard', () => {
  it('abre com Enter, navega com setas, seleciona com Enter e devolve o foco ao trigger', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Select items={items} variant="text" label="Campo" onValueChange={onValueChange} />);

    await openWithKeyboard(user);
    await waitFor(() => expect(screen.getByRole('option', { name: 'Alfa' })).toHaveFocus());

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('option', { name: 'Bravo' })).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('b');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(screen.getByRole('combobox')).toHaveFocus();
    expect(screen.getByRole('combobox')).toHaveTextContent('Bravo');
  });

  it('fecha com Escape sem selecionar e devolve o foco ao trigger', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Select items={items} variant="text" label="Campo" onValueChange={onValueChange} />);

    await openWithKeyboard(user);
    await user.keyboard('{Escape}');

    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(screen.getByRole('combobox')).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('com busca: foca o campo ao abrir, desce para as opções e volta à busca com ArrowUp', async () => {
    const user = userEvent.setup();
    render(<Select items={items} variant="text" label="Campo" search />);

    await openWithKeyboard(user);
    const searchInput = await screen.findByPlaceholderText('Buscar');
    await waitFor(() => expect(searchInput).toHaveFocus());

    await user.keyboard('br');
    expect(screen.getAllByRole('option')).toHaveLength(1);

    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(screen.getByRole('option', { name: 'Bravo' })).toHaveFocus());

    await user.keyboard('{ArrowUp}');
    expect(searchInput).toHaveFocus();
  });

  it('itens com filhos: expande com Enter, navega até a folha e a seleciona com Enter', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Select items={nested} variant="text" label="Campo" onValueChange={onValueChange} />);

    await openWithKeyboard(user);
    const parent1 = screen.getByTestId('select-item-p1');
    await waitFor(() => expect(parent1).toHaveFocus());

    await user.keyboard('{Enter}');
    expect(parent1).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{ArrowDown}{ArrowDown}');
    const leaf = screen.getByRole('option', { name: 'Filho 2' });
    expect(leaf).toHaveFocus();
    expect(leaf).toHaveAttribute('aria-selected', 'false');

    await user.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('c2');
  });

  describe('lista mista (itens com filhos e itens simples, sem busca)', () => {
    const mixed: SelectItemProps[] = [
      ...nested,
      { value: 's1', text: 'Simples 1' },
      { value: 's2', text: 'Simples 2' },
    ];

    it('sem seleção, começa no primeiro item-pai e as setas seguem a ordem da lista', async () => {
      const user = userEvent.setup();
      render(<Select items={mixed} variant="text" label="Campo" />);

      await openWithKeyboard(user);
      await waitFor(() => expect(screen.getByRole('button', { name: 'Pai 1' })).toHaveFocus());

      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('button', { name: 'Pai 2' })).toHaveFocus();

      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('option', { name: 'Simples 1' })).toHaveFocus();
    });

    it('com um item simples selecionado, começa nele', async () => {
      const user = userEvent.setup();
      render(<Select items={mixed} variant="text" label="Campo" value="s2" />);

      await openWithKeyboard(user);
      await waitFor(() => expect(screen.getByRole('option', { name: 'Simples 2' })).toHaveFocus());

      await user.keyboard('{ArrowUp}');
      expect(screen.getByRole('option', { name: 'Simples 1' })).toHaveFocus();
    });

    it('com o selecionado dentro de um pai recolhido, começa nesse pai', async () => {
      const user = userEvent.setup();
      render(<Select items={mixed} variant="text" label="Campo" value="c3" />);

      await openWithKeyboard(user);
      const parent2 = screen.getByRole('button', { name: 'Pai 2' });
      await waitFor(() => expect(parent2).toHaveFocus());
      expect(parent2).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('variante checkbox: Espaço marca a opção focada sem fechar a lista', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Select items={items} variant="checkbox" label="Campo" onValueChange={onValueChange} />);

    await openWithKeyboard(user);
    await waitFor(() => expect(screen.getByRole('option', { name: 'Alfa' })).toHaveFocus());

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('option', { name: 'Bravo' })).toHaveFocus();

    await user.keyboard(' ');
    expect(onValueChange).toHaveBeenLastCalledWith(['b']);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });
});

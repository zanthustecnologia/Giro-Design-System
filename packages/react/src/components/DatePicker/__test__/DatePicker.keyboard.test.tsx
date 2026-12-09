import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, it, expect } from 'vitest';

import DatePicker from '../DatePicker';

// Integração com o Calendar e o react-day-picker reais (sem mocks) para validar o fluxo de foco.

const getCalendarRoot = (input: HTMLElement) =>
  document.getElementById(input.getAttribute('aria-controls') ?? '');

const focusedDay = () =>
  (document.activeElement as HTMLElement | null)?.closest('[data-day]')?.getAttribute('data-day');

const openAndEnterCalendar = async (user: ReturnType<typeof userEvent.setup>, input: HTMLElement) => {
  input.focus();
  await user.keyboard('{ArrowDown}');
  await waitFor(() => expect(focusedDay()).toBeTruthy());
};

describe('DatePicker — navegação por teclado no calendário', () => {
  it('↓ no input abre o calendário e foca o dia selecionado', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);

    expect(focusedDay()).toBe('2024-01-15');
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('Alt+↓ também leva o foco para o calendário', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    input.focus();
    await user.keyboard('{Alt>}{ArrowDown}{/Alt}');

    await waitFor(() => expect(focusedDay()).toBe('2024-01-15'));
  });

  it('setas movem o foco entre os dias', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);

    await openAndEnterCalendar(user, screen.getByRole('textbox'));

    await user.keyboard('{ArrowRight}');
    expect(focusedDay()).toBe('2024-01-16');
    await user.keyboard('{ArrowDown}');
    expect(focusedDay()).toBe('2024-01-23');
  });

  it('Enter seleciona o dia, fecha o calendário e devolve o foco ao input sem reabrir', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);
    await user.keyboard('{ArrowRight}{Enter}');

    await waitFor(() => expect(input).toHaveValue('16/01/2024'));
    expect(document.activeElement).toBe(input);
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('Escape dentro do calendário fecha e devolve o foco ao input', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);
    await user.keyboard('{Escape}');

    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'false'));
    expect(document.activeElement).toBe(input);
    expect(input).toHaveValue('15/01/2024');
  });

  it('Tab dentro do calendário fecha e vai para o próximo componente', async () => {
    const user = userEvent.setup();
    render(
      <>
        <DatePicker label="Início" defaultValue={new Date(2024, 0, 15)} />
        <DatePicker label="Fim" />
      </>
    );
    const [first, second] = screen.getAllByRole('textbox');

    await openAndEnterCalendar(user, first);
    await user.tab();

    expect(document.activeElement).toBe(second);
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });

  it('Tab no último campo da página fecha o calendário e devolve o foco ao input', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);
    await user.tab();

    expect(document.activeElement).toBe(input);
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('Shift+Tab dentro do calendário fecha e volta para o input', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Antes</button>
        <DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />
      </>
    );
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);
    await user.tab({ shift: true });

    expect(document.activeElement).toBe(input);
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('com o foco na grade de anos, Escape fecha só a grade, não o calendário', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);
    screen.getByRole('button', { pressed: false }).focus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('dialog', { name: 'Selecione o ano' })).toBeInTheDocument();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog', { name: 'Selecione o ano' })).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(document.activeElement).toBe(screen.getByRole('button', { pressed: false }));
  });

  it('com vários DatePickers lado a lado, cada um foca o próprio calendário', async () => {
    const user = userEvent.setup();
    render(
      <div style={{ display: 'flex' }}>
        <DatePicker label="Início" defaultValue={new Date(2024, 0, 10)} />
        <DatePicker label="Fim" defaultValue={new Date(2024, 0, 20)} />
      </div>
    );
    const [first, second] = screen.getAllByRole('textbox');

    await openAndEnterCalendar(user, first);
    expect(focusedDay()).toBe('2024-01-10');
    expect(getCalendarRoot(first)?.contains(document.activeElement)).toBe(true);
    await user.keyboard('{Escape}');

    await openAndEnterCalendar(user, second);
    expect(focusedDay()).toBe('2024-01-20');
    expect(getCalendarRoot(second)?.contains(document.activeElement)).toBe(true);
  });

  it('com showCalendar={false}, ↓ não abre nada', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" showCalendar={false} />);
    const input = screen.getByRole('textbox');

    input.focus();
    await user.keyboard('{ArrowDown}');

    expect(document.activeElement).toBe(input);
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
  });

  it('com calendarSide="top", ↑ abre o calendário e foca o dia selecionado', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" calendarSide="top" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    input.focus();
    await user.keyboard('{ArrowUp}');

    await waitFor(() => expect(focusedDay()).toBe('2024-01-15'));
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('com o calendário aberto em cima, ↑ leva o foco para ele', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" calendarSide="top" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    input.focus();
    await waitFor(() => expect(screen.getByRole('grid')).toBeInTheDocument());
    await user.keyboard('{ArrowUp}');

    await waitFor(() => expect(focusedDay()).toBe('2024-01-15'));
  });

  it('com o calendário embaixo, ↑ não faz nada e ↓ continua funcionando', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    input.focus();
    await waitFor(() => expect(screen.getByRole('grid')).toBeInTheDocument());
    await user.keyboard('{ArrowUp}');
    // Espera alguns frames: o foco no dia é aplicado via requestAnimationFrame
    await new Promise((r) => setTimeout(r, 100));
    expect(document.activeElement).toBe(input);

    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(focusedDay()).toBe('2024-01-15'));
  });

  it('com o calendário fechado e calendarSide="bottom", ↑ não abre', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" />);
    const input = screen.getByRole('textbox');

    input.focus();
    await user.keyboard('{Escape}');
    expect(input).toHaveAttribute('aria-expanded', 'false');

    await user.keyboard('{ArrowUp}');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(input);
  });
});

describe('DatePicker — clique no campo', () => {
  it('depois de escolher um dia com o mouse, clicar no campo reabre o calendário', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await user.click(input);
    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'true'));
    await user.click(screen.getByRole('button', { name: /20 de janeiro de 2024/i }));

    await waitFor(() => expect(input).toHaveValue('20/01/2024'));
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(input);

    await user.click(input);
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('clicar no campo desabilitado não abre o calendário', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" disabled />);
    const input = screen.getByRole('textbox');

    await user.click(input);
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });
});

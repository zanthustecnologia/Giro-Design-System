import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, it, expect, vi } from 'vitest';

import DatePicker from '../DatePicker';

// Integração com o Calendar e o react-day-picker reais (sem mocks): teclado, foco, clique e
// colagem. Fica separado do DatePicker.test.tsx porque aquele mocka o Calendar.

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

  it('Enter no dia já selecionado mantém a data, fecha e devolve o foco ao input', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await openAndEnterCalendar(user, input);

    await user.keyboard('{Enter}');

    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'false'));
    expect(input).toHaveValue('15/01/2024');
    expect(onChange).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(input);
  });

  it('clicar no dia já selecionado mantém a data e fecha o calendário', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await openAndEnterCalendar(user, input);

    await user.click(document.activeElement as HTMLElement);

    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'false'));
    expect(input).toHaveValue('15/01/2024');
    expect(onChange).not.toHaveBeenCalled();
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

  it.each([
    ['display: none', <button key="h" style={{ display: 'none' }}>Oculto</button>],
    ['visibility: hidden', <button key="h" style={{ visibility: 'hidden' }}>Oculto</button>],
    [
      'display: none num ancestral',
      <div key="h" style={{ display: 'none' }}>
        <button>Oculto</button>
      </div>,
    ],
  ])('Tab dentro do calendário pula um botão oculto por %s', async (_caso, oculto) => {
    const user = userEvent.setup();
    render(
      <>
        <DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />
        {oculto}
        <button>Visível</button>
      </>
    );
    const input = screen.getByRole('textbox');
    await openAndEnterCalendar(user, input);

    await user.tab();

    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Visível' }));
    expect(input).toHaveAttribute('aria-expanded', 'false');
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

  it('Shift+Tab no dia percorre os controles do calendário sem fechá-lo', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);

    await user.tab({ shift: true });
    expect(document.activeElement).toBe(screen.getByRole('button', { pressed: false }));
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Ir para o próximo mês' }));
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Ir para o mês anterior' }));
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('Tab nos controles do mês segue para o próximo controle sem fechar o calendário', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);
    screen.getByRole('button', { name: 'Ir para o mês anterior' }).focus();

    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Ir para o próximo mês' }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { pressed: false }));
    await user.tab();
    expect(focusedDay()).toBe('2024-01-15');
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('Shift+Tab no primeiro controle do calendário fecha e volta para o input', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Antes</button>
        <DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />
      </>
    );
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);
    screen.getByRole('button', { name: 'Ir para o mês anterior' }).focus();
    await user.tab({ shift: true });

    expect(document.activeElement).toBe(input);
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('com a grade de anos aberta, o Tab circula dentro dela sem fechar o calendário', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" defaultValue={new Date(2024, 0, 15)} />);
    const input = screen.getByRole('textbox');

    await openAndEnterCalendar(user, input);
    screen.getByRole('button', { pressed: false }).focus();
    await user.keyboard('{Enter}');
    const overlay = screen.getByRole('dialog', { name: 'Selecione o ano' });

    // Percorre mais vezes do que há controles na grade: o foco nunca sai dela
    for (let i = 0; i < 8; i++) {
      await user.tab();
      expect(overlay.contains(document.activeElement)).toBe(true);
    }
    for (let i = 0; i < 8; i++) {
      await user.tab({ shift: true });
      expect(overlay.contains(document.activeElement)).toBe(true);
    }
    expect(input).toHaveAttribute('aria-expanded', 'true');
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

describe('DatePicker — mês sem dias habilitados', () => {
  it('↓ leva o foco a um controle do calendário quando nenhum dia do mês está habilitado', async () => {
    const user = userEvent.setup();
    const today = new Date();
    const inTwoMonths = new Date(today.getFullYear(), today.getMonth() + 2, 1);
    render(<DatePicker label="Data" minDate={inTwoMonths} />);
    const input = screen.getByRole('textbox');

    input.focus();
    await user.keyboard('{ArrowDown}');

    await waitFor(() => expect(document.activeElement).not.toBe(input));
    expect(getCalendarRoot(input)).toContainElement(document.activeElement as HTMLElement);
    // Sem dia habilitado, o foco vai para o botão do ano, que leva a qualquer mês
    expect(document.activeElement).toBe(screen.getByRole('button', { pressed: false }));
  });

  it('escolher na grade um mês sem dias habilitados mantém o foco no calendário', async () => {
    const user = userEvent.setup();
    const minDate = new Date(2024, 5, 10);
    render(<DatePicker label="Data" defaultValue={minDate} minDate={minDate} />);
    const input = screen.getByRole('textbox');
    await openAndEnterCalendar(user, input);
    await user.tab({ shift: true }); // dia → botão do ano
    await user.keyboard('{Enter}'); // abre a grade de anos no ano exibido
    await user.keyboard('{Enter}'); // ano → grade de meses

    await user.keyboard('{Home}{Enter}'); // janeiro: todos os dias antes do minDate

    await waitFor(() => expect(document.activeElement).not.toBe(document.body));
    expect(document.activeElement).toBe(screen.getByRole('button', { pressed: false }));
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

describe('DatePicker — colar', () => {
  // No navegador, a colagem padrão insere o texto cru no input e o TextField só sincroniza com o
  // `value` quando ele muda: colar a mesma data de novo deixava o campo sem máscara. O jsdom não
  // reproduz essa inserção padrão, então os testes verificam o contrato: o DatePicker cancela a
  // colagem padrão e aplica a máscara ele mesmo, na posição da seleção.
  const paste = (input: HTMLInputElement, text: string, selection: [number, number] = [0, input.value.length]) => {
    input.setSelectionRange(...selection);
    return fireEvent.paste(input, { clipboardData: { getData: () => text } });
  };

  it('cancela a colagem padrão e aplica a máscara ao colar só dígitos', () => {
    const onChange = vi.fn();
    render(<DatePicker label="Data" showCalendar={false} onChange={onChange} />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    const notPrevented = paste(input, '25122025');

    expect(notPrevented).toBe(false);
    expect(input).toHaveValue('25/12/2025');
    expect(onChange).toHaveBeenLastCalledWith(new Date(2025, 11, 25));
  });

  it('colar a mesma data de novo sobre o valor selecionado também é tratado pelo DatePicker', () => {
    render(<DatePicker label="Data" showCalendar={false} />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    paste(input, '25122025');
    const notPrevented = paste(input, '25122025');

    expect(notPrevented).toBe(false);
    expect(input).toHaveValue('25/12/2025');
  });

  it('descarta letras e o excesso de dígitos do texto colado', () => {
    render(<DatePicker label="Data" showCalendar={false} />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    paste(input, 'data: 01/02/2024 99');

    expect(input).toHaveValue('01/02/2024');
  });

  it('cola na posição do cursor, completando o que já foi digitado', async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Data" showCalendar={false} />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    input.focus();
    await user.keyboard('2512');
    expect(input).toHaveValue('25/12');
    paste(input, '2025', [5, 5]);

    expect(input).toHaveValue('25/12/2025');
  });
});

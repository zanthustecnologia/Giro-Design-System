import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import DatePicker from '../DatePicker';
import {
  formatDate,
  parseDate,
  applyDateMask,
  isValidDateFormat,
  validatePartialDate,
  formatDateRange,
  applyDateRangeMask,
  splitDateRange,
} from '../Utils/DateUtils';

// Mock CSS module
vi.mock('../DatePicker.module.scss', () => ({
  default: {
    datePicker: 'datePicker',
    textfieldContainer: 'textfieldContainer',
    datePickerIcon: 'datePickerIcon',
    datePickerIconDisabled: 'datePickerIconDisabled',
  },
}));

// Props recebidas pelo Calendar mockado, para conferir o que o DatePicker repassa
const calendarProps = vi.hoisted(() => ({ current: {} as Record<string, unknown> }));

type RangeArg = { from?: Date; to?: Date } | undefined;

// Mock Calendar para isolar os testes do DatePicker
vi.mock('../../Calendar/Calendar', () => ({
  default: (props: {
    onDaySelect?: (d: Date) => void;
    onClear?: () => void;
    onRangeSelect?: (range: RangeArg) => void;
    id?: string;
  }) => {
    calendarProps.current = props;
    const { onDaySelect, onClear, onRangeSelect, id } = props;
    return (
      <div data-testid="calendar-mock" id={id}>
        <button
          data-testid="calendar-select-day"
          onClick={() => onDaySelect?.(new Date(2024, 0, 15))}
        >
          Selecionar 15/01/2024
        </button>
        <button data-testid="calendar-clear" onClick={onClear}>
          Limpar
        </button>
        {/* O react-day-picker marca o primeiro clique como { from: dia, to: dia } */}
        <button
          data-testid="calendar-range-start"
          onClick={() => onRangeSelect?.({ from: new Date(2024, 0, 10), to: new Date(2024, 0, 10) })}
        >
          Início 10/01/2024
        </button>
        <button
          data-testid="calendar-range-end"
          onClick={() => onRangeSelect?.({ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) })}
        >
          Fim 20/01/2024
        </button>
        <button data-testid="calendar-range-clear" onClick={() => onRangeSelect?.(undefined)}>
          Desmarcar intervalo
        </button>
      </div>
    );
  },
}));

// ---------------------------------------------------------------------------
// DateUtils
// ---------------------------------------------------------------------------

describe('DateUtils', () => {
  describe('formatDate', () => {
    it('retorna string vazia para entrada nula', () => {
      expect(formatDate(null as unknown as Date)).toBe('');
    });

    it('retorna string vazia para entrada inválida', () => {
      expect(formatDate('não-é-data' as unknown as Date)).toBe('');
    });

    it('formata data em pt-br (padrão)', () => {
      expect(formatDate(new Date(2024, 0, 15))).toBe('15/01/2024');
    });

    it('formata data em pt-br explícito', () => {
      expect(formatDate(new Date(2024, 11, 5), 'pt-br')).toBe('05/12/2024');
    });

    it('formata data em en-us (MM/DD/YYYY)', () => {
      expect(formatDate(new Date(2024, 0, 15), 'en-us')).toBe('01/15/2024');
    });

    it('adiciona zero à esquerda no dia e mês', () => {
      expect(formatDate(new Date(2024, 2, 5), 'pt-br')).toBe('05/03/2024');
    });
  });

  describe('parseDate', () => {
    it('retorna null para string vazia', () => {
      expect(parseDate('')).toBeNull();
    });

    it('retorna null para string inválida', () => {
      expect(parseDate('abc')).toBeNull();
    });

    it('retorna null para entrada não-string', () => {
      expect(parseDate(null as unknown as string)).toBeNull();
    });

    it('analisa data no formato pt-br (DD/MM/YYYY)', () => {
      const result = parseDate('15/01/2024', 'pt-br');
      expect(result).not.toBeNull();
      expect(result!.getFullYear()).toBe(2024);
      expect(result!.getMonth()).toBe(0);
      expect(result!.getDate()).toBe(15);
    });

    it('analisa data no formato en-us (MM/DD/YYYY)', () => {
      const result = parseDate('01/15/2024', 'en-us');
      expect(result).not.toBeNull();
      expect(result!.getFullYear()).toBe(2024);
      expect(result!.getMonth()).toBe(0);
      expect(result!.getDate()).toBe(15);
    });

    it('retorna null para mês inválido (13)', () => {
      expect(parseDate('13/01/2024', 'en-us')).toBeNull();
    });

    it('retorna null para dia inválido (dia 32)', () => {
      expect(parseDate('32/01/2024', 'pt-br')).toBeNull();
    });

    it('retorna null para data inexistente (30 de fevereiro)', () => {
      expect(parseDate('30/02/2024', 'pt-br')).toBeNull();
    });

    it('analisa corretamente 29/02 em ano bissexto', () => {
      const result = parseDate('29/02/2024', 'pt-br');
      expect(result).not.toBeNull();
      expect(result!.getDate()).toBe(29);
      expect(result!.getMonth()).toBe(1);
    });

    it('retorna null para 29/02 em ano não bissexto', () => {
      expect(parseDate('29/02/2023', 'pt-br')).toBeNull();
    });
  });

  describe('applyDateMask', () => {
    it('retorna string vazia para entrada vazia', () => {
      expect(applyDateMask('')).toBe('');
    });

    it('filtra caracteres não numéricos', () => {
      expect(applyDateMask('1a2b3c')).toBe('12/3');
    });

    it('não insere barra antes de completar 2 dígitos', () => {
      expect(applyDateMask('15')).toBe('15');
    });

    it('insere primeira barra ao digitar o 3º dígito', () => {
      expect(applyDateMask('151')).toBe('15/1');
    });

    it('insere segunda barra após 4 dígitos', () => {
      expect(applyDateMask('15012')).toBe('15/01/2');
    });

    it('limita a 8 dígitos (10 caracteres com barras)', () => {
      expect(applyDateMask('150120241234')).toBe('15/01/2024');
    });

    it('formata data completa corretamente', () => {
      expect(applyDateMask('15012024')).toBe('15/01/2024');
    });
  });

  describe('isValidDateFormat', () => {
    it('retorna false para string vazia', () => {
      expect(isValidDateFormat('')).toBe(false);
    });

    it('valida formato pt-br correto', () => {
      expect(isValidDateFormat('15/01/2024', 'pt-br')).toBe(true);
    });

    it('rejeita formato pt-br com mês inválido', () => {
      expect(isValidDateFormat('15/13/2024', 'pt-br')).toBe(false);
    });

    it('rejeita formato pt-br com dia zero', () => {
      expect(isValidDateFormat('00/01/2024', 'pt-br')).toBe(false);
    });

    it('valida formato en-us correto', () => {
      expect(isValidDateFormat('01/15/2024', 'en-us')).toBe(true);
    });

    it('rejeita formato en-us com mês inválido', () => {
      expect(isValidDateFormat('13/15/2024', 'en-us')).toBe(false);
    });

    it('rejeita data sem barras', () => {
      expect(isValidDateFormat('15012024', 'pt-br')).toBe(false);
    });

    it('rejeita data incompleta', () => {
      expect(isValidDateFormat('15/01', 'pt-br')).toBe(false);
    });
  });

  describe('validatePartialDate', () => {
    it('retorna valid para string vazia', () => {
      expect(validatePartialDate('')).toBe('valid');
    });

    it('retorna incomplete para 1 dígito', () => {
      expect(validatePartialDate('1')).toBe('incomplete');
    });

    it('retorna valid para dia válido pt-br (15)', () => {
      expect(validatePartialDate('15', 'pt-br')).toBe('valid');
    });

    it('retorna invalid para dia inválido pt-br (32)', () => {
      expect(validatePartialDate('32', 'pt-br')).toBe('invalid');
    });

    it('retorna invalid para dia zero pt-br (00)', () => {
      expect(validatePartialDate('00', 'pt-br')).toBe('invalid');
    });

    it('retorna valid para mês válido en-us (12)', () => {
      expect(validatePartialDate('12', 'en-us')).toBe('valid');
    });

    it('retorna invalid para mês inválido en-us (13)', () => {
      expect(validatePartialDate('13', 'en-us')).toBe('invalid');
    });

    it('retorna incomplete ao digitar o mês (length 4)', () => {
      expect(validatePartialDate('15/0', 'pt-br')).toBe('incomplete');
    });

    it('retorna valid para dia+mês válidos pt-br (15/01)', () => {
      expect(validatePartialDate('15/01', 'pt-br')).toBe('valid');
    });

    it('retorna invalid para mês inválido pt-br (15/13)', () => {
      expect(validatePartialDate('15/13', 'pt-br')).toBe('invalid');
    });

    it('retorna incomplete ao digitar o ano (length 7)', () => {
      expect(validatePartialDate('15/01/2', 'pt-br')).toBe('incomplete');
    });

    it('retorna valid para data completa válida pt-br', () => {
      expect(validatePartialDate('15/01/2024', 'pt-br')).toBe('valid');
    });

    it('retorna invalid para data inexistente completa (30/02/2024)', () => {
      expect(validatePartialDate('30/02/2024', 'pt-br')).toBe('invalid');
    });

    it('retorna valid para data completa válida en-us', () => {
      expect(validatePartialDate('01/15/2024', 'en-us')).toBe('valid');
    });
  });
});

describe('DateUtils de intervalo', () => {
  it('formatDateRange formata início e fim', () => {
    expect(formatDateRange({ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) })).toBe(
      '10/01/2024 - 20/01/2024'
    );
  });

  it('formatDateRange mostra só o início e o separador quando falta o fim', () => {
    expect(formatDateRange({ from: new Date(2024, 0, 10), to: undefined })).toBe('10/01/2024 - ');
  });

  it('formatDateRange respeita o locale en-us', () => {
    expect(
      formatDateRange({ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) }, 'en-us')
    ).toBe('01/10/2024 - 01/20/2024');
  });

  it('formatDateRange devolve string vazia sem início', () => {
    expect(formatDateRange(null)).toBe('');
    expect(formatDateRange({ from: undefined })).toBe('');
  });

  it('applyDateRangeMask monta as duas datas com o separador', () => {
    expect(applyDateRangeMask('1001202420012024')).toBe('10/01/2024 - 20/01/2024');
  });

  it('applyDateRangeMask só acrescenta o separador a partir do 9º dígito', () => {
    expect(applyDateRangeMask('10012024')).toBe('10/01/2024');
    expect(applyDateRangeMask('100120242')).toBe('10/01/2024 - 2');
  });

  it('applyDateRangeMask limita a 16 dígitos e ignora o que não é dígito', () => {
    expect(applyDateRangeMask('10/01/2024 - 20/01/20249999')).toBe('10/01/2024 - 20/01/2024');
  });

  it('splitDateRange separa início e fim', () => {
    expect(splitDateRange('10/01/2024 - 20/01')).toEqual(['10/01/2024', '20/01']);
    expect(splitDateRange('10/01')).toEqual(['10/01', '']);
  });
});

// ---------------------------------------------------------------------------
// DatePicker Component
// ---------------------------------------------------------------------------

describe('DatePicker', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Renderização básica', () => {
    it('não renderiza label quando não informado', () => {
      render(<DatePicker />);
      expect(screen.queryByText('Data', { selector: 'label' })).not.toBeInTheDocument();
    });

    it('aplica escala 1.0 por padrão', () => {
      const { container } = render(<DatePicker />);
      const wrapper = container.querySelector('.datePicker') ?? container.firstElementChild;
      expect(wrapper).toHaveAttribute('style', expect.stringContaining('--giro-scale: 1'));
    });

    it('aplica escala 1.5 quando informado', () => {
      const { container } = render(<DatePicker scale={1.5} />);
      const wrapper = container.querySelector('.datePicker') ?? container.firstElementChild;
      expect(wrapper).toHaveAttribute('style', expect.stringContaining('--giro-scale: 1.5'));
    });

    it('aplica escala 2.0 quando informado', () => {
      const { container } = render(<DatePicker scale={2} />);
      const wrapper = container.querySelector('.datePicker') ?? container.firstElementChild;
      expect(wrapper).toHaveAttribute('style', expect.stringContaining('--giro-scale: 2'));
    });

    it('renderiza com label personalizado', () => {
      render(<DatePicker label="Data de Nascimento" />);
      expect(screen.getByLabelText('Data de Nascimento')).toBeInTheDocument();
    });

    it('renderiza com placeholder DD/MM/YYYY no locale pt-br', () => {
      render(<DatePicker locale="pt-br" />);
      expect(screen.getByPlaceholderText('DD/MM/YYYY')).toBeInTheDocument();
    });

    it('renderiza com placeholder MM/DD/YYYY no locale en-us', () => {
      render(<DatePicker locale="en-us" />);
      expect(screen.getByPlaceholderText('MM/DD/YYYY')).toBeInTheDocument();
    });

    it('renderiza com data-testid', () => {
      render(<DatePicker data-testid="meu-date-picker" />);
      expect(screen.getByTestId('meu-date-picker')).toBeInTheDocument();
    });

    it('renderiza campo desabilitado', () => {
      render(<DatePicker disabled />);
      expect(screen.getByRole('textbox')).toBeDisabled();
    });

    it('renderiza com helperText visível', () => {
      render(<DatePicker helperText="Selecione uma data" />);
      expect(screen.getByText('Selecione uma data')).toBeInTheDocument();
    });

    it('renderiza com mensagem de erro externa', () => {
      render(<DatePicker error errorMessage="Data inválida informada" />);
      expect(screen.getByText('Data inválida informada')).toBeInTheDocument();
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    });

    it('errorMessage substitui o helperText quando error é true', () => {
      render(<DatePicker helperText="Ajuda" error errorMessage="Erro" />);
      expect(screen.getByText('Erro')).toBeInTheDocument();
      expect(screen.queryByText('Ajuda')).not.toBeInTheDocument();
      expect(screen.queryByText('Ajuda • Erro')).not.toBeInTheDocument();
    });

    it('error sem errorMessage ativa o estado de erro e mantém o helperText', () => {
      render(<DatePicker helperText="Ajuda" error />);
      expect(screen.getByText('Ajuda')).toBeInTheDocument();
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    });

    it('errorMessage sem error não é exibida', () => {
      render(<DatePicker helperText="Ajuda" errorMessage="Erro" />);
      expect(screen.getByText('Ajuda')).toBeInTheDocument();
      expect(screen.queryByText('Erro')).not.toBeInTheDocument();
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'false');
    });

    it('erro externo tem prioridade sobre a validação interna, como no TextField', async () => {
      const user = userEvent.setup();
      render(<DatePicker error errorMessage="Erro do formulário" showCalendar={false} />);

      await user.type(screen.getByRole('textbox'), '32');

      expect(screen.getByText('Erro do formulário')).toBeInTheDocument();
      expect(screen.queryByText('Data inválida')).not.toBeInTheDocument();
    });

    it('sem erro externo, a validação interna é exibida', async () => {
      const user = userEvent.setup();
      render(<DatePicker helperText="Ajuda" showCalendar={false} />);

      await user.type(screen.getByRole('textbox'), '32');

      expect(screen.getByText('Data inválida')).toBeInTheDocument();
      expect(screen.queryByText('Ajuda')).not.toBeInTheDocument();
    });

    it('error sem errorMessage exibe a validação interna', async () => {
      const user = userEvent.setup();
      render(<DatePicker error showCalendar={false} />);

      await user.type(screen.getByRole('textbox'), '32');

      expect(screen.getByText('Data inválida')).toBeInTheDocument();
    });

    it('aplica o id no input, para um label externo apontar para o campo', () => {
      render(
        <>
          <label htmlFor="data-nascimento">Nascimento</label>
          <DatePicker id="data-nascimento" />
        </>
      );

      const input = screen.getByRole('textbox', { name: 'Nascimento' });
      expect(input).toHaveAttribute('id', 'data-nascimento');
    });

    it('repassa o ref para o input', () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<DatePicker ref={ref} />);

      expect(ref.current).toBe(screen.getByRole('textbox'));
    });

    it('aceita ref de callback (ex.: register do react-hook-form)', () => {
      let node: HTMLInputElement | null = null;
      render(<DatePicker ref={(el) => { node = el; }} />);

      expect(node).toBe(screen.getByRole('textbox'));
    });

    it('usa o label visível como nome acessível', () => {
      render(<DatePicker label="Data de nascimento" />);
      const input = screen.getByRole('textbox', { name: 'Data de nascimento' });
      expect(input).not.toHaveAttribute('aria-label');
    });

    it('usa "Data" como nome acessível quando não há label (pt-br)', () => {
      render(<DatePicker />);
      expect(screen.getByRole('textbox', { name: 'Data' })).toBeInTheDocument();
    });

    it('usa "Date" como nome acessível quando não há label (en-us)', () => {
      render(<DatePicker locale="en-us" />);
      expect(screen.getByRole('textbox', { name: 'Date' })).toBeInTheDocument();
    });

    it('não usa mais o nome fixo "Open calendar"', () => {
      render(<DatePicker label="Data de nascimento" />);
      expect(screen.queryByRole('textbox', { name: /open calendar/i })).not.toBeInTheDocument();
    });

    it('calendário não é exibido inicialmente', () => {
      render(<DatePicker />);
      expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument();
    });
  });

  describe('Modo não controlado (defaultValue)', () => {
    it('exibe a data inicial do defaultValue formatada em pt-br', () => {
      render(<DatePicker defaultValue={new Date(2024, 0, 15)} />);
      expect(screen.getByRole('textbox')).toHaveValue('15/01/2024');
    });

    it('exibe a data inicial do defaultValue formatada em en-us', () => {
      render(<DatePicker defaultValue={new Date(2024, 0, 15)} locale="en-us" />);
      expect(screen.getByRole('textbox')).toHaveValue('01/15/2024');
    });
  });

  describe('Modo controlado (value)', () => {
    it('exibe o valor controlado formatado', () => {
      render(<DatePicker value={new Date(2024, 5, 20)} />);
      expect(screen.getByRole('textbox')).toHaveValue('20/06/2024');
    });

    it('exibe campo vazio quando value é null', () => {
      render(<DatePicker value={null} />);
      expect(screen.getByRole('textbox')).toHaveValue('');
    });

    it('atualiza o campo ao trocar o value externo', () => {
      const { rerender } = render(<DatePicker value={new Date(2024, 0, 1)} />);
      expect(screen.getByRole('textbox')).toHaveValue('01/01/2024');

      rerender(<DatePicker value={new Date(2024, 11, 31)} />);
      expect(screen.getByRole('textbox')).toHaveValue('31/12/2024');
    });
  });

  describe('Abertura e fechamento do calendário', () => {
    it('abre o calendário ao clicar no campo', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      await user.click(screen.getByRole('textbox'));

      await waitFor(() => {
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument();
      });
    });

    it('abre o calendário ao focar no campo via teclado', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      await user.tab();

      await waitFor(() => {
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument();
      });
    });

    it('fecha o calendário ao pressionar Escape', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      await user.click(screen.getByRole('textbox'));
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument();
      });
    });

    it('fecha o calendário ao clicar fora do componente', async () => {
      const user = userEvent.setup();
      render(
        <div>
          <DatePicker />
          <button data-testid="externo">Fora</button>
        </div>
      );

      await user.click(screen.getByRole('textbox'));
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );

      await user.click(screen.getByTestId('externo'));

      await waitFor(() => {
        expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument();
      });
    });

    it('não abre o calendário ao clicar no campo desabilitado', async () => {
      const user = userEvent.setup();
      render(<DatePicker disabled />);

      await user.click(screen.getByRole('textbox'));

      expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument();
    });

    it('campo tem aria-expanded=false quando calendário está fechado', () => {
      render(<DatePicker />);
      expect(
        screen.getByRole('textbox')
      ).toHaveAttribute('aria-expanded', 'false');
    });

    it('campo tem aria-expanded=true quando calendário está aberto', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      await user.click(screen.getByRole('textbox'));

      await waitFor(() => {
        expect(
          screen.getByRole('textbox')
        ).toHaveAttribute('aria-expanded', 'true');
      });
    });
  });

  describe('Digitação e máscara', () => {
    it('aplica máscara ao digitar uma data completa', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.type(input, '15012024');

      expect(input).toHaveValue('15/01/2024');
    });

    it('chama onChange com Date válido ao digitar data completa', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker onChange={onChange} />);

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.type(input, '15012024');

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(expect.any(Date));
        const calledDate: Date =
          onChange.mock.calls[onChange.mock.calls.length - 1][0];
        expect(calledDate.getDate()).toBe(15);
        expect(calledDate.getMonth()).toBe(0);
        expect(calledDate.getFullYear()).toBe(2024);
      });
    });

    it('exibe erro e chama onChange com null ao digitar data com dia inválido (32)', async () => {
      const onChange = vi.fn();
      render(<DatePicker onChange={onChange} />);

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '32/01/2024' } });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(null);
      });
    });

    it('exibe erro e chama onChange com null ao digitar data inexistente (30/02)', async () => {
      const onChange = vi.fn();
      render(<DatePicker onChange={onChange} />);

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '30/02/2024' } });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(null);
      });
    });

    it('chama onChange com null ao limpar o campo', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker onChange={onChange} />);

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.type(input, '15012024');

      onChange.mockClear();
      await user.clear(input);

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(null);
      });
    });

    it('não aceita letras no campo', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.type(input, 'abc');

      expect(input).toHaveValue('');
    });

    it('exibe erro e chama onChange com null ao digitar data com formato incorreto', async () => {
      const onChange = vi.fn();
      render(<DatePicker defaultValue={new Date(2024, 0, 15)} onChange={onChange} />);

      const input = screen.getByRole('textbox');
      // Simula substituição da data existente por valor inválido
      fireEvent.change(input, { target: { value: '99/01/2024' } });

      expect(onChange).toHaveBeenCalledWith(null);

      await waitFor(() => {
        expect(input).toHaveValue('99/01/2024');
        expect(screen.getByText('Data inválida')).toBeInTheDocument();
      });
    });

    it('exibe erro de intervalo e chama onChange com null ao digitar data anterior ao minDate', async () => {
      const onChange = vi.fn();
      render(<DatePicker minDate={new Date(2024, 0, 10)} onChange={onChange} />);

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '05/01/2024' } });

      expect(onChange).toHaveBeenCalledWith(null);

      await waitFor(() => {
        expect(screen.getByText('Data fora do intervalo permitido')).toBeInTheDocument();
      });
    });

    it('exibe erro de intervalo e chama onChange com null ao digitar data posterior ao maxDate', async () => {
      const onChange = vi.fn();
      render(<DatePicker maxDate={new Date(2024, 0, 10)} onChange={onChange} />);

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '15/01/2024' } });

      expect(onChange).toHaveBeenCalledWith(null);

      await waitFor(() => {
        expect(screen.getByText('Data fora do intervalo permitido')).toBeInTheDocument();
      });
    });

    it('aceita data dentro do intervalo entre minDate e maxDate', async () => {
      const onChange = vi.fn();
      render(
        <DatePicker
          minDate={new Date(2024, 0, 1)}
          maxDate={new Date(2024, 0, 31)}
          onChange={onChange}
        />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '15/01/2024' } });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(expect.any(Date));
        expect(screen.queryByText('Data fora do intervalo permitido')).not.toBeInTheDocument();
      });
    });
  });

  describe('Seleção de dia via calendário', () => {
    it('seleciona data ao clicar no dia do calendário e chama onChange', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker onChange={onChange} />);

      await user.click(screen.getByRole('textbox'));
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );

      await user.click(screen.getByTestId('calendar-select-day'));

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(expect.any(Date));
        const calledDate: Date = onChange.mock.calls[0][0];
        expect(calledDate.getDate()).toBe(15);
        expect(calledDate.getMonth()).toBe(0);
        expect(calledDate.getFullYear()).toBe(2024);
      });
    });

    it('fecha o calendário após selecionar um dia', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      await user.click(screen.getByRole('textbox'));
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );

      await user.click(screen.getByTestId('calendar-select-day'));

      await waitFor(() => {
        expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument();
      });
    });

    it('exibe a data selecionada no campo após seleção (modo não controlado)', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      await user.click(screen.getByRole('textbox'));
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );

      await user.click(screen.getByTestId('calendar-select-day'));

      await waitFor(() => {
        expect(screen.getByRole('textbox')).toHaveValue('15/01/2024');
      });
    });

    it('chama onChange com null ao acionar Limpar do calendário', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker onChange={onChange} defaultValue={new Date(2024, 0, 15)} />);

      await user.click(screen.getByRole('textbox'));
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );

      await user.click(screen.getByTestId('calendar-clear'));

      expect(onChange).toHaveBeenCalledWith(null);
    });
  });

  describe('Teclado', () => {
    it('abre o calendário ao pressionar Enter quando fechado', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      const input = screen.getByRole('textbox');
      await user.click(input);

      // Fechar o calendário que abriu pelo click/focus
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );
      await user.keyboard('{Escape}');
      await waitFor(() =>
        expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument()
      );

      await user.keyboard('{Enter}');

      await waitFor(() => {
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument();
      });
    });

    it('fecha o calendário ao pressionar Enter com data selecionada', async () => {
      const user = userEvent.setup();
      render(<DatePicker defaultValue={new Date(2024, 0, 15)} />);

      const input = screen.getByRole('textbox');
      await user.click(input);
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );

      await user.keyboard('{Enter}');

      await waitFor(() => {
        expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument();
      });
    });

    it('fecha o calendário ao pressionar Enter após digitar data válida', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.type(input, '15012024');
      await user.keyboard('{Enter}');

      await waitFor(() => {
        expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument();
      });
    });

    it('não bloqueia Tab nem Shift+Tab', () => {
      render(<DatePicker showCalendar={false} />);
      const input = screen.getByRole('textbox');

      expect(fireEvent.keyDown(input, { key: 'Tab' })).toBe(true);
      expect(fireEvent.keyDown(input, { key: 'Tab', shiftKey: true })).toBe(true);
    });

    it('Tab move o foco para o próximo elemento e fecha o calendário', async () => {
      const user = userEvent.setup();
      render(
        <>
          <DatePicker />
          <button type="button">Próximo</button>
        </>
      );

      await user.click(screen.getByRole('textbox'));
      await waitFor(() =>
        expect(screen.getByTestId('calendar-mock')).toBeInTheDocument()
      );

      await user.tab();

      expect(screen.getByRole('button', { name: 'Próximo' })).toHaveFocus();
      await waitFor(() => {
        expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument();
      });
    });

    it('não bloqueia atalhos com Ctrl/Cmd (colar, copiar, selecionar tudo)', () => {
      render(<DatePicker showCalendar={false} />);
      const input = screen.getByRole('textbox');

      expect(fireEvent.keyDown(input, { key: 'v', ctrlKey: true })).toBe(true);
      expect(fireEvent.keyDown(input, { key: 'c', metaKey: true })).toBe(true);
      expect(fireEvent.keyDown(input, { key: 'a', ctrlKey: true })).toBe(true);
    });

    it('não bloqueia Home e End', () => {
      render(<DatePicker showCalendar={false} />);
      const input = screen.getByRole('textbox');

      expect(fireEvent.keyDown(input, { key: 'Home' })).toBe(true);
      expect(fireEvent.keyDown(input, { key: 'End' })).toBe(true);
    });

    it('continua bloqueando letras e símbolos', () => {
      render(<DatePicker showCalendar={false} />);
      const input = screen.getByRole('textbox');

      expect(fireEvent.keyDown(input, { key: 'a' })).toBe(false);
      expect(fireEvent.keyDown(input, { key: '-' })).toBe(false);
    });
  });

  describe('Acessibilidade', () => {
    it('o campo tem role textbox', () => {
      render(<DatePicker />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('campo requerido tem aria-required=true', () => {
      render(<DatePicker required />);
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-required', 'true');
    });

    it('não define aria-controls com o calendário fechado (o alvo não existe no DOM)', () => {
      render(<DatePicker />);
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-controls');
    });

    it('o campo tem aria-controls apontando para o calendário', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      await user.click(screen.getByRole('textbox'));

      await waitFor(() => {
        const input = screen.getByRole('textbox');
        const calendarId = input.getAttribute('aria-controls');
        expect(calendarId).toBeTruthy();
        expect(document.getElementById(calendarId!)).toBeInTheDocument();
      });
    });

    it('aria-invalid é false quando não há erro', () => {
      render(<DatePicker />);
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'false');
    });

    it('aria-invalid é true quando há erro de validação interna', async () => {
      const user = userEvent.setup();
      render(<DatePicker showCalendar={false} />);
      const input = screen.getByRole('textbox');

      await user.type(input, '32');

      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('aria-describedby aponta para o helperText renderizado', () => {
      render(<DatePicker helperText="Selecione uma data" />);
      const describedBy = screen.getByRole('textbox').getAttribute('aria-describedby');

      expect(describedBy).toBeTruthy();
      expect(document.getElementById(describedBy!)).toHaveTextContent('Selecione uma data');
    });

    it('aria-describedby aponta para a mensagem de erro interna renderizada', async () => {
      const user = userEvent.setup();
      render(<DatePicker helperText="Selecione uma data" showCalendar={false} />);
      const input = screen.getByRole('textbox');

      await user.type(input, '32');

      const describedBy = input.getAttribute('aria-describedby');
      expect(describedBy).toBeTruthy();
      expect(document.getElementById(describedBy!)).toHaveTextContent('Data inválida');
    });
  });

  describe('Modo intervalo (range)', () => {
    const getInput = () => screen.getByRole('textbox');
    const openCalendar = async (user: ReturnType<typeof userEvent.setup>) => {
      await user.click(getInput());
      await waitFor(() => expect(screen.getByTestId('calendar-mock')).toBeInTheDocument());
    };
    const lastCall = (fn: ReturnType<typeof vi.fn>) => fn.mock.calls[fn.mock.calls.length - 1][0];

    it('repassa mode="range" e o intervalo ao Calendar, sem onDaySelect', async () => {
      const user = userEvent.setup();
      const range = { from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) };
      render(<DatePicker mode="range" value={range} />);

      await openCalendar(user);
      expect(calendarProps.current.mode).toBe('range');
      expect(calendarProps.current.selectedRange).toBe(range);
      expect(calendarProps.current.onDaySelect).toBeUndefined();
    });

    it('repassa mode="single" ao Calendar por padrão', async () => {
      const user = userEvent.setup();
      render(<DatePicker />);

      await openCalendar(user);
      expect(calendarProps.current.mode).toBe('single');
      expect(calendarProps.current.onRangeSelect).toBeUndefined();
    });

    it('usa placeholder e maxLength de intervalo', () => {
      render(<DatePicker mode="range" />);
      const input = screen.getByPlaceholderText('DD/MM/YYYY - DD/MM/YYYY');
      expect(input).toHaveAttribute('maxLength', '23');
    });

    it('usa placeholder de intervalo no locale en-us', () => {
      render(<DatePicker mode="range" locale="en-us" />);
      expect(screen.getByPlaceholderText('MM/DD/YYYY - MM/DD/YYYY')).toBeInTheDocument();
    });

    it('no primeiro clique chama onChange só com o início e mantém o calendário aberto', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker mode="range" onChange={onChange} />);

      await openCalendar(user);
      await user.click(screen.getByTestId('calendar-range-start'));

      expect(lastCall(onChange)).toEqual({ from: new Date(2024, 0, 10), to: undefined });
      expect(getInput()).toHaveValue('10/01/2024 - ');
      expect(screen.getByTestId('calendar-mock')).toBeInTheDocument();
    });

    it('no segundo clique chama onChange com o intervalo e fecha o calendário', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker mode="range" onChange={onChange} />);

      await openCalendar(user);
      await user.click(screen.getByTestId('calendar-range-start'));
      await user.click(screen.getByTestId('calendar-range-end'));

      expect(lastCall(onChange)).toEqual({ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) });
      expect(getInput()).toHaveValue('10/01/2024 - 20/01/2024');
      await waitFor(() => expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument());
    });

    it('chama onChange com null quando o intervalo é desmarcado no calendário', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <DatePicker
          mode="range"
          defaultValue={{ from: new Date(2024, 0, 10), to: undefined }}
          onChange={onChange}
        />
      );

      await openCalendar(user);
      await user.click(screen.getByTestId('calendar-range-clear'));

      expect(lastCall(onChange)).toBeNull();
      expect(getInput()).toHaveValue('');
    });

    it('aplica o intervalo digitado e chama onChange', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker mode="range" onChange={onChange} />);

      await user.click(getInput());
      await user.type(getInput(), '1001202420012024');

      expect(getInput()).toHaveValue('10/01/2024 - 20/01/2024');
      expect(lastCall(onChange)).toEqual({ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) });
    });

    it('aceita início e fim no mesmo dia pela digitação', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker mode="range" onChange={onChange} />);

      await user.click(getInput());
      await user.type(getInput(), '1001202410012024');

      expect(lastCall(onChange)).toEqual({ from: new Date(2024, 0, 10), to: new Date(2024, 0, 10) });
    });

    it('exibe erro e chama onChange com null quando o fim é anterior ao início', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<DatePicker mode="range" onChange={onChange} />);

      await user.click(getInput());
      await user.type(getInput(), '2001202410012024');

      expect(screen.getByText('A data final não pode ser anterior à inicial')).toBeInTheDocument();
      expect(getInput()).toHaveAttribute('aria-invalid', 'true');
      expect(lastCall(onChange)).toBeNull();
    });

    it('exibe a mensagem de ordem em inglês no locale en-us', async () => {
      const user = userEvent.setup();
      render(<DatePicker mode="range" locale="en-us" />);

      await user.click(getInput());
      await user.type(getInput(), '0120202401102024');

      expect(screen.getByText('End date cannot be before start date')).toBeInTheDocument();
    });

    it('exibe erro de intervalo permitido quando uma das datas está fora de minDate/maxDate', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <DatePicker
          mode="range"
          minDate={new Date(2024, 0, 5)}
          maxDate={new Date(2024, 0, 31)}
          onChange={onChange}
        />
      );

      await user.click(getInput());
      await user.type(getInput(), '1001202410022024');

      expect(screen.getByText('Data fora do intervalo permitido')).toBeInTheDocument();
      expect(lastCall(onChange)).toBeNull();
    });

    it('exibe erro de data inválida na data final', async () => {
      const user = userEvent.setup();
      render(<DatePicker mode="range" />);

      await user.click(getInput());
      await user.type(getInput(), '1001202432');

      expect(screen.getByText('Data inválida')).toBeInTheDocument();
    });

    it('limpa o valor ao apagar todo o texto', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <DatePicker
          mode="range"
          defaultValue={{ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) }}
          onChange={onChange}
        />
      );

      await user.clear(getInput());

      expect(lastCall(onChange)).toBeNull();
      expect(getInput()).toHaveValue('');
    });

    it('exibe o defaultValue no modo não controlado', () => {
      render(
        <DatePicker
          mode="range"
          defaultValue={{ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) }}
        />
      );
      expect(getInput()).toHaveValue('10/01/2024 - 20/01/2024');
    });

    it('acompanha o value no modo controlado', () => {
      const { rerender } = render(
        <DatePicker mode="range" value={{ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) }} />
      );
      expect(getInput()).toHaveValue('10/01/2024 - 20/01/2024');

      rerender(<DatePicker mode="range" value={null} />);
      expect(getInput()).toHaveValue('');
    });

    it('Enter mantém o calendário aberto enquanto falta a data final', async () => {
      const user = userEvent.setup();
      render(<DatePicker mode="range" defaultValue={{ from: new Date(2024, 0, 10), to: undefined }} />);

      await openCalendar(user);
      await user.keyboard('{Enter}');
      expect(screen.getByTestId('calendar-mock')).toBeInTheDocument();
    });

    it('Enter fecha o calendário quando o intervalo está completo', async () => {
      const user = userEvent.setup();
      render(
        <DatePicker
          mode="range"
          defaultValue={{ from: new Date(2024, 0, 10), to: new Date(2024, 0, 20) }}
        />
      );

      await openCalendar(user);
      await user.keyboard('{Enter}');
      await waitFor(() => expect(screen.queryByTestId('calendar-mock')).not.toBeInTheDocument());
    });
  });
});

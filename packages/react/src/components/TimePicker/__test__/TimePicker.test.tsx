import { render, screen, waitFor, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, it, expect, vi } from 'vitest';

import TimePicker from '../TimePicker';
import {
  applyTimeMask,
  formatTime,
  getRangeMessage,
  parseTimeValue,
  parseTypedTime,
  resolveDraft,
  snapToStep,
  toTimeValue,
  validatePartialTime,
} from '../Utils/TimeUtils';

import type { TimePickerProps } from '../TimePicker.types';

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

const getInput = () => screen.getByRole('textbox') as HTMLInputElement;
const getDialog = () => screen.getByRole('dialog');
const getColumn = (name: RegExp) => within(getDialog()).getByRole('spinbutton', { name });

const kd = (el: Element, init: KeyboardEventInit) => {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
  el.dispatchEvent(event);
  return event.defaultPrevented;
};

/** Wrapper controlado: guarda o value em estado, como uma tela real faria */
function Controlled(props: Partial<TimePickerProps> & { initial?: string | null; onValue?: (v: string | null) => void }) {
  const { initial = null, onValue, ...rest } = props;
  const [value, setValue] = React.useState<string | null>(initial);
  return (
    <>
      <TimePicker
        label="Horário"
        {...rest}
        value={value}
        onChange={(next) => {
          setValue(next);
          onValue?.(next);
        }}
      />
      <button type="button" onClick={() => setValue('09:45')}>trocar por fora</button>
      <button type="button">fora</button>
    </>
  );
}

// ---------------------------------------------------------------------------
// TimeUtils
// ---------------------------------------------------------------------------

describe('TimeUtils', () => {
  it('lê e escreve o value em HH:mm (24 h)', () => {
    expect(parseTimeValue('14:30')).toBe(870);
    expect(parseTimeValue('25:00')).toBeNull();
    expect(parseTimeValue('14:60')).toBeNull();
    expect(parseTimeValue(null)).toBeNull();
    expect(toTimeValue(870)).toBe('14:30');
    expect(toTimeValue(5)).toBe('00:05');
  });

  it('formata em 24 h no pt-br e em 12 h com período no en-us', () => {
    expect(formatTime(870, 'pt-br')).toBe('14:30');
    expect(formatTime(870, 'en-us')).toBe('02:30 PM');
    expect(formatTime(5, 'en-us')).toBe('12:05 AM');
    expect(formatTime(720, 'en-us')).toBe('12:00 PM');
  });

  it('aplica a máscara: os dois-pontos entram sozinhos', () => {
    expect(applyTimeMask('1', 'pt-br')).toBe('1');
    expect(applyTimeMask('143', 'pt-br')).toBe('14:3');
    expect(applyTimeMask('1430', 'pt-br')).toBe('14:30');
    expect(applyTimeMask('14:305', 'pt-br')).toBe('14:30');
    expect(applyTimeMask('ab14x30', 'pt-br')).toBe('14:30');
  });

  it('no en-us, "a" e "p" depois dos minutos viram AM e PM', () => {
    expect(applyTimeMask('0230p', 'en-us')).toBe('02:30 PM');
    expect(applyTimeMask('02:30 a', 'en-us')).toBe('02:30 AM');
    expect(applyTimeMask('02p', 'en-us')).toBe('02');
    expect(applyTimeMask('02:30 P', 'en-us', true)).toBe('02:30');
    expect(applyTimeMask('02:30 PM', 'en-us', true)).toBe('02:30 PM');
  });

  it('valida o horário enquanto é digitado', () => {
    expect(validatePartialTime('2', 'pt-br')).toBe('incomplete');
    expect(validatePartialTime('25', 'pt-br')).toBe('invalid');
    expect(validatePartialTime('14:6', 'pt-br')).toBe('invalid');
    expect(validatePartialTime('14:3', 'pt-br')).toBe('incomplete');
    expect(validatePartialTime('14:30', 'pt-br')).toBe('valid');
    expect(validatePartialTime('02:30', 'en-us')).toBe('incomplete');
    expect(validatePartialTime('02:30 PM', 'en-us')).toBe('valid');
    expect(validatePartialTime('14:30', 'en-us')).toBe('valid');
  });

  it('no en-us, aceita 24 h digitado direto e "00" como meia-noite', () => {
    expect(parseTypedTime('14:30', 'en-us')).toBe(870);
    expect(parseTypedTime('00:15', 'en-us')).toBe(15);
    expect(parseTypedTime('12:00 AM', 'en-us')).toBe(0);
    expect(parseTypedTime('13:00 PM', 'en-us')).toBeNull();
    expect(parseTypedTime('02:30 PM', 'pt-br')).toBeNull();
  });

  it('leva o horário digitado ao passo mais próximo', () => {
    const constraints = { hourStep: 1, minuteStep: 15 };
    expect(snapToStep(8 * 60 + 10, constraints)).toBe(8 * 60 + 15);
    expect(snapToStep(8 * 60 + 5, constraints)).toBe(8 * 60);
    expect(snapToStep(23 * 60 + 58, constraints)).toBe(23 * 60 + 45);
  });

  it('ao trocar a hora, mantém a hora e procura o minuto permitido mais perto', () => {
    const constraints = { hourStep: 1, minuteStep: 15, min: 8 * 60, max: 18 * 60 };
    expect(resolveDraft(18 * 60 + 30, constraints)).toBe(18 * 60);
    expect(resolveDraft(7 * 60, constraints)).toBe(8 * 60);
    expect(resolveDraft(10 * 60 + 15, constraints)).toBe(10 * 60 + 15);
  });

  it('diz como corrigir quando o horário está fora da faixa', () => {
    expect(getRangeMessage('pt-br', { hourStep: 1, minuteStep: 1, min: 480, max: 1080 }))
      .toBe('Escolha um horário entre 08:00 e 18:00');
    expect(getRangeMessage('pt-br', { hourStep: 1, minuteStep: 1, min: 480 }))
      .toBe('Escolha um horário a partir de 08:00');
    expect(getRangeMessage('en-us', { hourStep: 1, minuteStep: 1, max: 1080 }))
      .toBe('Choose a time until 06:00 PM');
  });
});

// ---------------------------------------------------------------------------
// TimePicker
// ---------------------------------------------------------------------------

describe('TimePicker', () => {
  describe('Campo', () => {
    it('mostra label e o placeholder hh:mm', () => {
      render(<TimePicker label="Retirada do pedido" />);
      const input = screen.getByRole('textbox', { name: 'Retirada do pedido' });
      expect(input).toHaveAttribute('placeholder', 'hh:mm');
    });

    it('sem label, usa um nome acessível conforme o idioma', () => {
      const { rerender } = render(<TimePicker />);
      expect(screen.getByRole('textbox', { name: 'Horário' })).toBeInTheDocument();
      rerender(<TimePicker locale="en-us" />);
      expect(screen.getByRole('textbox', { name: 'Time' })).toHaveAttribute('placeholder', 'hh:mm AM');
    });

    it('formata o value: 24 h no pt-br e 12 h no en-us', () => {
      const { rerender } = render(<TimePicker value="14:30" />);
      expect(getInput()).toHaveValue('14:30');
      rerender(<TimePicker value="14:30" locale="en-us" />);
      expect(getInput()).toHaveValue('02:30 PM');
    });

    it('envia HH:mm num input escondido quando recebe name', () => {
      const { container } = render(<TimePicker name="retirada" defaultValue="09:15" />);
      expect(container.querySelector('input[type="hidden"][name="retirada"]')).toHaveValue('09:15');
    });

    it('desabilitado, não envia o horário no formulário', () => {
      const { container, rerender } = render(
        <form><TimePicker name="retirada" defaultValue="09:15" /></form>
      );
      const form = container.querySelector('form') as HTMLFormElement;
      expect(new FormData(form).get('retirada')).toBe('09:15');

      rerender(<form><TimePicker name="retirada" defaultValue="09:15" disabled /></form>);
      expect(new FormData(form).has('retirada')).toBe(false);
    });

    it('repassa a ref para o input', () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<TimePicker ref={ref} />);
      expect(ref.current).toBe(getInput());
    });

    it('o id vai para o input, para um label externo achar o campo', () => {
      const { container } = render(<TimePicker id="hora" />);
      expect(getInput()).toHaveAttribute('id', 'hora');
      expect(container.querySelectorAll('#hora')).toHaveLength(1);
    });

    it('mostra o erro externo (error + errorMessage)', () => {
      render(<TimePicker error errorMessage="Campo obrigatório" helperText="Das 08:00 às 18:00" />);
      expect(screen.getByText('Campo obrigatório')).toBeInTheDocument();
      expect(getInput()).toHaveAttribute('aria-invalid', 'true');
    });
  });

  describe('Digitação', () => {
    it('com a máscara, "1430" vira 14:30 e chama onChange', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled showPicker={false} onValue={onValue} />);
      await user.type(getInput(), '1430');
      expect(getInput()).toHaveValue('14:30');
      expect(onValue).toHaveBeenLastCalledWith('14:30');
    });

    it('horário inválido mostra erro e zera o valor', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled initial="10:00" showPicker={false} onValue={onValue} />);
      await user.clear(getInput());
      onValue.mockClear();
      await user.type(getInput(), '2510');
      expect(screen.getByText('Horário inválido')).toBeInTheDocument();
      expect(getInput()).toHaveAttribute('aria-invalid', 'true');
      expect(onValue).not.toHaveBeenCalledWith(expect.stringMatching(/\d/));
    });

    it('fora da faixa, o erro diz qual é a faixa', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled showPicker={false} minTime="08:00" maxTime="18:00" onValue={onValue} />);
      await user.type(getInput(), '1900');
      expect(screen.getByText('Escolha um horário entre 08:00 e 18:00')).toBeInTheDocument();
      expect(onValue).not.toHaveBeenCalled();
    });

    it('com passo de 15 min, 08:10 vira 08:15', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled showPicker={false} minuteStep={15} onValue={onValue} />);
      await user.type(getInput(), '0810');
      expect(getInput()).toHaveValue('08:15');
      expect(onValue).toHaveBeenLastCalledWith('08:15');
    });

    it('com faixa fora do passo, arredonda só entre os horários permitidos', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled showPicker={false} minTime="08:05" maxTime="18:10" minuteStep={15} onValue={onValue} />);

      // 18:10 está na faixa: vai para 18:00, e não para 18:15, que fica fora dela
      await user.type(getInput(), '1810');
      expect(getInput()).toHaveValue('18:00');
      expect(onValue).toHaveBeenLastCalledWith('18:00');

      // 08:05 é o próprio minTime: vai para 08:15, e não para 08:00
      await user.clear(getInput());
      await user.type(getInput(), '0805');
      expect(getInput()).toHaveValue('08:15');
      expect(onValue).toHaveBeenLastCalledWith('08:15');
      expect(screen.queryByText(/Escolha um horário/)).not.toBeInTheDocument();
    });

    it('sem nenhum horário permitido, digitar um horário da faixa continua dando erro', async () => {
      const user = userEvent.setup();
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const onValue = vi.fn();
      render(<Controlled showPicker={false} minTime="06:00" maxTime="09:00" hourStep={5} onValue={onValue} />);
      await user.type(getInput(), '0700');
      expect(screen.getByText('Escolha um horário entre 06:00 e 09:00')).toBeInTheDocument();
      expect(onValue).not.toHaveBeenCalled();
      warn.mockRestore();
    });

    it('no en-us, 24 h digitado vira 12 h com PM, e o value continua em 24 h', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled locale="en-us" showPicker={false} onValue={onValue} />);
      await user.type(getInput(), '1430');
      expect(getInput()).toHaveValue('02:30 PM');
      expect(onValue).toHaveBeenLastCalledWith('14:30');
    });

    it('no en-us, "p" depois dos minutos completa o horário com PM', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled locale="en-us" showPicker={false} onValue={onValue} />);
      await user.type(getInput(), '0230p');
      expect(getInput()).toHaveValue('02:30 PM');
      expect(onValue).toHaveBeenLastCalledWith('14:30');
    });

    it('horário pela metade volta ao valor salvo ao sair do campo', async () => {
      const user = userEvent.setup();
      render(<Controlled initial="10:00" showPicker={false} />);
      await user.clear(getInput());
      await user.type(getInput(), '14:3');
      expect(getInput()).toHaveValue('14:3');
      await user.tab();
      // apagar o campo zerou o valor; o texto pela metade não fica na tela
      expect(getInput()).toHaveValue('');
    });

    it('horário pela metade sem apagar o campo volta ao valor anterior', async () => {
      const user = userEvent.setup();
      render(<Controlled initial="10:00" showPicker={false} />);
      await user.click(getInput());
      await user.keyboard('{Backspace}');
      expect(getInput()).toHaveValue('10:0');
      await user.tab();
      expect(getInput()).toHaveValue('10:00');
    });

    it('um value novo vindo de fora descarta o que estava sendo digitado', async () => {
      const user = userEvent.setup();
      render(<Controlled showPicker={false} />);
      await user.type(getInput(), '12:');
      await user.click(screen.getByText('trocar por fora'));
      expect(getInput()).toHaveValue('09:45');
    });

    it('o erro do texto digitado continua na tela quando o pai recebe null', async () => {
      const user = userEvent.setup();
      render(<Controlled initial="10:00" showPicker={false} />);
      await user.clear(getInput());
      await user.type(getInput(), '2510');
      expect(getInput()).toHaveValue('25:10');
      expect(screen.getByText('Horário inválido')).toBeInTheDocument();
    });

    it('apagar os dois-pontos não deixa o texto sem máscara', async () => {
      const user = userEvent.setup();
      render(<Controlled showPicker={false} />);
      await user.type(getInput(), '14');
      await user.type(getInput(), '3');
      // "14:3" → apagar o 3 e depois os dois-pontos
      await user.keyboard('{Backspace}{Backspace}');
      expect(getInput().value).toMatch(/^\d{0,2}$/);
    });
  });

  describe('Teclado no campo', () => {
    it('não bloqueia Tab nem atalhos com Ctrl', () => {
      render(<TimePicker showPicker={false} />);
      expect(kd(getInput(), { key: 'Tab' })).toBe(false);
      expect(kd(getInput(), { key: 'v', ctrlKey: true })).toBe(false);
      expect(kd(getInput(), { key: 'Home' })).toBe(false);
    });

    it('bloqueia letras, menos "a" e "p" no en-us', () => {
      const { rerender } = render(<TimePicker showPicker={false} />);
      expect(kd(getInput(), { key: 'x' })).toBe(true);
      expect(kd(getInput(), { key: 'p' })).toBe(true);
      rerender(<TimePicker showPicker={false} locale="en-us" />);
      expect(kd(getInput(), { key: 'p' })).toBe(false);
      expect(kd(getInput(), { key: 'x' })).toBe(true);
    });

    it('Enter com a caixa fechada segue para o formulário', () => {
      render(<TimePicker showPicker={false} />);
      expect(kd(getInput(), { key: 'Enter' })).toBe(false);
    });
  });

  describe('Abrir e fechar', () => {
    it('abre a caixa ao focar no campo', async () => {
      const user = userEvent.setup();
      render(<TimePicker label="Horário" value="14:30" />);
      await user.click(getInput());
      expect(await screen.findByRole('dialog', { name: 'Selecione o horário' })).toBeInTheDocument();
      expect(getInput()).toHaveAttribute('aria-expanded', 'true');
    });

    it('não abre com showPicker={false} nem desabilitado', async () => {
      const user = userEvent.setup();
      const { rerender } = render(<TimePicker showPicker={false} />);
      await user.click(getInput());
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      rerender(<TimePicker disabled />);
      await user.click(getInput());
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('Esc fecha sem mudar o valor', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled initial="14:30" onValue={onValue} />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
      expect(onValue).not.toHaveBeenCalled();
    });

    it('clicar fora fecha sem mudar o valor', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled initial="14:30" onValue={onValue} />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      await user.click(screen.getByText('fora'));
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
      expect(onValue).not.toHaveBeenCalled();
    });

    it('↓ no campo leva o foco para a coluna de horas', async () => {
      const user = userEvent.setup();
      render(<TimePicker value="14:30" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      await user.keyboard('{ArrowDown}');
      await waitFor(() => expect(getColumn(/horas/i)).toHaveFocus());
    });
  });

  describe('Caixa', () => {
    it('as colunas são spinbuttons com nome e valor', async () => {
      const user = userEvent.setup();
      render(<TimePicker value="14:30" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      expect(getColumn(/horas/i)).toHaveAttribute('aria-valuenow', '14');
      expect(getColumn(/minutos/i)).toHaveAttribute('aria-valuetext', '30');
      expect(within(getDialog()).queryByRole('spinbutton', { name: /período/i })).not.toBeInTheDocument();
    });

    it('no en-us, os limites da coluna de horas são numéricos (1 a 12), não a ordem 12, 1, …, 11', async () => {
      const user = userEvent.setup();
      render(<TimePicker locale="en-us" value="00:30" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      const hours = within(getDialog()).getByRole('spinbutton', { name: /hours/i });
      expect(hours).toHaveAttribute('aria-valuenow', '12');
      expect(hours).toHaveAttribute('aria-valuemin', '1');
      expect(hours).toHaveAttribute('aria-valuemax', '12');
    });

    it('faixa sem nenhum horário possível: avisa em desenvolvimento e Salvar não grava nada', async () => {
      const user = userEvent.setup();
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const onChange = vi.fn();
      render(<TimePicker minTime="22:00" maxTime="02:00" onChange={onChange} />);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('nenhum horário válido'));

      await user.click(getInput());
      await screen.findByRole('dialog');
      const save = within(getDialog()).getByRole('button', { name: 'Salvar' });
      expect(save).toBeDisabled();

      // Enter numa coluna também tenta salvar
      getColumn(/minutos/i).focus();
      await user.keyboard('{Enter}');
      expect(onChange).not.toHaveBeenCalled();
      warn.mockRestore();
    });

    it('rolar só muda o rascunho; o campo muda ao Salvar', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled initial="14:30" onValue={onValue} />);
      await user.click(getInput());
      await screen.findByRole('dialog');

      getColumn(/horas/i).focus();
      await user.keyboard('{ArrowUp}');
      expect(getColumn(/horas/i)).toHaveAttribute('aria-valuenow', '15');
      expect(getInput()).toHaveValue('14:30');
      expect(onValue).not.toHaveBeenCalled();

      await user.click(within(getDialog()).getByRole('button', { name: 'Salvar' }));
      expect(onValue).toHaveBeenCalledWith('15:30');
      expect(getInput()).toHaveValue('15:30');
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    });

    it('Cancelar fecha sem mudar', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled initial="14:30" onValue={onValue} />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      getColumn(/minutos/i).focus();
      await user.keyboard('{ArrowDown}');
      await user.click(within(getDialog()).getByRole('button', { name: 'Cancelar' }));
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
      expect(onValue).not.toHaveBeenCalled();
      expect(getInput()).toHaveValue('14:30');
    });

    it('Enter numa coluna salva', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled initial="14:30" onValue={onValue} />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      getColumn(/minutos/i).focus();
      await user.keyboard('{ArrowUp}{Enter}');
      expect(onValue).toHaveBeenCalledWith('14:31');
    });

    it('clicar numa opção a seleciona', async () => {
      const user = userEvent.setup();
      render(<TimePicker value="14:30" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      await user.click(within(getColumn(/horas/i)).getByText('16'));
      expect(getColumn(/horas/i)).toHaveAttribute('aria-valuenow', '16');
    });

    it('sem faixa, a coluna dá a volta (23 → 00)', async () => {
      const user = userEvent.setup();
      render(<TimePicker value="23:00" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      getColumn(/horas/i).focus();
      await user.keyboard('{ArrowUp}');
      expect(getColumn(/horas/i)).toHaveAttribute('aria-valuenow', '0');
    });

    it('com faixa, para nas pontas e apaga os minutos indisponíveis', async () => {
      const user = userEvent.setup();
      render(<TimePicker value="18:00" minTime="08:00" maxTime="18:00" minuteStep={15} />);
      await user.click(getInput());
      await screen.findByRole('dialog');

      const hours = getColumn(/horas/i);
      expect(hours).toHaveAttribute('aria-valuemax', '18');
      hours.focus();
      await user.keyboard('{ArrowUp}');
      expect(hours).toHaveAttribute('aria-valuenow', '18');

      // Às 18h, só 00 vale; 15 e 30 aparecem, mas não podem ser escolhidos
      const minutes = getColumn(/minutos/i);
      minutes.focus();
      await user.keyboard('{ArrowUp}');
      expect(minutes).toHaveAttribute('aria-valuenow', '0');
      await user.click(within(minutes).getByText('15'));
      expect(minutes).toHaveAttribute('aria-valuenow', '0');

      await user.keyboard('{Home}');
      expect(getColumn(/minutos/i)).toHaveAttribute('aria-valuenow', '0');
      hours.focus();
      await user.keyboard('{Home}');
      expect(hours).toHaveAttribute('aria-valuenow', '8');
    });

    it('sem valor, abre no horário permitido mais perto', async () => {
      const user = userEvent.setup();
      render(<TimePicker minTime="09:00" maxTime="09:00" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      expect(getColumn(/horas/i)).toHaveAttribute('aria-valuenow', '9');
      expect(getColumn(/minutos/i)).toHaveAttribute('aria-valuenow', '0');
    });

    it('no en-us, mostra a coluna Período e salva em 24 h', async () => {
      const user = userEvent.setup();
      const onValue = vi.fn();
      render(<Controlled locale="en-us" initial="14:30" onValue={onValue} />);
      await user.click(getInput());
      await screen.findByRole('dialog', { name: 'Select time' });

      expect(getColumn(/hours/i)).toHaveAttribute('aria-valuetext', '02');
      const period = getColumn(/period/i);
      expect(period).toHaveAttribute('aria-valuetext', 'PM');

      period.focus();
      await user.keyboard('{ArrowDown}');
      expect(period).toHaveAttribute('aria-valuetext', 'AM');
      await user.click(within(getDialog()).getByRole('button', { name: 'Save' }));
      expect(onValue).toHaveBeenCalledWith('02:30');
      expect(getInput()).toHaveValue('02:30 AM');
    });

    it('a roda do mouse anda um passo', async () => {
      const user = userEvent.setup();
      render(<TimePicker value="14:30" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      fireEvent.wheel(getColumn(/minutos/i), { deltaY: 100 });
      expect(getColumn(/minutos/i)).toHaveAttribute('aria-valuenow', '31');
    });

    it('arrastar para cima anda uma opção a cada linha percorrida', async () => {
      const user = userEvent.setup();
      render(<TimePicker value="14:30" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      const hours = getColumn(/horas/i);
      // Linha de 48 px (fallback do jsdom): 100 px para cima passam duas meias-linhas → +2
      fireEvent.pointerDown(hours, { button: 0, pointerId: 1, clientY: 300 });
      fireEvent.pointerMove(hours, { pointerId: 1, clientY: 250 });
      fireEvent.pointerMove(hours, { pointerId: 1, clientY: 200 });
      expect(hours).toHaveAttribute('aria-valuenow', '16');
      fireEvent.pointerUp(hours, { pointerId: 1, clientY: 200 });
    });

    it.each([
      ['soltar', 'pointerUp'],
      ['cancelar o toque', 'pointerCancel'],
    ] as const)('tocar na coluna enquanto ela se move e %s sem arrastar a encaixa na linha', async (_, endEvent) => {
      const user = userEvent.setup();
      render(<TimePicker value="14:30" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      const minutes = getColumn(/minutos/i);
      const track = minutes.firstElementChild as HTMLElement;

      // Roda de trackpad (delta pequeno) desloca a trilha sem trocar de linha
      fireEvent.wheel(minutes, { deltaY: 20 });
      expect(track.style.transform).toContain('- 20px');

      // O toque segura a coluna (cancela o encaixe da roda); soltar sem arrastar precisa encaixar
      fireEvent.pointerDown(minutes, { button: 0, pointerId: 1, clientY: 300 });
      fireEvent[endEvent](minutes, { pointerId: 1, clientY: 300 });
      // Depois do tempo em que a roda encaixaria sozinha
      await new Promise((resolve) => { setTimeout(resolve, 200); });
      expect(track.style.transform).toContain('- 0px');
      expect(minutes).toHaveAttribute('aria-valuenow', '30');
    });

    it('o Tab circula pelas colunas e botões sem sair da caixa', async () => {
      const user = userEvent.setup();
      render(<TimePicker value="14:30" />);
      await user.click(getInput());
      await screen.findByRole('dialog');
      within(getDialog()).getByRole('button', { name: 'Salvar' }).focus();
      await user.tab();
      expect(getColumn(/horas/i)).toHaveFocus();
      await user.tab({ shift: true });
      expect(within(getDialog()).getByRole('button', { name: 'Salvar' })).toHaveFocus();
    });
  });
});

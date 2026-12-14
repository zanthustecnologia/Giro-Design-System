import { TimePicker } from '@giro-ds/react';
import React, { useState } from 'react';

import type { TimePickerProps } from '@giro-ds/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/Time Picker',
  component: TimePicker,
  parameters: {
    docs: {
      description: {
        component:
          'O TimePicker escolhe hora e minuto em colunas que rolam. A caixa abre embaixo do campo de horário, onde também dá para digitar com a máscara hh:mm. Rolar escolhe, mas o campo só muda quando a pessoa toca em Salvar.',
      },
    },
  },
  argTypes: {
    locale: {
      control: { type: 'select' },
      options: ['pt-br', 'en-us'],
      description: "'pt-br' mostra 24 h; 'en-us' mostra 12 h com AM/PM. O value é sempre HH:mm (24 h).",
      table: { type: { summary: "'pt-br' | 'en-us'" }, defaultValue: { summary: 'pt-br' } },
    },
    label: { control: 'text', description: 'Label do campo' },
    helperText: { control: 'text', description: 'Texto de ajuda. Use para dizer a faixa permitida.' },
    required: { control: 'boolean', description: 'Se o campo é obrigatório' },
    disabled: { control: 'boolean', description: 'Desabilita o campo' },
    error: { control: 'boolean', description: 'Mostra o campo em estado de erro' },
    errorMessage: { control: 'text', description: 'Mensagem exibida quando error é true' },
    minTime: { control: 'text', description: 'Primeiro horário permitido (HH:mm)' },
    maxTime: { control: 'text', description: 'Último horário permitido (HH:mm)' },
    hourStep: { control: { type: 'number', min: 1, max: 12 }, description: 'Passo da coluna de horas' },
    minuteStep: { control: { type: 'number', min: 1, max: 30 }, description: 'Passo da coluna de minutos' },
    showPicker: {
      control: 'boolean',
      description: 'Define se a caixa pode ser aberta. Com false, o horário só é digitado.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
    pickerSide: {
      control: { type: 'select' },
      options: ['bottom', 'top', 'left', 'right'],
      description: 'Posição da caixa em relação ao campo',
      table: { defaultValue: { summary: 'bottom' } },
    },
    pickerAlign: {
      control: { type: 'select' },
      options: ['start', 'end'],
      description: 'Alinhamento da caixa em relação ao campo',
      table: { defaultValue: { summary: 'start' } },
    },
    scale: { control: { type: 'select' }, options: [1, 1.5, 2], description: 'Escala visual' },
  },
} satisfies Meta<typeof TimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const ControlledTemplate = (args: TimePickerProps) => {
  const [value, setValue] = useState<string | null>(args.value ?? null);
  return (
    <div style={{ minHeight: 520 }}>
      <TimePicker {...args} value={value} onChange={setValue} />
      <p style={{ fontFamily: 'monospace', fontSize: 12, marginTop: 16 }}>value: {JSON.stringify(value)}</p>
    </div>
  );
};

export const Default: Story = {
  render: ControlledTemplate,
  args: {
    label: 'Horário',
  },
};

export const ComFaixaEPasso: Story = {
  name: 'Com faixa e passo',
  render: ControlledTemplate,
  args: {
    label: 'Horário de retirada',
    helperText: 'Das 08:00 às 18:00',
    minTime: '08:00',
    maxTime: '18:00',
    minuteStep: 15,
  },
};

export const Preenchido: Story = {
  render: ControlledTemplate,
  args: {
    label: 'Retirada do pedido',
    value: '14:30',
  },
};

export const Ingles12h: Story = {
  name: 'Inglês (12 h)',
  render: ControlledTemplate,
  args: {
    locale: 'en-us',
    label: 'Pickup time',
    value: '15:12',
  },
};

export const SoDigitando: Story = {
  name: 'Só digitando',
  render: ControlledTemplate,
  args: {
    label: 'Hora da venda',
    showPicker: false,
  },
};

export const Estados: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <TimePicker label="Normal" />
      <TimePicker label="Preenchido" defaultValue="14:30" />
      <TimePicker label="Erro" error errorMessage="Horário inválido" defaultValue="10:00" />
      <TimePicker label="Desabilitado" disabled />
    </div>
  ),
};

export const LadoALado: Story = {
  name: 'Início e fim lado a lado',
  render: () => (
    <div style={{ display: 'flex', gap: 16, minHeight: 520 }}>
      <TimePicker label="Início do turno" style={{ width: 200 }} />
      <TimePicker label="Fim do turno" style={{ width: 200 }} />
    </div>
  ),
};

export const Escalas: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48, alignItems: 'flex-start' }}>
      <TimePicker label="Scale 1.0" defaultValue="09:00" scale={1} />
      <TimePicker label="Scale 1.5" defaultValue="09:00" scale={1.5} />
      <TimePicker label="Scale 2.0" defaultValue="09:00" scale={2} />
    </div>
  ),
};

import { Add16Filled, Add16Regular, Delete16Regular, Mail16Regular, Person16Regular, Warning16Regular } from '@fluentui/react-icons';
import { Button } from '@giro-ds/react';
import React from 'react';

import type { ButtonProps } from '@giro-ds/react';
import type { Meta, StoryFn, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'Botões são componentes interativos que acionam uma função, navegação ou mudança de estado na interface. Indicam ações principais e secundárias, ajudando usuários a decidir o que fazer em seguida.',
      },
    },
    controls: {
      sort: 'alpha',
    },
  },
  argTypes: {
    children: {
      control: { type: 'text' },
    },
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'text'],
    },
    size: {
      control: { type: 'select' },
      options: ['lg', 'sm'],
      description: 'Tamanho do componente.',
    },
    scale: {
      control: { type: 'select' },
      options: [1, 1.5, 2],
      description: 'Escala visual do componente.',
    },
    icon: {
      control: { type: 'select' },
      options: ['', 'add-filled', 'add-regular', 'person', 'mail', 'delete', 'warning'],
      mapping: {
        'add-filled': <Add16Filled />,
        'add-regular': <Add16Regular />,
        person: <Person16Regular />,
        mail: <Mail16Regular />,
        delete: <Delete16Regular />,
        warning: <Warning16Regular />,
      },
    },
    iconPosition: {
      control: { type: 'select' },
      options: ['left', 'right', 'both'],
    },
    iconOnly: {
      control: { type: 'boolean' },
      description: 'Exibe apenas o ícone, sem texto. **Requer obrigatoriamente a prop `icon`.**',
    },
    fullWidth: {
      control: { type: 'boolean' },
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Desabilita o componente.',
    },
    loading: {
      control: { type: 'boolean' },
      description: 'Exibe um indicador de carregamento.',
    },
    to: {
      control: { type: 'text' },
    },
    ariaLabel: {
      table: {
        disable: true,
      },
    },
    className: {
      table: {
        disable: true,
      },
    },
    onClick: {
      table: {
        disable: true,
      },
    },
    tooltipText: {
      control: { type: 'text' },
      description: 'Texto do tooltip. Quando informado, `tooltipSide` e `tooltipAlign` ficam disponíveis para posicionamento.',
    },
    tooltipSide: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Lado em que o tooltip será exibido. Requer `tooltipText`.',
      if: { arg: 'tooltipText', truthy: true },
    },
    tooltipAlign: {
      control: { type: 'select' },
      options: ['start', 'center', 'end'],
      description: 'Alinhamento do tooltip. Requer `tooltipText`.',
      if: { arg: 'tooltipText', truthy: true },
    },
  },
} as Meta<ButtonProps>;

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  render: (args: ButtonProps) => (
    <Button {...args} icon={args.iconOnly && !args.icon ? <Add16Filled /> : args.icon}>
      {args.children}
    </Button>
  ),
  args: {
    children: 'Button',
    type: 'button',
    variant: 'filled',
    size: 'lg',
  },
};

export const Variantes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px' }}>
      <Button variant="filled" size="lg">
        Filled Button
      </Button>
      <Button variant="outlined" size="lg">
        Outlined Button
      </Button>
      <Button variant="text" size="lg">
        Text Button
      </Button>
    </div>
  ),
};

export const Tamanhos: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px' }}>
      <Button
        variant="filled"
        size="lg"
        icon={<Add16Filled />}
      >
        Large Button
      </Button>
      <Button
        variant="filled"
        size="sm"
        icon={<Add16Filled />}
      >
        Small Button
      </Button>
    </div>
  ),
};

export const ComIcones: Story = {
  render: (args: ButtonProps) => (
    <div style={{ display: 'flex', gap: '24px' }}>
      <Button {...args} icon={<Add16Regular />} iconPosition="right">
        Button
      </Button>
      <Button {...args} icon={<Add16Regular />} iconPosition="left">
        Button
      </Button>
      <Button {...args} icon={<Add16Regular />} iconPosition="both">
        Button
      </Button>
    </div>
  ),
  args: {
    variant: 'filled',
    size: 'lg',
  },
};

export const ApenasIcone: Story = {
  render: (args: ButtonProps) => <Button {...args} />,
  args: {
    variant: 'filled',
    size: 'lg',
    iconOnly: true,
    icon: 'add-filled',
    ariaLabel: 'Add item',
    tooltipText: 'Adicionar item',
  },
};

/**
 * Estado `loading` nos casos que mudavam de tamanho ou desalinhavam: com ícone, variante `text`
 * e `iconOnly`. O botão mantém o tamanho do estado normal e o spinner fica centralizado.
 */
export const EmLoading: StoryFn<ButtonProps> = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '24px', alignItems: 'center' }}>
    <Button icon={<Add16Regular />} iconPosition="left">Com ícone</Button>
    <Button variant="text">Variante text</Button>
    <Button iconOnly icon={<Add16Regular />} ariaLabel="Adicionar" />
    <Button loading icon={<Add16Regular />} iconPosition="left">Com ícone</Button>
    <Button loading variant="text">Variante text</Button>
    <Button loading iconOnly icon={<Add16Regular />} ariaLabel="Adicionar" />
  </div>
);

export const Escalas: StoryFn<ButtonProps> = () => (
  <div style={{ display: 'flex', gap: '60px', alignItems: 'center' }}>
    <Button scale={1}>Scale 1.0</Button>
    <Button scale={1.5}>Scale 1.5</Button>
    <Button scale={2}>Scale 2.0</Button>
  </div>
);

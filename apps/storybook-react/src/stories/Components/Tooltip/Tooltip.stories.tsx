import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip, Avatar, Button } from '@giro-ds/react';
import { Person16Regular } from '@fluentui/react-icons';
type Story = StoryObj<typeof Tooltip>;

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    docs: {
      description: {
        component: 'O Tooltip exibe uma mensagem de texto ao passar o mouse sobre um elemento. É usado para fornecer informações complementares sem ocupar espaço permanente na interface.',
      },
    },
  },

  argTypes: {
    side: {
      control: 'select',
      options: ['top','bottom', 'left', 'right'],
      description: 'Lado em que o tooltip aparece em relação ao elemento'
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
      description: 'Alinhamento do tooltip ao longo do eixo perpendicular ao side'
    },
    text: {
      control: 'text',
      description: 'Texto a ser exibido no tooltip',
    },
    children: {
      control: false,
      description: 'Elemento que dispara o tooltip. Um único elemento que repassa `ref` e props (como `Button`) vira o próprio trigger e recebe o `aria-describedby`; texto, vários elementos ou um elemento `disabled` são envolvidos num `<span>`.',
    },
    sideOffset: {
      control: 'number',
      description: 'Distância em pixels entre o tooltip e o elemento',
      table: { defaultValue: { summary: '10' } },
    },
    alignOffset: {
      control: 'number',
      description: 'Deslocamento em pixels no eixo de alinhamento',
    },
    maxWidth: {
      control: 'number',
      description: 'Largura máxima em pixels. Com largura máxima o texto quebra linha. Tem precedência sobre `style.maxWidth`.',
    },
    disabled: {
      control: 'boolean',
      description: 'Quando `true`, a dica não abre e o filho não é descrito; o filho continua montado, sem perder o foco',
      table: { defaultValue: { summary: 'false' } },
    },
    disabledText: {
      control: 'text',
      description: 'Texto exibido no lugar de `text` quando `disabled` é `true`. Sem ele, o tooltip desabilitado não aparece',
    },
    open: {
      control: 'boolean',
      description: 'Estado de abertura controlado. Use junto com `onOpenChange`.',
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Estado de abertura inicial quando não controlado',
      table: { defaultValue: { summary: 'false' } },
    },
    onOpenChange: {
      action: 'onOpenChange',
      description: 'Chamado quando o estado de abertura muda',
    },
    delayDuration: {
      control: 'number',
      description: 'Tempo em milissegundos entre o hover e a abertura do tooltip',
      table: { defaultValue: { summary: '700' } },
    },
    disableHoverableContent: {
      control: 'boolean',
      description: 'Fecha o tooltip assim que o ponteiro sai do elemento, mesmo que vá para cima do tooltip',
      table: { defaultValue: { summary: 'false' } },
    },
    style: {
      control: 'object',
      description: 'Estilos inline do conteúdo, mesclados com o `maxWidth` calculado',
    },
    className: {
      control: 'text',
      description: 'Classe CSS do conteúdo do tooltip',
    },
  },
};

export default meta;

// Stories
export const Default: Story = {
  args: {
    text: 'Texto aqui',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Avatar icon={<Person16Regular />}/>
    </Tooltip>
  ),
};

export const ComBotao: Story = {
  args: {
    text: 'Clique no botão para realizar uma ação',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};
ComBotao.storyName = 'Com Botão';

export const PosicaoAbaixo: Story = {
  args: {
    text: 'Abaixo do elemento',
    side: 'bottom',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};
PosicaoAbaixo.storyName = 'Posição Abaixo';

export const PosicaoEsquerda: Story = {
  args: {
    text: 'À esquerda do elemento',
    side: 'left',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};
PosicaoEsquerda.storyName = 'Posição Esquerda';

export const PosicaoDireita: Story = {
  args: {
    text: 'À direita do elemento',
    side: 'right',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};
PosicaoDireita.storyName = 'Posição Direita';

export const TextoLongo: Story = {
  args: {
    text: 'Salva as alterações, gera uma nova versão do documento e envia para a aprovação do responsável pela área.',
    maxWidth: 240,
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};
TextoLongo.storyName = 'Texto longo com maxWidth';

const ControladoExample = (args: React.ComponentProps<typeof Tooltip>) => {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Tooltip
        {...args}
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          args.onOpenChange?.(next);
        }}
      >
        <Button>Hover me</Button>
      </Tooltip>
      <Button variant="outlined" onClick={() => setOpen((prev) => !prev)}>
        {open ? 'Fechar tooltip' : 'Abrir tooltip'}
      </Button>
    </div>
  );
};

export const Controlado: Story = {
  args: {
    text: 'Aberto pelo estado do componente pai',
  },
  render: (args) => <ControladoExample {...args} />,
};

export const Desabilitado: Story = {
  args: {
    text: 'Esta dica não aparece',
    disabled: true,
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};

export const DesabilitadoComTexto: Story = {
  args: {
    text: 'Salva as alterações',
    disabled: true,
    disabledText: 'Você não tem permissão para salvar',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button disabled={args.disabled}>Salvar</Button>
    </Tooltip>
  ),
};
DesabilitadoComTexto.storyName = 'Desabilitado com texto';

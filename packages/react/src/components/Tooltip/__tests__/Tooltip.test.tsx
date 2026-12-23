import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import ToggleButton from '../../ToggleButton';
import Tooltip from '../Tooltip';

/** Elemento visível do conteúdo (o `role="tooltip"` do Radix fica numa cópia visualmente oculta). */
const getContent = () => screen.getByTestId('tooltip-content');

describe('Tooltip', () => {
  it('mostra ao hover', async () => {
    render(
      <Tooltip text="Conteúdo do tooltip">
        <button>Trigger</button>
      </Tooltip>
    );

    const trigger = screen.getByText('Trigger');
    await userEvent.hover(trigger);
    expect(await screen.findByRole('tooltip')).toBeInTheDocument();
  });

  it('esconde assim que o ponteiro sai do trigger com disableHoverableContent', async () => {
    render(
      <Tooltip text="Conteúdo do tooltip" disableHoverableContent>
        <button>Trigger</button>
      </Tooltip>
    );

    const trigger = screen.getByText('Trigger');
    await userEvent.hover(trigger);
    expect(await screen.findByRole('tooltip')).toBeInTheDocument();

    await userEvent.unhover(trigger);
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });

  describe('Posicionamento', () => {
    it('usa side="bottom" e align="start" por padrão (mesmo valor documentado no JSDoc)', () => {
      render(
        <Tooltip text="Dica" defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent()).toHaveAttribute('data-side', 'bottom');
      expect(getContent()).toHaveAttribute('data-align', 'start');
    });

    it('aplica side e align customizados', () => {
      render(
        <Tooltip text="Dica" side="top" align="end" defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent()).toHaveAttribute('data-side', 'top');
      expect(getContent()).toHaveAttribute('data-align', 'end');
    });
  });

  describe('Estilo e atributos do conteúdo', () => {
    it('usa maxWidth "auto" quando a prop não é passada', () => {
      render(
        <Tooltip text="Dica" defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().style.maxWidth).toBe('auto');
    });

    it('aplica maxWidth em pixels', () => {
      render(
        <Tooltip text="Dica" maxWidth={200} defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().style.maxWidth).toBe('200px');
    });

    it('mescla style customizado sem descartar o maxWidth calculado', () => {
      render(
        <Tooltip
          text="Dica"
          maxWidth={200}
          style={{ color: 'red', maxWidth: '50px' }}
          defaultOpen
          data-testid="tooltip-content"
        >
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().style.color).toBe('red');
      expect(getContent().style.maxWidth).toBe('200px');
    });

    it('usa style.maxWidth quando a prop maxWidth não é passada', () => {
      render(
        <Tooltip text="Dica" style={{ maxWidth: '50px' }} defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().style.maxWidth).toBe('50px');
    });

    it('mescla className customizada', () => {
      render(
        <Tooltip text="Dica" className="minha-classe" defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().className).toContain('minha-classe');
    });

    it('mantém o texto em uma linha quando não há largura máxima', () => {
      render(
        <Tooltip text="Dica" defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().style.whiteSpace).toBe('');
    });

    it('quebra linha quando maxWidth é passado', () => {
      render(
        <Tooltip text="Dica" maxWidth={200} defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().style.whiteSpace).toBe('normal');
    });

    it('quebra linha quando style.maxWidth é passado', () => {
      render(
        <Tooltip text="Dica" style={{ maxWidth: '50px' }} defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().style.whiteSpace).toBe('normal');
    });

    it('respeita style.whiteSpace customizado junto com maxWidth', () => {
      render(
        <Tooltip text="Dica" maxWidth={200} style={{ whiteSpace: 'pre-line' }} defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent().style.whiteSpace).toBe('pre-line');
    });
  });

  describe('disabled', () => {
    it('não abre a dica', async () => {
      render(
        <Tooltip text="Dica" disabled>
          <button>Trigger</button>
        </Tooltip>
      );

      const button = screen.getByRole('button', { name: 'Trigger' });
      await userEvent.hover(button);
      await userEvent.tab();
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('ignora defaultOpen quando desabilitado', () => {
      render(
        <Tooltip text="Dica" disabled defaultOpen>
          <button>Trigger</button>
        </Tooltip>
      );

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('ignora open e não chama onOpenChange quando desabilitado', async () => {
      const onOpenChange = vi.fn();
      render(
        <Tooltip text="Dica" disabled open onOpenChange={onOpenChange}>
          <button>Trigger</button>
        </Tooltip>
      );

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      await userEvent.hover(screen.getByRole('button', { name: 'Trigger' }));
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('não descreve o children quando desabilitado', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip text="Dica" disabled asChild>
          <button>Trigger</button>
        </Tooltip>
      );

      await user.tab();
      expect(screen.getByRole('button', { name: 'Trigger' })).not.toHaveAccessibleDescription();
    });

    it.each([
      ['com <span> (padrão)', false],
      ['com asChild', true],
    ])('não remonta o children nem tira o foco ao ligar e desligar, %s', async (_mode, asChild) => {
      const user = userEvent.setup();
      const { rerender } = render(
        <Tooltip text="Dica" asChild={asChild}>
          <button>Trigger</button>
        </Tooltip>
      );
      const button = screen.getByRole('button', { name: 'Trigger' });
      await user.tab();
      expect(button).toHaveFocus();

      rerender(
        <Tooltip text="Dica" disabled asChild={asChild}>
          <button>Trigger</button>
        </Tooltip>
      );
      expect(screen.getByRole('button', { name: 'Trigger' })).toBe(button);
      expect(button).toHaveFocus();
      await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());

      rerender(
        <Tooltip text="Dica" asChild={asChild}>
          <button>Trigger</button>
        </Tooltip>
      );
      expect(screen.getByRole('button', { name: 'Trigger' })).toBe(button);
      expect(button).toHaveFocus();
    });

    it('não remonta o children quando o disabled do próprio filho muda', () => {
      const { rerender } = render(
        <Tooltip text="Dica">
          <button>Trigger</button>
        </Tooltip>
      );
      const button = screen.getByRole('button', { name: 'Trigger' });

      rerender(
        <Tooltip text="Dica">
          <button disabled>Trigger</button>
        </Tooltip>
      );

      expect(screen.getByRole('button', { name: 'Trigger' })).toBe(button);
    });

    it('não remonta o children que não repassa ref', () => {
      const mounts = vi.fn();
      const NoRefButton = ({ children }: { children: React.ReactNode }) => {
        React.useEffect(() => mounts(), []);
        return <button>{children}</button>;
      };

      render(
        <Tooltip text="Dica">
          <NoRefButton>Trigger</NoRefButton>
        </Tooltip>
      );

      expect(mounts).toHaveBeenCalledTimes(1);
    });

    it('não reabre sozinho ao reabilitar se estava aberto quando foi desabilitado', async () => {
      const user = userEvent.setup();
      const { rerender } = render(
        <Tooltip text="Dica">
          <button>Trigger</button>
        </Tooltip>
      );
      const button = screen.getByRole('button', { name: 'Trigger' });
      await user.hover(button);
      expect(await screen.findByRole('tooltip')).toBeInTheDocument();

      rerender(
        <Tooltip text="Dica" disabled>
          <button>Trigger</button>
        </Tooltip>
      );
      await user.unhover(button);
      rerender(
        <Tooltip text="Dica">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('volta a abrir pelo hover depois de reabilitado', async () => {
      const user = userEvent.setup();
      const { rerender } = render(
        <Tooltip text="Dica" disabled>
          <button>Trigger</button>
        </Tooltip>
      );
      rerender(
        <Tooltip text="Dica">
          <button>Trigger</button>
        </Tooltip>
      );
      await user.hover(screen.getByRole('button', { name: 'Trigger' }));
      expect(await screen.findByRole('tooltip')).toHaveTextContent('Dica');
    });
  });

  describe('Acessibilidade e trigger', () => {
    it('por padrão envolve o filho num <span>', () => {
      render(
        <Tooltip text="Dica">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(screen.getByRole('button').parentElement?.tagName).toBe('SPAN');
    });

    it('com asChild, descreve o elemento focado com o texto do tooltip', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip text="Dica" asChild>
          <button>Trigger</button>
        </Tooltip>
      );

      await user.tab();
      const button = screen.getByRole('button', { name: 'Trigger' });
      expect(button).toHaveFocus();
      await waitFor(() => expect(button).toHaveAccessibleDescription('Dica'));
    });

    it('com asChild, usa o filho como trigger, sem <span> de wrapper', () => {
      const { container } = render(
        <Tooltip text="Dica" asChild>
          <button>Trigger</button>
        </Tooltip>
      );

      expect(screen.getByRole('button').parentElement).toBe(container);
    });

    it('com asChild, usa o filho como trigger quando ele repassa ref e props', async () => {
      const user = userEvent.setup();
      const ForwardingButton = React.forwardRef<HTMLButtonElement, React.ComponentProps<'button'>>(
        (props, ref) => <button ref={ref} {...props} />
      );
      render(
        <Tooltip text="Dica" asChild>
          <ForwardingButton>Trigger</ForwardingButton>
        </Tooltip>
      );

      await user.tab();
      const button = screen.getByRole('button');
      await waitFor(() => expect(button).toHaveAccessibleDescription('Dica'));
    });

    it('com asChild, não repassa o próprio data-state ao filho', async () => {
      // Como o Toggle do Radix: define data-state e depois espalha as props recebidas
      const StatefulButton = React.forwardRef<HTMLButtonElement, React.ComponentProps<'button'>>(
        (props, ref) => <button data-state="on" {...props} ref={ref} />
      );
      render(
        <Tooltip text="Dica" asChild>
          <StatefulButton>Trigger</StatefulButton>
        </Tooltip>
      );
      const button = screen.getByRole('button');

      await userEvent.hover(button);

      expect(await screen.findByRole('tooltip')).toBeInTheDocument();
      expect(button).toHaveAttribute('data-state', 'on');
    });

    it('mantém data-state="on" no ToggleButton pressionado com tooltipText', async () => {
      render(<ToggleButton label="Negrito" pressed tooltipText="Dica" />);
      const toggle = screen.getByRole('button', { name: 'Negrito' });

      await userEvent.hover(toggle);

      expect(await screen.findByRole('tooltip')).toBeInTheDocument();
      expect(toggle).toHaveAttribute('data-state', 'on');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });

    it('abre a dica num filho que repassa ref mas não repassa props', async () => {
      const RefOnlyButton = React.forwardRef<HTMLButtonElement, { children: React.ReactNode }>(
        ({ children }, ref) => <button ref={ref}>{children}</button>
      );
      render(
        <Tooltip text="Dica">
          <RefOnlyButton>Trigger</RefOnlyButton>
        </Tooltip>
      );

      await userEvent.hover(screen.getByRole('button'));

      expect(await screen.findByRole('tooltip')).toBeInTheDocument();
    });

    it('envolve num <span> o filho que não repassa ref, e o tooltip continua abrindo', async () => {
      const NoRefButton = ({ children }: { children: React.ReactNode }) => <button>{children}</button>;
      render(
        <Tooltip text="Dica">
          <NoRefButton>Trigger</NoRefButton>
        </Tooltip>
      );

      const button = screen.getByRole('button');
      expect(button.parentElement?.tagName).toBe('SPAN');

      await userEvent.hover(button);
      expect(await screen.findByRole('tooltip')).toBeInTheDocument();
    });

    it('envolve texto solto num <span>', async () => {
      render(<Tooltip text="Dica">Texto</Tooltip>);

      const trigger = screen.getByText('Texto');
      expect(trigger.tagName).toBe('SPAN');

      await userEvent.hover(trigger);
      expect(await screen.findByRole('tooltip')).toBeInTheDocument();
    });

    it('envolve num <span> um filho disabled, para o hover continuar abrindo o tooltip', () => {
      render(
        <Tooltip text="Dica">
          <button disabled>Trigger</button>
        </Tooltip>
      );

      expect(screen.getByRole('button').parentElement?.tagName).toBe('SPAN');
    });
  });

  describe('Controle de abertura', () => {
    it('abre inicialmente com defaultOpen', () => {
      render(
        <Tooltip text="Dica" defaultOpen>
          <button>Trigger</button>
        </Tooltip>
      );

      expect(screen.getByRole('tooltip')).toHaveTextContent('Dica');
    });

    it('respeita open controlado', () => {
      const { rerender } = render(
        <Tooltip text="Dica" open={false}>
          <button>Trigger</button>
        </Tooltip>
      );
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

      rerender(
        <Tooltip text="Dica" open>
          <button>Trigger</button>
        </Tooltip>
      );
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });

    it('chama onOpenChange ao abrir por hover', async () => {
      const onOpenChange = vi.fn();
      render(
        <Tooltip text="Dica" onOpenChange={onOpenChange}>
          <button>Trigger</button>
        </Tooltip>
      );

      await userEvent.hover(screen.getByText('Trigger'));
      await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(true));
    });
  });

  describe('Teclado', () => {
    it('abre ao focar o trigger via Tab e fecha com Escape', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip text="Dica">
          <button>Trigger</button>
        </Tooltip>
      );

      await user.tab();
      expect(await screen.findByRole('tooltip')).toBeInTheDocument();

      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
    });
  });
});

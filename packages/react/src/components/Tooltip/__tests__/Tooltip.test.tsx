import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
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

    it('não repassa disabled como atributo DOM do conteúdo', () => {
      render(
        <Tooltip text="Dica" disabled defaultOpen data-testid="tooltip-content">
          <button>Trigger</button>
        </Tooltip>
      );

      expect(getContent()).not.toHaveAttribute('disabled');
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

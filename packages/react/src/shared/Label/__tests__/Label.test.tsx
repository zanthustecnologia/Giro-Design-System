import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';

import LabelComponent from '../index';

describe('Label', () => {
  it('abre o tooltip ao hover quando habilitado', async () => {
    render(
      <LabelComponent htmlFor="campo" tooltip tooltipText="Dica do campo">
        Nome
      </LabelComponent>
    );

    await userEvent.hover(screen.getByText('Nome'));
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Dica do campo');
  });

  it('não abre o tooltip quando desativado, mas mantém o ícone de informação', async () => {
    const { container } = render(
      <LabelComponent htmlFor="campo" tooltip tooltipText="Dica do campo" disabled>
        Nome
      </LabelComponent>
    );

    await userEvent.hover(screen.getByText('Nome'));
    // Espera além do delay padrão de abertura do Radix (700ms) antes de afirmar que não abriu
    await expect(screen.findByRole('tooltip', {}, { timeout: 1000 })).rejects.toThrow();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('mostra o tooltipDisabledText quando desativado', async () => {
    render(
      <LabelComponent
        htmlFor="campo"
        tooltip
        tooltipText="Dica do campo"
        tooltipDisabledText="Campo bloqueado"
        disabled
      >
        Nome
      </LabelComponent>
    );

    await userEvent.hover(screen.getByText('Nome'));
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Campo bloqueado');
  });
});

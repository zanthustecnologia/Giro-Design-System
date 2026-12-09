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

  it('abre o tooltip ao hover mesmo quando desativado (ex.: explicar por que o campo está desabilitado)', async () => {
    const { container } = render(
      <LabelComponent htmlFor="campo" tooltip tooltipText="Disponível após selecionar o estado" disabled>
        Nome
      </LabelComponent>
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
    await userEvent.hover(screen.getByText('Nome'));
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Disponível após selecionar o estado');
  });
});

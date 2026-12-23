import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { describe, it, expect } from 'vitest';

import ToggleButton from '../ToggleButton';

// Sem mocks: ToggleButton com o Tooltip e o Radix reais

const items = [
  { value: 'bold', label: 'Negrito' },
  { value: 'italic', label: 'Itálico' },
  { value: 'underline', label: 'Sublinhado' },
];

// Força o hover mesmo em elementos desabilitados, para conferir que a dica não abre
const setupUser = () => userEvent.setup({ pointerEventsCheck: 0 });

// A dica abre 700 ms depois do hover (padrão do Radix): espera passar esse tempo antes
// de afirmar que ela não abriu
const waitPastOpenDelay = () => new Promise((resolve) => setTimeout(resolve, 800));

describe('ToggleButton com Tooltip', () => {
  describe('modo simple', () => {
    it('abre a dica no hover e descreve o toggle', async () => {
      const user = setupUser();
      render(<ToggleButton label="Negrito" tooltipText="Dica" />);
      const toggle = screen.getByRole('button', { name: 'Negrito' });

      await user.hover(toggle);

      expect(await screen.findByRole('tooltip')).toHaveTextContent('Dica');
      expect(toggle).toHaveAccessibleDescription('Dica');
    });

    it('não abre a dica quando está desabilitado', async () => {
      const user = setupUser();
      render(<ToggleButton label="Negrito" tooltipText="Dica" disabled />);
      const toggle = screen.getByRole('button', { name: 'Negrito' });

      await user.hover(toggle);
      await waitPastOpenDelay();

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      expect(toggle).not.toHaveAccessibleDescription();
    });

    it('mantém data-state="on" quando pressionado com tooltipText', async () => {
      const user = setupUser();
      render(<ToggleButton label="Negrito" pressed tooltipText="Dica" />);
      const toggle = screen.getByRole('button', { name: 'Negrito' });

      await user.hover(toggle);

      expect(await screen.findByRole('tooltip')).toBeInTheDocument();
      expect(toggle).toHaveAttribute('data-state', 'on');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });

    it('não renderiza dica sem tooltipText', async () => {
      const user = setupUser();
      render(<ToggleButton label="Negrito" />);

      await user.hover(screen.getByRole('button', { name: 'Negrito' }));
      await waitPastOpenDelay();

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  describe('modo combined', () => {
    it('abre a dica do grupo no hover', async () => {
      const user = setupUser();
      render(<ToggleButton mode="combined" items={items} tooltipText="Dica do grupo" />);

      await user.hover(screen.getByRole('radiogroup'));

      expect(await screen.findByRole('tooltip')).toHaveTextContent('Dica do grupo');
    });

    it('não abre a dica quando o grupo está desabilitado', async () => {
      const user = setupUser();
      render(<ToggleButton mode="combined" items={items} tooltipText="Dica do grupo" disabled />);

      await user.hover(screen.getByRole('radiogroup'));
      await waitPastOpenDelay();

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('abre a dica do grupo quando só um item está desabilitado', async () => {
      const user = setupUser();
      render(
        <ToggleButton
          mode="combined"
          items={items.map((item, i) => (i === 0 ? { ...item, disabled: true } : item))}
          tooltipText="Dica do grupo"
        />,
      );

      await user.hover(screen.getByRole('radiogroup'));

      expect(await screen.findByRole('tooltip')).toHaveTextContent('Dica do grupo');
    });
  });
});

import { render, screen } from '@testing-library/react';
import Keyboard from 'react-simple-keyboard';
import { describe, expect, it } from 'vitest';

import { KEY_ARIA_LABELS, LAYOUT_DISPLAY, SPACER_KEY, getKeyButtonAttributes } from '../IconDisplay';

/**
 * Sem mock: garante que os atributos gerados são aplicados pela biblioteca real,
 * que renderiza as teclas como <div>.
 */
const renderKeyboard = (row: string) => {
  const layout = { default: [row] };
  return render(
    <Keyboard
      layout={layout}
      display={LAYOUT_DISPLAY.default}
      buttonAttributes={getKeyButtonAttributes(layout)}
    />
  );
};

describe('IconDisplay — buttonAttributes com react-simple-keyboard real', () => {
  it.each(['{shift}', '{bksp}', '{space}', '{enter}', '{capslock}', '{shiftactivated}'])(
    'deve expor a tecla %s como botão com nome acessível',
    (key) => {
      renderKeyboard(`{shift} {bksp} {space} {enter} {capslock} {shiftactivated}`);
      expect(screen.getByRole('button', { name: KEY_ARIA_LABELS[key] })).toBeInTheDocument();
    }
  );

  it('deve expor teclas de texto como botão com nome pelo conteúdo', () => {
    renderKeyboard('q w e');
    expect(screen.getByRole('button', { name: 'q' })).toBeInTheDocument();
  });

  it('não deve tornar as teclas focáveis', () => {
    renderKeyboard('{shift} q');
    screen.getAllByRole('button').forEach((key) => {
      expect(key.tagName).toBe('DIV');
      expect(key).not.toHaveAttribute('tabindex');
    });
  });

  it('deve esconder o espaçador {//} da árvore de acessibilidade', () => {
    const { container } = renderKeyboard(`${SPACER_KEY} q ${SPACER_KEY}`);
    const spacers = container.querySelectorAll(`[data-skbtn="${SPACER_KEY}"]`);

    expect(spacers).toHaveLength(2);
    spacers.forEach((spacer) => {
      expect(spacer).toHaveAttribute('aria-hidden', 'true');
      expect(spacer).not.toHaveAttribute('role');
    });
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });
});

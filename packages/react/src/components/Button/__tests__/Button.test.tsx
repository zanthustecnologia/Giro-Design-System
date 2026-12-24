import { act, render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Button from '../Button';

describe('Button', () => {
  describe('Renderização básica', () => {
    it('deve renderizar o botão com texto', () => {
      render(<Button>Clique aqui</Button>);
      expect(screen.getByRole('button', { name: /clique aqui/i })).toBeInTheDocument();
    });

    it('deve renderizar como elemento button por padrão', () => {
      render(<Button>Botão padrão</Button>);
      const button = screen.getByRole('button');
      expect(button.tagName).toBe('BUTTON');
    });

    it('deve renderizar com ID customizado', () => {
      render(<Button id="custom-id">Botão</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('id', 'custom-id');
    });

    it('deve gerar um ID automático quando não fornecido', () => {
      render(<Button>Botão</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('id');
      expect(button.getAttribute('id')).toBeTruthy();
    });

    it('deve aplicar className customizada', () => {
      render(<Button className="custom-class">Botão</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });
  });

  describe('Variantes', () => {
    it('deve renderizar variante filled por padrão', () => {
      const { container } = render(<Button>Botão</Button>);
      const button = container.querySelector('[class*="button-filled"]');
      expect(button).toBeInTheDocument();
    });

    it('deve renderizar variante outlined', () => {
      const { container } = render(<Button variant="outlined">Botão</Button>);
      const button = container.querySelector('[class*="button-outlined"]');
      expect(button).toBeInTheDocument();
    });

    it('deve renderizar variante text', () => {
      const { container } = render(<Button variant="text">Botão</Button>);
      const button = container.querySelector('[class*="button-text"]');
      expect(button).toBeInTheDocument();
    });
  });

  describe('Tamanhos', () => {
    it('deve renderizar tamanho lg por padrão', () => {
      const { container } = render(<Button>Botão</Button>);
      const button = container.querySelector('[class*="button-lg"]');
      expect(button).toBeInTheDocument();
    });

    it('deve renderizar tamanho sm', () => {
      const { container } = render(<Button size="sm">Botão</Button>);
      const button = container.querySelector('[class*="button-sm"]');
      expect(button).toBeInTheDocument();
    });
  });

  describe('Escala', () => {
    it('deve aplicar escala 1.0 por padrão', () => {
      const { container } = render(<Button>Botão</Button>);
      const button = container.querySelector('button, a');
      expect(button).toHaveAttribute('style', expect.stringContaining('--giro-scale: 1'));
    });

    it('deve aplicar escala 1.5 quando informado', () => {
      const { container } = render(<Button scale={1.5}>Botão</Button>);
      const button = container.querySelector('button, a');
      expect(button).toHaveAttribute('style', expect.stringContaining('--giro-scale: 1.5'));
    });

    it('deve aplicar escala 2.0 quando informado', () => {
      const { container } = render(<Button scale={2}>Botão</Button>);
      const button = container.querySelector('button, a');
      expect(button).toHaveAttribute('style', expect.stringContaining('--giro-scale: 2'));
    });
  });

  describe('Tipos de botão', () => {
    it('deve ter type="button" por padrão', () => {
      render(<Button>Botão</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
    });

    it('deve aceitar type="submit"', () => {
      render(<Button type="submit">Enviar</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
    });

    it('deve aceitar type="reset"', () => {
      render(<Button type="reset">Resetar</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'reset');
    });
  });

  describe('Estado disabled', () => {
    it('deve renderizar botão desabilitado', () => {
      render(<Button disabled>Botão</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('aria-disabled', 'true');
    });

    it('deve ter tabIndex -1 quando desabilitado', () => {
      render(<Button disabled>Botão</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('tabIndex', '-1');
    });

    it('deve ter tabIndex 0 quando habilitado', () => {
      render(<Button>Botão</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('tabIndex', '0');
    });

    it('não deve chamar onClick quando desabilitado', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<Button disabled onClick={handleClick}>Botão</Button>);
      
      await user.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Eventos de click', () => {
    it('deve chamar onClick quando clicado', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Botão</Button>);
      
      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('deve passar o evento para o handler onClick', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Botão</Button>);
      
      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
    });
  });

  describe('Ícones', () => {
    const TestIcon = () => <svg data-testid="test-icon" />;

    it('deve renderizar ícone à esquerda por padrão', () => {
      render(<Button icon={<TestIcon />}>Botão</Button>);
      expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    });

    it('deve renderizar ícone à esquerda quando iconPosition="left"', () => {
      const { container } = render(
        <Button icon={<TestIcon />} iconPosition="left">Botão</Button>
      );
      const iconSpan = container.querySelector('[class*="buttonIconLeft"]');
      expect(iconSpan).toBeInTheDocument();
      expect(iconSpan).toContainElement(screen.getByTestId('test-icon'));
    });

    it('deve renderizar ícone à direita quando iconPosition="right"', () => {
      const { container } = render(
        <Button icon={<TestIcon />} iconPosition="right">Botão</Button>
      );
      const iconSpan = container.querySelector('[class*="buttonIconRight"]');
      expect(iconSpan).toBeInTheDocument();
      expect(iconSpan).toContainElement(screen.getByTestId('test-icon'));
    });

    it('deve renderizar ícones em ambos os lados quando iconPosition="both"', () => {
      const { container } = render(
        <Button icon={<TestIcon />} iconPosition="both">Botão</Button>
      );
      const iconLeft = container.querySelector('[class*="buttonIconLeft"]');
      const iconRight = container.querySelector('[class*="buttonIconRight"]');
      
      expect(iconLeft).toBeInTheDocument();
      expect(iconRight).toBeInTheDocument();
    });

    it('deve ter aria-hidden nos ícones', () => {
      const { container } = render(
        <Button icon={<TestIcon />}>Botão</Button>
      );
      const iconSpan = container.querySelector('[class*="buttonIconLeft"]');
      expect(iconSpan).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('Botão icon-only', () => {
    const TestIcon = () => <svg data-testid="test-icon" />;

    it('deve renderizar botão icon-only', () => {
      const { container } = render(
        <Button iconOnly icon={<TestIcon />} ariaLabel="Ação" />
      );
      const iconOnlySpan = container.querySelector('[class*="buttonIconOnly"]');
      expect(iconOnlySpan).toBeInTheDocument();
    });

    it('deve ter ariaLabel quando iconOnly', () => {
      const TestIcon = () => <svg data-testid="test-icon" />;
      render(<Button iconOnly icon={<TestIcon />} ariaLabel="Deletar" />);
      expect(screen.getByLabelText('Deletar')).toBeInTheDocument();
    });

    it('deve emitir aviso quando iconOnly sem ariaLabel ou tooltipText fornecido', () => {
      const TestIcon = () => <svg data-testid="test-icon" />;
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      render(<Button iconOnly icon={<TestIcon />} />);
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('[Button]'));
      const button = screen.getByRole('button');
      expect(button.getAttribute('aria-label')).toBeNull();
      warnSpy.mockRestore();
    });

    it('deve usar tooltipText como aria-label quando iconOnly sem ariaLabel', () => {
      const TestIcon = () => <svg data-testid="test-icon" />;
      render(<Button iconOnly icon={<TestIcon />} tooltipText="Adicionar item" />);
      expect(screen.getByLabelText('Adicionar item')).toBeInTheDocument();
    });

    it('deve emitir console.error quando iconOnly sem icon fornecido', () => {
      const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      // @ts-expect-error — testando uso inválido intencionalmente
      render(<Button iconOnly ariaLabel="Ação" />);
      expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('[Button]'));
      errorSpy.mockRestore();
    });
  });

  describe('Estado de loading', () => {
    it('deve renderizar spinner quando loading', () => {
      const { container } = render(<Button loading>Botão</Button>);
      const loadingSpan = container.querySelector('[class*="buttonLoading"]');
      expect(loadingSpan).toBeInTheDocument();
    });

    it('deve ocultar conteúdo apenas visualmente quando loading', () => {
      const { container } = render(<Button loading>Clique aqui</Button>);
      const hiddenContent = container.querySelector('[class*="buttonContentHidden"]');

      expect(hiddenContent).toBeInTheDocument();
      expect(hiddenContent).not.toHaveAttribute('aria-hidden');
    });

    it('deve manter o nome acessível durante loading', () => {
      render(<Button loading>Salvar</Button>);

      expect(screen.getByRole('button', { name: 'Salvar' })).toHaveAttribute('aria-busy', 'true');
    });

    it('deve manter ícones fora do nome acessível durante loading', () => {
      // O <title> entraria no nome ("Ícone Salvar Ícone") se o ícone não estivesse oculto
      const TestIcon = () => <svg><title>Ícone</title></svg>;

      render(<Button loading icon={<TestIcon />} iconPosition="both">Salvar</Button>);

      expect(screen.getByRole('button', { name: 'Salvar' })).toBeInTheDocument();
    });

    it('deve manter o botão focável e com foco ao entrar em loading', () => {
      const { rerender } = render(<Button>Salvar</Button>);
      const button = screen.getByRole('button', { name: 'Salvar' });
      button.focus();

      rerender(<Button loading>Salvar</Button>);

      // No navegador, um <button disabled> perde o foco; o jsdom não reproduz
      // isso, então a garantia real é o botão não ficar disabled.
      expect(button).not.toBeDisabled();
      expect(button).toHaveFocus();
    });

    it('não deve submeter o formulário com Enter num campo quando type="submit" está em loading', async () => {
      const user = userEvent.setup();
      const handleSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
      render(
        <form onSubmit={handleSubmit}>
          <input aria-label="Nome" />
          <Button type="submit" loading>Enviar</Button>
        </form>
      );

      await user.type(screen.getByLabelText('Nome'), 'Ana{Enter}');

      expect(handleSubmit).not.toHaveBeenCalled();
    });

    it('não deve submeter o formulário com Enter ou Espaço no botão em loading', async () => {
      const user = userEvent.setup();
      const handleSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
      render(
        <form onSubmit={handleSubmit}>
          <Button type="submit" loading>Enviar</Button>
        </form>
      );
      screen.getByRole('button', { name: 'Enviar' }).focus();

      await user.keyboard('{Enter}');
      await user.keyboard(' ');

      expect(handleSubmit).not.toHaveBeenCalled();
    });

    it('deve submeter o formulário com Enter num campo quando não está em loading', async () => {
      const user = userEvent.setup();
      const handleSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
      render(
        <form onSubmit={handleSubmit}>
          <input aria-label="Nome" />
          <Button type="submit">Enviar</Button>
        </form>
      );

      await user.type(screen.getByLabelText('Nome'), 'Ana{Enter}');

      expect(handleSubmit).toHaveBeenCalledTimes(1);
    });

    it('deve submeter o formulário quando type="submit" não está em loading', () => {
      const handleSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
      render(
        <form onSubmit={handleSubmit}>
          <Button type="submit">Enviar</Button>
        </form>
      );

      fireEvent.click(screen.getByRole('button', { name: 'Enviar' }));

      expect(handleSubmit).toHaveBeenCalledTimes(1);
    });

    it('deve ter spinner dentro de span de loading', () => {
      const { container } = render(<Button loading>Botão</Button>);
      const loadingSpan = container.querySelector('[class*="buttonLoading"]');
      expect(loadingSpan).toBeInTheDocument();
      const spinner = loadingSpan?.querySelector('svg');
      expect(spinner).toBeInTheDocument();
    });
  });

  describe('Full width', () => {
    it('deve renderizar com full width', () => {
      const { container } = render(<Button fullWidth>Botão</Button>);
      const button = container.querySelector('[class*="buttonFullWidth"]');
      expect(button).toBeInTheDocument();
    });
  });

  describe('Renderização como link (href)', () => {
    it('deve renderizar como <a> quando href é fornecido', () => {
      render(<Button href="/home">Link</Button>);
      const link = screen.getByRole('link');
      expect(link.tagName).toBe('A');
      expect(link).toHaveAttribute('href', '/home');
    });

    it('deve abrir em nova aba quando external=true', () => {
      render(<Button href="/external" external>Link externo</Button>);
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('deve usar target customizado', () => {
      render(<Button href="/home" target="_parent">Link</Button>);
      expect(screen.getByRole('link')).toHaveAttribute('target', '_parent');
    });

    it('deve usar rel customizado', () => {
      render(<Button href="/home" rel="noreferrer">Link</Button>);
      expect(screen.getByRole('link')).toHaveAttribute('rel', 'noreferrer');
    });

    it('n\u00e3o deve ter href quando desabilitado', () => {
      render(<Button href="/home" disabled>Link</Button>);
      const link = screen.getByRole('link');
      expect(link).not.toHaveAttribute('href');
    });

    it('deve prevenir navegação quando link disabled é clicado', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<Button href="/home" disabled onClick={handleClick}>Link</Button>);
      
      const link = screen.getByRole('link');
      await user.click(link);
      
      // O onClick não deve ser chamado quando disabled
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Renderização como link (to)', () => {
    it('deve renderizar como <a> quando to é fornecido', () => {
      render(<Button to="/about">Link</Button>);
      const link = screen.getByRole('link');
      expect(link.tagName).toBe('A');
      expect(link).toHaveAttribute('href', '/about');
    });

    it('n\u00e3o deve ter href quando to e disabled', () => {
      render(<Button to="/about" disabled>Link</Button>);
      const anchor = screen.getByText('Link');
      expect(anchor.tagName).toBe('A');
      expect(anchor).not.toHaveAttribute('href');
    });
  });

  describe('Componente customizado (as)', () => {
    it('deve renderizar com elemento customizado', () => {
      const CustomComponent = ({ children, ...props }: any) => (
        <div data-custom="true" {...props}>{children}</div>
      );
      
      const { container } = render(
        <Button as={CustomComponent}>Custom</Button>
      );
      
      const customElement = container.querySelector('[data-custom="true"]');
      expect(customElement).toBeInTheDocument();
      expect(customElement?.textContent).toBe('Custom');
    });
  });

  describe('Props adicionais', () => {
    it('deve passar props adicionais para o elemento', () => {
      render(<Button data-testid="my-button" data-custom="value">Botão</Button>);
      const button = screen.getByTestId('my-button');
      expect(button).toHaveAttribute('data-custom', 'value');
    });
  });

  describe('Ref forwarding', () => {
    it('deve forwardar ref corretamente', () => {
      const ref = vi.fn();
      render(<Button ref={ref}>Botão</Button>);
      expect(ref).toHaveBeenCalled();
      expect(ref.mock.calls[0][0]).toBeInstanceOf(HTMLButtonElement);
    });
  });

  describe('AriaLabel', () => {
    it('deve usar ariaLabel customizada', () => {
      render(<Button ariaLabel="Custom label">Botão</Button>);
      expect(screen.getByLabelText('Custom label')).toBeInTheDocument();
    });

    it('não deve definir aria-label quando children é string (texto visível já é o nome acessível)', () => {
      render(<Button>Texto do botão</Button>);
      expect(screen.getByRole('button').getAttribute('aria-label')).toBeNull();
    });

    it('não deve ter aria-label quando children não é string e sem ariaLabel', () => {
      render(<Button><span>Conteúdo complexo</span></Button>);
      const button = screen.getByRole('button');
      expect(button.getAttribute('aria-label')).toBeNull();
    });
  });

  describe('Conteúdo do children', () => {
    it('deve renderizar children complexos', () => {
      render(
        <Button>
          <span>Texto</span>
          <strong>Negrito</strong>
        </Button>
      );
      expect(screen.getByText('Texto')).toBeInTheDocument();
      expect(screen.getByText('Negrito')).toBeInTheDocument();
    });

    it('deve detectar quando não há conteúdo', () => {
      const { container } = render(
        <Button icon={<svg data-testid="icon" />} />
      );
      const button = container.querySelector('[class*="buttonNoContent"]');
      expect(button).toBeInTheDocument();
    });
  });

  describe('Loading com ícones', () => {
    const TestIcon = () => <svg data-testid="loading-icon" />;

    it('deve renderizar spinner e manter ícone esquerdo durante loading', () => {
      const { container } = render(
        <Button loading icon={<TestIcon />} iconPosition="left">
          Carregando
        </Button>
      );
      const hiddenContent = container.querySelector('[class*="buttonContentHidden"]');
      expect(hiddenContent).toBeInTheDocument();
      const iconLeft = hiddenContent?.querySelector('[class*="buttonIconLeft"]');
      expect(iconLeft).toBeInTheDocument();
      const spinner = container.querySelector('[class*="buttonLoadingSpinner"]');
      expect(spinner).toBeInTheDocument();
    });

    it('deve renderizar spinner e manter ícone direito durante loading', () => {
      const { container } = render(
        <Button loading icon={<TestIcon />} iconPosition="right">
          Carregando
        </Button>
      );
      const hiddenContent = container.querySelector('[class*="buttonContentHidden"]');
      expect(hiddenContent).toBeInTheDocument();
      const iconRight = hiddenContent?.querySelector('[class*="buttonIconRight"]');
      expect(iconRight).toBeInTheDocument();
      const spinner = container.querySelector('[class*="buttonLoadingSpinner"]');
      expect(spinner).toBeInTheDocument();
    });

    it('deve renderizar spinner e manter ícones em ambos os lados durante loading', () => {
      const { container } = render(
        <Button loading icon={<TestIcon />} iconPosition="both">
          Carregando
        </Button>
      );
      const hiddenContent = container.querySelector('[class*="buttonContentHidden"]');
      expect(hiddenContent).toBeInTheDocument();
      const iconLeft = hiddenContent?.querySelector('[class*="buttonIconLeft"]');
      const iconRight = hiddenContent?.querySelector('[class*="buttonIconRight"]');
      expect(iconLeft).toBeInTheDocument();
      expect(iconRight).toBeInTheDocument();
      const spinner = container.querySelector('[class*="buttonLoadingSpinner"]');
      expect(spinner).toBeInTheDocument();
    });

    it('deve renderizar apenas spinner quando iconOnly com loading', () => {
      const { container } = render(
        <Button iconOnly loading icon={<TestIcon />} ariaLabel="Carregando" />
      );
      const spinner = container.querySelector('[class*="buttonLoadingSpinner"]');
      expect(spinner).toBeInTheDocument();
      const hiddenContent = container.querySelector('[class*="buttonContentHidden"]');
      expect(hiddenContent).not.toBeInTheDocument();
    });
  });

  describe('Click prevenido durante loading', () => {
    it('não deve chamar onClick quando em loading', () => {
      const handleClick = vi.fn();
      render(<Button loading onClick={handleClick}>Botão</Button>);

      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('deve ter tabIndex -1 quando em loading', () => {
      render(<Button loading>Botão</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('tabIndex', '-1');
    });

    it('deve ter aria-busy="true" quando em loading', () => {
      render(<Button loading>Botão</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    });
  });

  describe('Renderização com as + to (roteador customizado)', () => {
    it('deve renderizar com componente customizado e prop to', () => {
      const CustomLink = ({ children, to, ...props }: any) => (
        <a data-custom-link="true" href={to} {...props}>{children}</a>
      );
      const { container } = render(
        <Button as={CustomLink} to="/dashboard">Dashboard</Button>
      );
      const link = container.querySelector('[data-custom-link="true"]');
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/dashboard');
    });

    it('não deve passar to quando disabled com componente customizado', () => {
      const CustomLink = ({ children, to, ...props }: any) => (
        <a data-custom-link="true" href={to} {...props}>{children}</a>
      );
      const { container } = render(
        <Button as={CustomLink} to="/dashboard" disabled>Dashboard</Button>
      );
      const link = container.querySelector('[data-custom-link="true"]');
      expect(link).toBeInTheDocument();
      expect(link).not.toHaveAttribute('href');
    });
  });

  describe('Tooltip wrapper', () => {
    const TestIcon = () => <svg data-testid="tooltip-icon" />;

    it('deve envolver botão icon-only com Tooltip quando tooltipText é fornecido', async () => {
      const user = userEvent.setup();
      render(
        <Button iconOnly icon={<TestIcon />} tooltipText="Ajuda" ariaLabel="Ajuda" />
      );

      await user.hover(screen.getByRole('button', { name: 'Ajuda' }));

      expect(await screen.findByRole('tooltip')).toBeInTheDocument();
      expect(screen.getByTestId('tooltip-icon')).toBeInTheDocument();
    });

    it('não abre o tooltip nem descreve o botão quando está em loading', async () => {
      // pointerEventsCheck: 0 — o botão em loading tem pointer-events: none; força o hover
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      render(<Button loading tooltipText="Ajuda">Salvar</Button>);
      const button = screen.getByRole('button');

      await user.hover(button);
      act(() => button.focus());
      await expect(screen.findByRole('tooltip', {}, { timeout: 1000 })).rejects.toThrow();
      expect(button).not.toHaveAccessibleDescription();
    });

    it('não descreve o botão com o tooltip quando está desabilitado', () => {
      render(<Button disabled tooltipText="Ajuda">Salvar</Button>);
      expect(screen.getByRole('button', { name: 'Salvar' })).not.toHaveAccessibleDescription();
    });

    it('não remonta o botão nem tira o foco ao entrar e sair de loading', async () => {
      const user = userEvent.setup();
      const { rerender } = render(
        <Button iconOnly icon={<TestIcon />} tooltipText="Salvar">Salvar</Button>
      );
      await user.tab();
      const button = screen.getByRole('button', { name: 'Salvar' });
      expect(button).toHaveFocus();

      rerender(<Button iconOnly loading icon={<TestIcon />} tooltipText="Salvar">Salvar</Button>);
      expect(screen.getByRole('button', { name: 'Salvar' })).toBe(button);
      expect(button).toHaveFocus();

      rerender(<Button iconOnly icon={<TestIcon />} tooltipText="Salvar">Salvar</Button>);
      expect(screen.getByRole('button', { name: 'Salvar' })).toBe(button);
      expect(button).toHaveFocus();
    });

    it('não abre o tooltip ao hover quando está desabilitado', async () => {
      render(<Button disabled tooltipText="Ajuda">Salvar</Button>);

      await userEvent.hover(screen.getByRole('button', { name: 'Salvar' }));
      // Espera além do delay padrão de abertura do Radix (700ms) antes de afirmar que não abriu
      await expect(screen.findByRole('tooltip', {}, { timeout: 1000 })).rejects.toThrow();
    });

    it('descreve o próprio botão com o tooltip ao receber foco', async () => {
      const user = userEvent.setup();
      render(<Button tooltipText="Salva e envia para aprovação">Salvar</Button>);

      await user.tab();
      const button = screen.getByRole('button', { name: 'Salvar' });
      expect(button).toHaveFocus();
      await waitFor(() => expect(button).toHaveAccessibleDescription('Salva e envia para aprovação'));
    });

    it('mantém tooltipText como nome acessível do botão icon-only desabilitado', () => {
      render(<Button iconOnly disabled icon={<TestIcon />} tooltipText="Adicionar item" />);
      expect(screen.getByRole('button', { name: 'Adicionar item' })).toBeInTheDocument();
    });
  });
});

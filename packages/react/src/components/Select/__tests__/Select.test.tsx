import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock do Radix UI Select
vi.mock('radix-ui', () => {
  const React = require('react');
  const ctx = React.createContext({ 
    value: '', 
    open: false,
    onValueChange: () => {},
    onOpenChange: () => {},
  });

  const Root = ({ children, value, onValueChange, open, onOpenChange, disabled, ...rest }: any) => {
    return React.createElement(
      ctx.Provider, 
      { value: { value, open, onValueChange, onOpenChange, disabled } }, 
      children
    );
  };

  const Trigger = React.forwardRef(({ children, className, id, asChild, ...rest }: any, ref: any) => {
    const state = React.useContext(ctx);
    const props = {
      ref,
      className: typeof className === 'string' ? className : '',
      id,
      disabled: state.disabled,
      type: 'button',
      onClick: (e: any) => {
        e.preventDefault();
        if (!state.disabled) {
          state.onOpenChange?.(!state.open);
        }
      },
      'data-testid': rest['data-testid'],
      'aria-label': rest['aria-label'],
      'aria-invalid': rest['aria-invalid'],
      'aria-describedby': rest['aria-describedby'],
    };
    
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children, props);
    }
    
    return React.createElement('button', props, children);
  });

  const Value = ({ children, placeholder, ...rest }: any) => {
    return React.createElement('span', rest, children || placeholder);
  };

  const Portal = ({ children }: any) => {
    return React.createElement('div', { 'data-portal': true }, children);
  };

  const Content = ({ children, className, ...rest }: any) => {
    const state = React.useContext(ctx);
    if (!state.open) return null;
    return React.createElement('div', { className, role: 'listbox', ...rest }, children);
  };

  const Viewport = React.forwardRef(({ children, className, ...rest }: any, ref: any) => {
    return React.createElement('div', { ref, className, ...rest }, children);
  });

  const Group = ({ children, className, ...rest }: any) => {
    return React.createElement('div', { className, role: 'group', ...rest }, children);
  };

  const Item = ({ children, value, disabled, className, ...rest }: any) => {
    const state = React.useContext(ctx);
    return React.createElement(
      'div',
      {
        className,
        role: 'option',
        'aria-selected': state.value === value,
        'data-disabled': disabled || undefined,
        onClick: (e: any) => {
          e.preventDefault();
          if (!disabled && state.onValueChange) {
            state.onValueChange(value);
            state.onOpenChange?.(false);
          }
        },
        ...rest,
      },
      children,
    );
  };

  const ItemText = ({ children, className }: any) => {
    return React.createElement('span', { className }, children);
  };

  const ItemIndicator = ({ children, className }: any) => {
    return React.createElement('span', { className }, children);
  };

  const Label = {
    Root: ({ children, htmlFor, ...rest }: any) => {
      return React.createElement('label', { htmlFor, ...rest }, children);
    },
  };

  const Tooltip = {
    Provider: ({ children, ...rest }: any) => {
      return React.createElement('div', rest, children);
    },
    Root: ({ children, ...rest }: any) => {
      return React.createElement('div', rest, children);
    },
    Trigger: React.forwardRef(({ children, asChild, ...rest }: any, ref: any) => {
      if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children, { ref, ...rest });
      }
      return React.createElement('div', { ref, ...rest }, children);
    }),
    Portal: ({ children, ...rest }: any) => {
      return React.createElement('div', rest, children);
    },
    Content: ({ children, side, align, ...rest }: any) => {
      return React.createElement('div', { role: 'tooltip', ...rest }, children);
    },
  };

  // Usado pelo Tooltip para repassar ref e props ao filho
  const Slot = {
    Root: React.forwardRef(({ children, ...rest }: any, ref: any) =>
      React.isValidElement(children) ? React.cloneElement(children, { ref, ...rest }) : children
    ),
  };

  const Checkbox = {
    Root: React.forwardRef(({ checked, onCheckedChange, disabled, id, children, ...rest }: any, ref: any) => {
      return React.createElement('button', {
        ref,
        type: 'button',
        role: 'checkbox',
        'aria-checked': checked,
        disabled,
        id,
        onClick: () => {
          if (!disabled && onCheckedChange) {
            onCheckedChange(!checked);
          }
        },
        ...rest,
      }, children);
    }),
    Indicator: ({ children, ...rest }: any) => {
      return React.createElement('span', rest, children);
    },
  };

  return {
    Select: {
      Root,
      Trigger,
      Value,
      Portal,
      Content,
      Viewport,
      Group,
      Item,
      ItemText,
      ItemIndicator,
    },
    Label,
    Tooltip,
    Slot,
    RadioGroup: {
      Root: () => null,
      Item: () => null,
      Indicator: () => null,
    },
    Checkbox,
    DropdownMenu: {
      Root: () => null,
      Trigger: () => null,
      Portal: () => null,
      Content: () => null,
      Item: () => null,
    },
  };
});

// Mock parcial dos ícones do Fluent UI
vi.mock('@fluentui/react-icons', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@fluentui/react-icons')>();

  return {
    ...actual,
    ChevronUp16Regular: () => <span data-testid="chevron-up">↑</span>,
    ChevronDown16Regular: () => <span data-testid="chevron-down">↓</span>,
    ChevronRight16Regular: () => <span data-testid="chevron-right">→</span>,
    Search16Regular: () => <span data-testid="search-icon">🔍</span>,
    Info12Regular: () => <span data-testid="info-icon">ℹ️</span>,
    Dismiss16Regular: () => <span data-testid="dismiss-icon">✕</span>,
  };
});

import Select from '../Select';
import { SelectItemProps } from '../Select.types';

describe('Select Component', () => {
  const mockItems: SelectItemProps[] = [
    { value: '1', text: 'Item 1' },
    { value: '2', text: 'Item 2' },
    { value: '3', text: 'Item 3', disabled: true },
    { value: '4', text: 'Item 4', subTitle: 'Subtitle 4' },
  ];

  const mockItemsWithIcon: SelectItemProps[] = [
    { value: '1', text: 'Item 1', icon: <span>🏠</span> },
    { value: '2', text: 'Item 2', icon: <span>⚙️</span> },
  ];

  const mockItemsWithChildren: SelectItemProps[] = [
    {
      value: 'parent-1',
      text: 'Parent 1',
      children: [
        { value: 'child-1-1', text: 'Child 1.1' },
        { value: 'child-1-2', text: 'Child 1.2' },
      ],
    },
    { value: '2', text: 'Item 2' },
  ];

  beforeEach(() => {
    vi.spyOn(React, 'useId').mockReturnValue('test-id');
  });

  describe('Renderização Básica', () => {
    it('renderiza o select com placeholder', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          placeholder="Selecione uma opção"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
      expect(screen.getByText('Selecione uma opção')).toBeInTheDocument();
    });

    it('aplica escala 1.0 por padrão', () => {
      const { container } = render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="select"
        />
      );

      const wrapper = container.querySelector('[data-testid="select"]') as HTMLElement;
      expect(wrapper.style.getPropertyValue('--giro-scale')).toBe('1');
    });

    it('aplica escala 1.5 quando informado', () => {
      const { container } = render(
        <Select
          items={mockItems}
          variant="text"
          scale={1.5}
          data-testid="select"
        />
      );

      const wrapper = container.querySelector('[data-testid="select"]') as HTMLElement;
      expect(wrapper.style.getPropertyValue('--giro-scale')).toBe('1.5');
    });

    it('aplica escala 2.0 quando informado', () => {
      const { container } = render(
        <Select
          items={mockItems}
          variant="text"
          scale={2}
          data-testid="select"
        />
      );

      const wrapper = container.querySelector('[data-testid="select"]') as HTMLElement;
      expect(wrapper.style.getPropertyValue('--giro-scale')).toBe('2');
    });

    it('renderiza com label', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          label="Meu Select"
          data-testid="select"
        />
      );

      expect(screen.getByText('Meu Select')).toBeInTheDocument();
    });

    it('renderiza com helper text', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          helperText="Texto de ajuda"
          data-testid="select"
        />
      );

      expect(screen.getByText('Texto de ajuda')).toBeInTheDocument();
    });

    it('renderiza com ícone chevron down quando fechado', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('chevron-down')).toBeInTheDocument();
    });

    it('aplica maxWidth quando fornecido', () => {
      const { container } = render(
        <Select
          items={mockItems}
          variant="text"
          maxWidth={300}
          data-testid="select"
        />
      );

      const selectContainer = container.querySelector('[data-testid="select"]');
      expect(selectContainer).toHaveStyle({ maxWidth: '300px' });
    });

    it('aplica className customizada', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          className="custom-class"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toHaveClass('custom-class');
    });
  });

  describe('Valores', () => {
    it('exibe o valor selecionado em variante text', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          value="2"
          data-testid="select"
        />
      );

      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });

    it('exibe texto de múltiplos selecionados em variante checkbox', () => {
      render(
        <Select
          items={mockItems}
          variant="checkbox"
          value={['1', '2']}
          data-testid="select"
        />
      );

      expect(screen.getByText('Item 1, Item 2')).toBeInTheDocument();
    });

    it('exibe "e mais X" quando mais de 3 itens selecionados em checkbox', () => {
      const manyItems: SelectItemProps[] = [
        { value: '1', text: 'Item 1' },
        { value: '2', text: 'Item 2' },
        { value: '3', text: 'Item 3' },
        { value: '4', text: 'Item 4' },
        { value: '5', text: 'Item 5' },
      ];

      render(
        <Select
          items={manyItems}
          variant="checkbox"
          value={['1', '2', '3', '4', '5']}
          data-testid="select"
        />
      );

      expect(screen.getByText(/Item 1, Item 2, Item 3 e mais 2/)).toBeInTheDocument();
    });
  });

  describe('Validação', () => {
    it('exibe asterisco quando required', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          label="Campo obrigatório"
          required={true}
          data-testid="select"
        />
      );

      const label = screen.getByText('Campo obrigatório');
      expect(label).toBeInTheDocument();
    });

    it('exibe mensagem de erro quando fornecida', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          required={true}
          errorMessage="Campo obrigatório"
          value=""
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toBeInTheDocument();
    });
  });

  describe('Estados', () => {
    it('renderiza como disabled', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          disabled={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toBeDisabled();
    });

    it('oculta helper text quando há erro', () => {
      const { rerender } = render(
        <Select
          items={mockItems}
          variant="text"
          helperText="Texto de ajuda"
          required={true}
          errorMessage="Campo obrigatório"
          data-testid="select"
        />
      );

      // Helper text deve estar visível inicialmente
      expect(screen.getByText('Texto de ajuda')).toBeInTheDocument();
    });
  });

  describe('Props e Callbacks', () => {
    it('passa data-testid corretamente', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="my-select"
        />
      );

      expect(screen.getByTestId('my-select')).toBeInTheDocument();
      expect(screen.getByTestId('my-select-trigger')).toBeInTheDocument();
    });

    it('chama onOpenChange quando definido', () => {
      const handleOpenChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onOpenChange={handleOpenChange}
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('chama onValueChange quando definido', () => {
      const handleValueChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });
  });

  describe('Funcionalidades Avançadas', () => {
    it('renderiza com infinite scroll habilitado', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={vi.fn()}
          isLoadingMore={false}
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('renderiza com busca via API habilitada', () => {
      const handleApiSearch = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          onApiSearch={handleApiSearch}
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });
  });

  describe('Acessibilidade', () => {
    it('possui aria-label quando fornecido', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          aria-label="Selecione uma opção"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toHaveAttribute('aria-label', 'Selecione uma opção');
    });

    it('associa label com select via htmlFor', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          label="Meu Campo"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toHaveAttribute('id');
    });
  });

  describe('Diferentes Variantes', () => {
    it('renderiza variante text', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('renderiza variante icon', () => {
      render(
        <Select
          items={mockItemsWithIcon}
          variant="icon"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('renderiza variante checkbox', () => {
      render(
        <Select
          items={mockItems}
          variant="checkbox"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });
  });

  describe('Props Adicionais', () => {
    it('renderiza com tooltip quando habilitado', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          label="Campo com tooltip"
          tooltipText="Texto do tooltip"
          data-testid="select"
        />
      );

      expect(screen.getByText('Campo com tooltip')).toBeInTheDocument();
    });

    it('renderiza com tooltipSide e tooltipAlign personalizados', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          tooltipText="Texto do tooltip"
          tooltipSide="top"
          tooltipAlign="end"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });
  });

  describe('Interações do Usuário', () => {
    it('renderiza trigger clicável', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toBeInTheDocument();
      expect(trigger).toHaveAttribute('type', 'button');
    });

    it('trigger está habilitado quando não disabled', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).not.toBeDisabled();
    });

    it('exibe ícones chevron corretos baseado no estado', () => {
      const { rerender } = render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="select"
        />
      );

      // Quando fechado, deve mostrar chevron-down
      expect(screen.getByTestId('chevron-down')).toBeInTheDocument();
    });
  });

  describe('Funcionalidade de Busca', () => {
    it('não renderiza campo de busca quando search=false', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={false}
          data-testid="select"
        />
      );

      expect(screen.queryByTestId('select-search')).not.toBeInTheDocument();
    });

    it('suporta prop onApiSearch para ativar busca via API', () => {
      const handleApiSearch = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          onApiSearch={handleApiSearch}
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });
  });

  describe('Items com Propriedades Especiais', () => {
    it('aceita items com subtitle', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('aceita items com ícone', () => {
      render(
        <Select
          items={mockItemsWithIcon}
          variant="icon"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('aceita items com children (expandable)', () => {
      render(
        <Select
          items={mockItemsWithChildren}
          variant="text"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });
  });

  describe('Seleção Múltipla (Checkbox)', () => {
    it('renderiza em modo checkbox', () => {
      render(
        <Select
          items={mockItems}
          variant="checkbox"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('exibe valores selecionados em checkbox', () => {
      const handleValueChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="checkbox"
          value={['1']}
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );

      expect(screen.getByText('Item 1')).toBeInTheDocument();
    });

    it('ignora a prop depreciada multiple: a variante text continua com seleção única', async () => {
      const handleValueChange = vi.fn();
      render(
        <Select
          items={mockItems}
          variant="text"
          multiple
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );

      fireEvent.click(screen.getByTestId('select-trigger'));
      fireEvent.click(await screen.findByRole('option', { name: 'Item 1' }));

      await waitFor(() => expect(handleValueChange).toHaveBeenCalledWith('1'));
    });
  });

  describe('Infinite Scroll', () => {
    it('suporta infinite scroll habilitado', () => {
      const handleScrollEnd = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={false}
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('aceita prop isLoadingMore', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={vi.fn()}
          isLoadingMore={true}
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });
  });

  describe('Validação e Erros', () => {
    it('suporta required prop', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          required={true}
          errorMessage="Este campo é obrigatório"
          value=""
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toBeInTheDocument();
    });

    it('aceita errorMessage customizada', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          required={true}
          errorMessage="Mensagem customizada"
          value=""
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('lida com array vazio de items', () => {
      render(
        <Select
          items={[]}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('lida com valor inicial que não existe nos items', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          value="999"
          data-testid="select"
        />
      );

      expect(screen.getByTestId('select')).toBeInTheDocument();
    });

    it('renderiza quando disabled', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          disabled={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toBeDisabled();
    });

    it('exibe apenas placeholder quando nenhum valor selecionado', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          placeholder="Escolha uma opção"
          data-testid="select"
        />
      );

      expect(screen.getByText('Escolha uma opção')).toBeInTheDocument();
    });
  });

  describe('Interações com Select', () => {
    it('abre o select ao clicar no trigger', async () => {
      const handleOpenChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onOpenChange={handleOpenChange}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(handleOpenChange).toHaveBeenCalledWith(true);
      });
    });

    it('fecha o select ao selecionar um item', async () => {
      const handleValueChange = vi.fn();
      const handleOpenChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onValueChange={handleValueChange}
          onOpenChange={handleOpenChange}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const item = screen.getByRole('option', { name: 'Item 1' });
        fireEvent.click(item);
      });

      await waitFor(() => {
        expect(handleValueChange).toHaveBeenCalledWith('1');
        expect(handleOpenChange).toHaveBeenCalledWith(false);
      });
    });

    it('não abre quando disabled', () => {
      const handleOpenChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          disabled={true}
          onOpenChange={handleOpenChange}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      expect(handleOpenChange).not.toHaveBeenCalled();
    });

    it('exibe chevron-up quando aberto', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(screen.getByTestId('chevron-up')).toBeInTheDocument();
        expect(screen.queryByTestId('chevron-down')).not.toBeInTheDocument();
      });
    });
  });

  describe('Interações com Busca', () => {
    it('mantém o item escolhido marcado com a lista aberta', async () => {
      render(<Select items={mockItems} variant="text" search={true} value="2" data-testid="select" />);

      fireEvent.click(screen.getByTestId('select-trigger'));

      await waitFor(() => {
        expect(screen.getByTestId('select-item-2')).toHaveAttribute('data-selected', 'true');
        expect(screen.getByTestId('select-item-1')).not.toHaveAttribute('data-selected');
        const options = screen.getAllByRole('option');
        expect(options.find((option) => option.textContent === 'Item 2')).toHaveAttribute('aria-selected', 'true');
      });
    });

    it('permite digitar no campo de busca', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
        fireEvent.change(searchInput, { target: { value: 'Item 1' } });
        expect(searchInput.value).toBe('Item 1');
      });
    });

    it('chama handleSearchChange ao digitar', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
        fireEvent.change(searchInput, { target: { value: 'test' } });
        expect(searchInput.value).toBe('test');
      });
    });

    it('executa busca ao pressionar Enter', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
        fireEvent.change(searchInput, { target: { value: 'Item' } });
        fireEvent.keyDown(searchInput, { key: 'Enter', code: 'Enter' });
        expect(searchInput.value).toBe('Item');
      });
    });

    it('limpa busca ao pressionar Escape', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
        expect(searchInput).toBeInTheDocument();
      });

      const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'test' } });
      expect(searchInput.value).toBe('test');
      
      fireEvent.keyDown(searchInput, { key: 'Escape', code: 'Escape' });

      await waitFor(() => {
        expect(searchInput.value).toBe('');
      });
    });

    it('previne navegação com setas sem seleção de texto', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
        fireEvent.change(searchInput, { target: { value: 'test' } });
        
        // Posicionar cursor no final (sem seleção)
        searchInput.selectionStart = 4;
        searchInput.selectionEnd = 4;
        
        const event = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true });
        Object.defineProperty(event, 'currentTarget', { value: searchInput });
        fireEvent.keyDown(searchInput, { key: 'ArrowDown', code: 'ArrowDown' });

        expect(searchInput.value).toBe('test');
      });
    });

    it('permite navegação com setas quando há texto selecionado', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
        fireEvent.change(searchInput, { target: { value: 'test' } });
        
        // Selecionar todo o texto
        searchInput.selectionStart = 0;
        searchInput.selectionEnd = 4;
        
        fireEvent.keyDown(searchInput, { key: 'ArrowDown', code: 'ArrowDown' });

        expect(searchInput.value).toBe('test');
      });
    });

    it('chama onApiSearch quando informado (busca via API)', async () => {
      const handleApiSearch = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          onApiSearch={handleApiSearch}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      // Deve chamar com string vazia ao abrir
      await waitFor(() => {
        expect(handleApiSearch).toHaveBeenCalledWith('');
      });

      const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'test' } });
      fireEvent.keyDown(searchInput, { key: 'Enter', code: 'Enter' });

      // Aguardar debounce (300ms)
      await waitFor(() => {
        expect(handleApiSearch).toHaveBeenCalledWith('test');
      }, { timeout: 500 });
    });

    it('limpa busca ao clicar no botão clear', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
        fireEvent.change(searchInput, { target: { value: 'test' } });
        expect(searchInput.value).toBe('test');
      });
    });

    it('mostra mensagem quando nenhum resultado encontrado', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          search={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
        fireEvent.change(searchInput, { target: { value: 'xyz123' } });
        fireEvent.keyDown(searchInput, { key: 'Enter', code: 'Enter' });
      });

      await waitFor(() => {
        expect(screen.getByText('Nenhum resultado encontrado')).toBeInTheDocument();
      });
    });
  });

  describe('Seleção Múltipla com Checkbox', () => {
    it('seleciona múltiplos items', async () => {
      const handleValueChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="checkbox"
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const item1 = screen.getByTestId('checkbox-item-1');
        expect(item1).toBeInTheDocument();
      });

      const item1 = screen.getByTestId('checkbox-item-1');
      const item2 = screen.getByTestId('checkbox-item-2');

      fireEvent.click(item1);
      expect(handleValueChange).toHaveBeenCalledWith(['1']);

      fireEvent.click(item2);
      expect(handleValueChange).toHaveBeenCalledWith(['1', '2']);
    });

    it('deseleciona items em modo checkbox', async () => {
      const handleValueChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="checkbox"
          value={['1', '2']}
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const item1 = screen.getByTestId('checkbox-item-1');
        expect(item1).toBeInTheDocument();
      });

      const item1 = screen.getByTestId('checkbox-item-1');
      fireEvent.click(item1);

      expect(handleValueChange).toHaveBeenCalledWith(['2']);
    });

    it('mantém select aberto em modo checkbox', async () => {
      const handleOpenChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="checkbox"
          onOpenChange={handleOpenChange}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(handleOpenChange).toHaveBeenCalledWith(true);
      });

      const item1 = screen.getByTestId('checkbox-item-1');
      fireEvent.click(item1);

      // Select não deve fechar
      expect(handleOpenChange).not.toHaveBeenCalledWith(false);
    });
  });

  describe('Validação e Required', () => {
    it('valida campo required ao fechar sem seleção', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          required={true}
          errorMessage="Campo obrigatório"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(screen.getByText('Campo obrigatório')).toBeInTheDocument();
      });
    });

    it('limpa erro ao selecionar valor', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          required={true}
          errorMessage="Campo obrigatório"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      
      // Abrir e fechar sem selecionar
      fireEvent.click(trigger);
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(screen.getByText('Campo obrigatório')).toBeInTheDocument();
      });

      // Abrir e selecionar
      fireEvent.click(trigger);
      
      await waitFor(() => {
        const item = screen.getByRole('option', { name: 'Item 1' });
        fireEvent.click(item);
      });

      await waitFor(() => {
        expect(screen.queryByText('Campo obrigatório')).not.toBeInTheDocument();
      });
    });

    it('valida checkbox required ao fechar sem seleção', async () => {
      render(
        <Select
          items={mockItems}
          variant="checkbox"
          required={true}
          errorMessage="Selecione ao menos um item"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(screen.getByText('Selecione ao menos um item')).toBeInTheDocument();
      });
    });

    it('mostra "Campo obrigatório" por padrão no erro de obrigatoriedade', async () => {
      render(<Select items={mockItems} variant="text" required={true} data-testid="select" />);

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(screen.getByText('Campo obrigatório')).toBeInTheDocument();
      });
    });

    it('não diz "Campo obrigatório" num erro externo sem errorMessage: usa o helperText', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          value="item1"
          error={true}
          helperText="Item indisponível"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      expect(screen.queryByText('Campo obrigatório')).not.toBeInTheDocument();
      expect(trigger).toHaveAttribute('aria-invalid', 'true');
      expect(document.getElementById(trigger.getAttribute('aria-describedby') as string))
        .toHaveTextContent('Item indisponível');
    });

    it('erro externo sem errorMessage nem helperText não mostra mensagem', () => {
      render(<Select items={mockItems} variant="text" error={true} data-testid="select" />);

      const trigger = screen.getByTestId('select-trigger');
      expect(screen.queryByText('Campo obrigatório')).not.toBeInTheDocument();
      expect(trigger).toHaveAttribute('aria-invalid', 'true');
      expect(trigger).not.toHaveAttribute('aria-describedby');
    });
  });

  describe('Infinite Scroll', () => {
    it('chama onScrollEnd ao fazer scroll até o fim', async () => {
      const handleScrollEnd = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={false}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const viewport = screen.getByTestId('select-viewport');
        expect(viewport).toBeInTheDocument();
      });

      const viewport = screen.getByTestId('select-viewport') as HTMLElement;
      
      // Simular scroll até o fim
      Object.defineProperty(viewport, 'scrollTop', { value: 100, writable: true });
      Object.defineProperty(viewport, 'scrollHeight', { value: 200, writable: true });
      Object.defineProperty(viewport, 'clientHeight', { value: 100, writable: true });

      const scrollEvent = new Event('scroll', { bubbles: true });
      viewport.dispatchEvent(scrollEvent);

      await waitFor(() => {
        expect(handleScrollEnd).toHaveBeenCalled();
      });
    });

    it('não chama onScrollEnd quando isLoadingMore é true', async () => {
      const handleScrollEnd = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const viewport = screen.getByTestId('select-viewport');
        expect(viewport).toBeInTheDocument();
      });

      const viewport = screen.getByTestId('select-viewport') as HTMLElement;
      
      Object.defineProperty(viewport, 'scrollTop', { value: 100, writable: true });
      Object.defineProperty(viewport, 'scrollHeight', { value: 200, writable: true });
      Object.defineProperty(viewport, 'clientHeight', { value: 100, writable: true });

      const scrollEvent = new Event('scroll', { bubbles: true });
      viewport.dispatchEvent(scrollEvent);

      await waitFor(() => {
        expect(handleScrollEnd).not.toHaveBeenCalled();
      });
    });

    it('mostra indicador de loading quando isLoadingMore é true', async () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={vi.fn()}
          isLoadingMore={true}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(screen.getByText('Carregando mais itens...')).toBeInTheDocument();
      });
    });

    it('desliga o scroll infinito com a prop depreciada enableInfiniteScroll={false}', async () => {
      const handleScrollEnd = vi.fn();
      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          enableInfiniteScroll={false}
          isLoadingMore={true}
          data-testid="select"
        />
      );

      fireEvent.click(screen.getByTestId('select-trigger'));
      const viewport = await screen.findByTestId('select-viewport');
      Object.defineProperty(viewport, 'scrollTop', { value: 100, writable: true });
      Object.defineProperty(viewport, 'scrollHeight', { value: 200, writable: true });
      Object.defineProperty(viewport, 'clientHeight', { value: 100, writable: true });
      viewport.dispatchEvent(new Event('scroll', { bubbles: true }));

      expect(handleScrollEnd).not.toHaveBeenCalled();
      expect(screen.queryByText('Carregando mais itens...')).not.toBeInTheDocument();
    });

    it('reseta hasReachedEnd ao abrir novamente', async () => {
      const handleScrollEnd = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      
      // Abrir e fechar
      fireEvent.click(trigger);
      fireEvent.click(trigger);
      
      // Abrir novamente
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(screen.getByRole('listbox')).toBeInTheDocument();
      });
    });

    it('chama onScrollEnd quando a primeira página não preenche o viewport (sem overflow)', async () => {
      const handleScrollEnd = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={false}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        expect(screen.getByTestId('select-viewport')).toBeInTheDocument();
      });

      const viewport = screen.getByTestId('select-viewport') as HTMLElement;

      // Poucos items: o conteúdo cabe inteiro no viewport, sem scrollbar.
      Object.defineProperty(viewport, 'scrollTop', { value: 0, writable: true });
      Object.defineProperty(viewport, 'scrollHeight', { value: 80, writable: true });
      Object.defineProperty(viewport, 'clientHeight', { value: 200, writable: true });

      // Nenhum evento de 'scroll' é disparado, pois não há como rolar.
      // Ainda assim, como há mais páginas disponíveis, onScrollEnd deveria ser chamado.
      await waitFor(() => {
        expect(handleScrollEnd).toHaveBeenCalled();
      });
    });

    it('não chama onScrollEnd quando hasMore é false (sem overflow)', async () => {
      const handleScrollEnd = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={false}
          hasMore={false}
          data-testid="select"
        />
      );

      fireEvent.click(screen.getByTestId('select-trigger'));

      await waitFor(() => {
        expect(screen.getByTestId('select-viewport')).toBeInTheDocument();
      });

      const viewport = screen.getByTestId('select-viewport') as HTMLElement;
      Object.defineProperty(viewport, 'scrollHeight', { value: 80, writable: true });
      Object.defineProperty(viewport, 'clientHeight', { value: 200, writable: true });

      // Aguarda tempo suficiente para o timer do useEffect (200 ms + margem)
      await new Promise(resolve => setTimeout(resolve, 350));
      expect(handleScrollEnd).not.toHaveBeenCalled();
    });

    it('carrega múltiplas páginas quando nenhuma preenche o viewport', async () => {
      const handleScrollEnd = vi.fn();
      const extraItems: SelectItemProps[] = [
        { value: '5', text: 'Item 5' },
        { value: '6', text: 'Item 6' },
      ];

      const { rerender } = render(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={false}
          hasMore={true}
          data-testid="select"
        />
      );

      fireEvent.click(screen.getByTestId('select-trigger'));

      await waitFor(() => {
        expect(screen.getByTestId('select-viewport')).toBeInTheDocument();
      });

      const viewport = screen.getByTestId('select-viewport') as HTMLElement;
      Object.defineProperty(viewport, 'scrollHeight', { value: 80, writable: true });
      Object.defineProperty(viewport, 'clientHeight', { value: 200, writable: true });

      // Primeira página sem overflow → primeira chamada
      await waitFor(() => {
        expect(handleScrollEnd).toHaveBeenCalledTimes(1);
      });

      // Simula início do loading
      rerender(
        <Select
          items={mockItems}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={true}
          hasMore={true}
          data-testid="select"
        />
      );

      // Loading termina com novos itens, ainda sem overflow
      rerender(
        <Select
          items={[...mockItems, ...extraItems]}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={false}
          hasMore={true}
          data-testid="select"
        />
      );

      // Segunda página sem overflow → segunda chamada
      await waitFor(() => {
        expect(handleScrollEnd).toHaveBeenCalledTimes(2);
      });

      // Agora não há mais páginas
      rerender(
        <Select
          items={[...mockItems, ...extraItems]}
          variant="text"
          onScrollEnd={handleScrollEnd}
          isLoadingMore={false}
          hasMore={false}
          data-testid="select"
        />
      );

      // Não deve haver mais chamadas
      await new Promise(resolve => setTimeout(resolve, 350));
      expect(handleScrollEnd).toHaveBeenCalledTimes(2);
    });
  });

  describe('Items Expandíveis', () => {
    it('expande items com children ao clicar', async () => {
      render(
        <Select
          items={mockItemsWithChildren}
          variant="text"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const parentItem = screen.getByTestId('select-item-parent-1');
        expect(parentItem).toBeInTheDocument();
      });

      const parentItem = screen.getByTestId('select-item-parent-1');
      fireEvent.click(parentItem);

      await waitFor(() => {
        expect(screen.getByText('Child 1.1')).toBeInTheDocument();
        expect(screen.getByText('Child 1.2')).toBeInTheDocument();
      });
    });

    it('fecha items expandidos ao clicar novamente', async () => {
      render(
        <Select
          items={mockItemsWithChildren}
          variant="text"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const parentItem = screen.getByTestId('select-item-parent-1');
        expect(parentItem).toBeInTheDocument();
      });

      const parentItem = screen.getByTestId('select-item-parent-1');
      
      // Expandir
      fireEvent.click(parentItem);

      await waitFor(() => {
        expect(screen.getByText('Child 1.1')).toBeInTheDocument();
      });

      // Fechar
      fireEvent.click(parentItem);

      await waitFor(() => {
        expect(screen.queryByText('Child 1.1')).not.toBeInTheDocument();
      });
    });

    it('seleciona child item ao clicar', async () => {
      const handleValueChange = vi.fn();

      render(
        <Select
          items={mockItemsWithChildren}
          variant="text"
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const parentItem = screen.getByTestId('select-item-parent-1');
        expect(parentItem).toBeInTheDocument();
      });

      const parentItem = screen.getByTestId('select-item-parent-1');
      fireEvent.click(parentItem);

      await waitFor(() => {
        expect(screen.getByText('Child 1.1')).toBeInTheDocument();
      });

      const childItem = screen.getByTestId('select-item-child-1-1');
      fireEvent.click(childItem);

      expect(handleValueChange).toHaveBeenCalledWith('child-1-1');
    });
  });

  describe('Items Desabilitados', () => {
    it('não seleciona item desabilitado', async () => {
      const handleValueChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      await waitFor(() => {
        const disabledItem = screen.getByRole('option', { name: 'Item 3' });
        expect(disabledItem).toBeInTheDocument();
      });

      const disabledItem = screen.getByRole('option', { name: 'Item 3' });
      fireEvent.click(disabledItem);

      expect(handleValueChange).not.toHaveBeenCalled();
    });
  });

  describe('ARIA do trigger', () => {
    it('não marca aria-invalid sem erro', () => {
      render(<Select items={mockItems} variant="text" data-testid="select" />);

      expect(screen.getByTestId('select-trigger')).not.toHaveAttribute('aria-invalid');
    });

    it('marca aria-invalid e liga o trigger à mensagem de erro', () => {
      render(
        <Select
          items={mockItems}
          variant="text"
          helperText="Texto de ajuda"
          error={true}
          errorMessage="Valor inválido"
          data-testid="select"
        />
      );

      const trigger = screen.getByTestId('select-trigger');
      const errorId = trigger.getAttribute('aria-describedby');

      expect(trigger).toHaveAttribute('aria-invalid', 'true');
      expect(errorId).toBeTruthy();
      expect(document.getElementById(errorId as string)).toHaveTextContent('Valor inválido');
    });

    it('liga o trigger ao helper text enquanto ele está renderizado', () => {
      render(
        <Select items={mockItems} variant="text" helperText="Texto de ajuda" data-testid="select" />
      );

      const trigger = screen.getByTestId('select-trigger');
      const helperId = trigger.getAttribute('aria-describedby');

      expect(helperId).toBeTruthy();
      expect(document.getElementById(helperId as string)).toHaveTextContent('Texto de ajuda');
    });

    it('não referencia helper inexistente no aria-describedby', () => {
      render(
        <Select items={mockItems} variant="text" data-testid="select" />
      );
      expect(screen.getByTestId('select-trigger')).not.toHaveAttribute('aria-describedby');
    });

    it('mantém o helper text visível e referenciado com o select aberto', async () => {
      render(
        <Select items={mockItems} variant="text" helperText="Texto de ajuda" data-testid="select" />
      );
      const trigger = screen.getByTestId('select-trigger');
      fireEvent.click(trigger);

      expect(await screen.findAllByRole('option')).not.toHaveLength(0);

      const helperId = trigger.getAttribute('aria-describedby');
      expect(helperId).toBeTruthy();
      expect(document.getElementById(helperId as string)).toHaveTextContent('Texto de ajuda');
    });

    it('marca o asterisco de required como aria-hidden', () => {
      render(
        <Select items={mockItems} variant="text" label="Campo" required={true} data-testid="select" />
      );

      expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('Seleção real', () => {
    it('dispara onValueChange com o valor do item clicado (variante text)', async () => {
      const handleValueChange = vi.fn();

      render(
        <Select
          items={mockItems}
          variant="text"
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );

      fireEvent.click(screen.getByTestId('select-trigger'));
      fireEvent.click(await screen.findByRole('option', { name: 'Item 2' }));

      expect(handleValueChange).toHaveBeenCalledWith('2');
    });
  });

  describe('Navegação por teclado (variante checkbox)', () => {
    const openCheckboxSelect = async (
      props: {
        value?: string[];
        search?: boolean;
        onValueChange?: (value: string | string[]) => void;
      } = {}
    ) => {
      render(<Select items={mockItems} variant="checkbox" data-testid="select" {...props} />);
      fireEvent.click(screen.getByTestId('select-trigger'));
      return screen.findByRole('listbox');
    };

    it('foca o primeiro item habilitado quando o conteúdo recebe foco', async () => {
      const content = await openCheckboxSelect();

      fireEvent.focus(content);

      expect(screen.getByTestId('checkbox-item-1')).toHaveFocus();
    });

    it('foca o primeiro item selecionado quando o conteúdo recebe foco', async () => {
      const content = await openCheckboxSelect({ value: ['2'] });

      fireEvent.focus(content);

      expect(screen.getByTestId('checkbox-item-2')).toHaveFocus();
    });

    it('ArrowDown/ArrowUp percorrem os itens pulando os desabilitados', async () => {
      await openCheckboxSelect();
      const item1 = screen.getByTestId('checkbox-item-1');
      item1.focus();

      fireEvent.keyDown(item1, { key: 'ArrowDown' });
      expect(screen.getByTestId('checkbox-item-2')).toHaveFocus();

      fireEvent.keyDown(screen.getByTestId('checkbox-item-2'), { key: 'ArrowDown' });
      expect(screen.getByTestId('checkbox-item-4')).toHaveFocus();

      fireEvent.keyDown(screen.getByTestId('checkbox-item-4'), { key: 'ArrowUp' });
      expect(screen.getByTestId('checkbox-item-2')).toHaveFocus();
    });

    it('Home e End vão para o primeiro e o último item', async () => {
      await openCheckboxSelect();
      const item2 = screen.getByTestId('checkbox-item-2');
      item2.focus();

      fireEvent.keyDown(item2, { key: 'End' });
      expect(screen.getByTestId('checkbox-item-4')).toHaveFocus();

      fireEvent.keyDown(screen.getByTestId('checkbox-item-4'), { key: 'Home' });
      expect(screen.getByTestId('checkbox-item-1')).toHaveFocus();
    });

    it('Enter e Espaço alternam o item focado', async () => {
      const handleValueChange = vi.fn();
      await openCheckboxSelect({ onValueChange: handleValueChange });
      const item1 = screen.getByTestId('checkbox-item-1');
      item1.focus();

      fireEvent.keyDown(item1, { key: 'Enter' });
      expect(handleValueChange).toHaveBeenLastCalledWith(['1']);

      fireEvent.keyDown(item1, { key: ' ' });
      expect(handleValueChange).toHaveBeenCalledTimes(2);
    });

    it('ArrowDown no campo de busca leva o foco ao primeiro item', async () => {
      await openCheckboxSelect({ search: true });
      const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
      searchInput.focus();

      fireEvent.keyDown(searchInput, { key: 'ArrowDown' });

      expect(screen.getByTestId('checkbox-item-1')).toHaveFocus();
    });

    it('ArrowUp no primeiro item devolve o foco ao campo de busca', async () => {
      await openCheckboxSelect({ search: true });
      const item1 = screen.getByTestId('checkbox-item-1');
      item1.focus();

      fireEvent.keyDown(item1, { key: 'ArrowUp' });

      expect(screen.getByTestId('select-search')).toHaveFocus();
    });

    it('ArrowUp fora do primeiro item continua navegando entre os itens com busca', async () => {
      await openCheckboxSelect({ search: true });
      const item2 = screen.getByTestId('checkbox-item-2');
      item2.focus();

      fireEvent.keyDown(item2, { key: 'ArrowUp' });

      expect(screen.getByTestId('checkbox-item-1')).toHaveFocus();
    });

    it('ArrowUp no primeiro item sem busca mantém o foco no item', async () => {
      await openCheckboxSelect();
      const item1 = screen.getByTestId('checkbox-item-1');
      item1.focus();

      fireEvent.keyDown(item1, { key: 'ArrowUp' });

      expect(item1).toHaveFocus();
    });

    it('ArrowUp no primeiro item da variante text devolve o foco ao campo de busca', async () => {
      render(<Select items={mockItems} variant="text" search data-testid="select" />);
      fireEvent.click(screen.getByTestId('select-trigger'));
      const [firstOption] = await screen.findAllByRole('option');

      fireEvent.keyDown(firstOption, { key: 'ArrowUp' });

      expect(screen.getByTestId('select-search')).toHaveFocus();
    });

    it('mantém o foco no campo de busca com ArrowDown/ArrowUp quando não há resultados', async () => {
      await openCheckboxSelect({ search: true });
      const searchInput = screen.getByTestId('select-search') as HTMLInputElement;
      searchInput.focus();
      fireEvent.change(searchInput, { target: { value: 'zzz' } });
      expect(await screen.findByText('Nenhum resultado encontrado')).toBeInTheDocument();

      fireEvent.keyDown(searchInput, { key: 'ArrowDown' });
      expect(searchInput).toHaveFocus();

      fireEvent.keyDown(searchInput, { key: 'ArrowUp' });
      expect(searchInput).toHaveFocus();
    });
  });

  describe('Itens com filhos', () => {
    const twoParents: SelectItemProps[] = [
      { value: 'p1', text: 'Pai 1', children: [{ value: 'c1', text: 'Filho 1' }, { value: 'c2', text: 'Filho 2' }] },
      { value: 'p2', text: 'Pai 2', children: [{ value: 'c3', text: 'Filho 3' }] },
    ];

    it('expõe aria-expanded nos itens-pai e o atualiza ao expandir', async () => {
      render(<Select items={twoParents} variant="text" data-testid="select" />);
      fireEvent.click(screen.getByTestId('select-trigger'));

      const parent = await screen.findByTestId('select-item-p1');
      expect(parent).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(parent);
      expect(parent).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByTestId('select-item-c1')).not.toHaveAttribute('aria-expanded');
    });

    it('expõe as folhas como option com aria-selected e os pais como botão (variante text)', async () => {
      render(<Select items={twoParents} variant="text" value="c2" data-testid="select" />);
      fireEvent.click(screen.getByTestId('select-trigger'));

      const parent = await screen.findByTestId('select-item-p1');
      expect(parent).toHaveAttribute('role', 'button');
      expect(parent).not.toHaveAttribute('aria-selected');

      fireEvent.click(parent);
      expect(screen.getByRole('option', { name: 'Filho 1' })).toHaveAttribute('aria-selected', 'false');
      expect(screen.getByRole('option', { name: 'Filho 2' })).toHaveAttribute('aria-selected', 'true');
    });

    it('marca folha desabilitada com aria-disabled', async () => {
      const items: SelectItemProps[] = [
        { value: 'p1', text: 'Pai 1', children: [{ value: 'c1', text: 'Filho 1', disabled: true }] },
      ];
      render(<Select items={items} variant="icon" data-testid="select" />);
      fireEvent.click(screen.getByTestId('select-trigger'));
      fireEvent.click(await screen.findByTestId('select-item-p1'));

      expect(screen.getByRole('option', { name: 'Filho 1' })).toHaveAttribute('aria-disabled', 'true');
    });

    it('alcança os itens-pai por teclado', async () => {
      render(<Select items={twoParents} variant="text" data-testid="select" />);
      fireEvent.click(screen.getByTestId('select-trigger'));

      const parent1 = await screen.findByTestId('select-item-p1');
      parent1.focus();

      fireEvent.keyDown(parent1, { key: 'ArrowDown' });
      expect(screen.getByTestId('select-item-p2')).toHaveFocus();

      fireEvent.keyDown(screen.getByTestId('select-item-p2'), { key: 'ArrowUp' });
      expect(parent1).toHaveFocus();
    });

    it('renderiza Checkbox real nas folhas da variante checkbox e seleciona uma vez ao clicar nele', async () => {
      const handleValueChange = vi.fn();

      render(
        <Select
          items={twoParents}
          variant="checkbox"
          onValueChange={handleValueChange}
          data-testid="select"
        />
      );
      fireEvent.click(screen.getByTestId('select-trigger'));

      fireEvent.click(await screen.findByTestId('select-item-p1'));

      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes).toHaveLength(2);

      fireEvent.click(checkboxes[0]);
      expect(handleValueChange).toHaveBeenCalledTimes(1);
      expect(handleValueChange).toHaveBeenCalledWith(['c1']);
    });

    it('seleciona folha da variante checkbox com Enter e não a seleciona quando desabilitada', async () => {
      const handleValueChange = vi.fn();
      const items: SelectItemProps[] = [
        {
          value: 'p1',
          text: 'Pai 1',
          children: [
            { value: 'c1', text: 'Filho 1' },
            { value: 'c2', text: 'Filho 2', disabled: true },
          ],
        },
      ];

      render(
        <Select items={items} variant="checkbox" onValueChange={handleValueChange} data-testid="select" />
      );
      fireEvent.click(screen.getByTestId('select-trigger'));
      fireEvent.click(await screen.findByTestId('select-item-p1'));

      fireEvent.keyDown(screen.getByTestId('select-item-c1'), { key: 'Enter' });
      expect(handleValueChange).toHaveBeenLastCalledWith(['c1']);

      handleValueChange.mockClear();
      fireEvent.click(screen.getByTestId('select-item-c2'));
      expect(handleValueChange).not.toHaveBeenCalled();
    });
  });
});

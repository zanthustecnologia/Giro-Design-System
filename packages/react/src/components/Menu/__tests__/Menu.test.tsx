import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Menu from '../Menu';
import { MenuItemProps } from '../Menu.types';
import Button from '../../Button/Button';

// Mock dos ícones do Fluent UI
vi.mock('@fluentui/react-icons', () => ({
  ChevronRight16Filled: () => <span data-testid="chevron-icon">→</span>,
}));

// Mock do componente Search
vi.mock('../../Search', () => ({
  default: ({ placeholder, onChange, value, onKeyDown, autoFocus, ref }: any) => (
    <input
      ref={ref}
      data-testid="search-input"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      // eslint-disable-next-line jsx-a11y/no-autofocus
      autoFocus={autoFocus}
    />
  ),
}));

describe('Menu', () => {
  const mockItems: MenuItemProps[] = [
    { id: '1', text: 'Item 1', value: 'item-1' },
    { id: '2', text: 'Item 2', value: 'item-2', subText: 'Subtexto 2'},
    { id: '3', text: 'Item 3', value: 'item-3', disabled: true },
  ];

  const mockItemsWithIcon: MenuItemProps[] = [
    { id: '1', text: 'Item 1', value: 'item-1', icon: <span>🏠</span>},
    { id: '2', text: 'Item 2', value: 'item-2', icon: <span>⚙️</span>},
  ];

  const mockItemsWithChildren: MenuItemProps[] = [
    {
      id: '1',
      text: 'Parent 1',
      value: 'parent-1',
      children: [
        { id: '1-1', text: 'Child 1-1', value: 'child-1-1' },
        { id: '1-2', text: 'Child 1-2', value: 'child-1-2' },
      ],
    },
    { id: '2', text: 'Item 2', value: 'item-2' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Renderização Básica', () => {
    it('renderiza o trigger corretamente', () => {
      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      expect(screen.getByText('Abrir Menu')).toBeInTheDocument();
    });

    it('não renderiza o conteúdo do menu quando está fechado', () => {
      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    });

    it('renderiza os itens do menu ao abrir', async () => {
      const user = userEvent.setup();
      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.getByText('Item 2')).toBeInTheDocument();
        expect(screen.getByText('Item 3')).toBeInTheDocument();
      });
    });

    it('renderiza subtexto quando habilitado', async () => {
      const user = userEvent.setup();
      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.getByText('Subtexto 2')).toBeInTheDocument();
      });
    });

    it('renderiza ícones quando habilitados', async () => {
      const user = userEvent.setup();
      render(
        <Menu items={mockItemsWithIcon}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.getByText('🏠')).toBeInTheDocument();
        expect(screen.getByText('⚙️')).toBeInTheDocument();
      });
    });
  });

  describe('Funcionalidade de Busca', () => {
    it('renderiza campo de busca quando search=true', async () => {
      const user = userEvent.setup();
      render(
        <Menu items={mockItems} search>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.getByTestId('search-input')).toBeInTheDocument();
      });
    });

    it('não renderiza campo de busca quando search=false', async () => {
      const user = userEvent.setup();
      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.queryByTestId('search-input')).not.toBeInTheDocument();
      });
    });

    it('filtra itens ao buscar', async () => {
      const user = userEvent.setup();
      render(
        <Menu items={mockItems} search>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      const searchInput = await screen.findByTestId('search-input');
      await user.type(searchInput, 'Item 1');
      fireEvent.keyDown(searchInput, { key: 'Enter', code: 'Enter' });

      await waitFor(() => {
        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.queryByText('Item 2')).not.toBeInTheDocument();
      });
    });

    it('mostra mensagem quando não há resultados', async () => {
      const user = userEvent.setup();
      render(
        <Menu items={mockItems} search>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      const searchInput = await screen.findByTestId('search-input');
      await user.type(searchInput, 'Item inexistente');
      fireEvent.keyDown(searchInput, { key: 'Enter', code: 'Enter' });

      await waitFor(() => {
        expect(screen.getByText('Nenhum resultado encontrado')).toBeInTheDocument();
      });
    });

    describe('busca nos subitens', () => {
      const tree: MenuItemProps[] = [
        {
          id: 'arquivo',
          text: 'Arquivo',
          children: [
            { id: 'novo', text: 'Novo documento' },
            { id: 'exportar', text: 'Exportar', subText: 'PDF ou planilha' },
          ],
        },
        {
          id: 'editar',
          text: 'Editar',
          children: [{ id: 'colar', text: 'Colar' }],
        },
        { id: 'ajuda', text: 'Ajuda' },
      ];

      const openSearch = async (user: ReturnType<typeof userEvent.setup>, term: string) => {
        render(
          <Menu items={tree} search>
            <button>Abrir Menu</button>
          </Menu>
        );
        await user.click(screen.getByText('Abrir Menu'));
        await user.type(await screen.findByTestId('search-input'), term);
      };

      const openSubmenu = async (user: ReturnType<typeof userEvent.setup>, name: string) => {
        // O nome do subtrigger inclui o chevron mockado ("→")
        screen.getByRole('menuitem', { name: new RegExp(`^${name}`) }).focus();
        await user.keyboard('{ArrowRight}');
      };

      it('mantém o pai quando só um subitem casa, com apenas os subitens que casam', async () => {
        const user = userEvent.setup();
        await openSearch(user, 'export');

        expect(screen.getByRole('menuitem', { name: /^Arquivo/ })).toBeInTheDocument();
        expect(screen.queryByText('Editar')).not.toBeInTheDocument();
        expect(screen.queryByText('Ajuda')).not.toBeInTheDocument();

        await openSubmenu(user, 'Arquivo');
        expect(await screen.findByText('Exportar')).toBeInTheDocument();
        expect(screen.queryByText('Novo documento')).not.toBeInTheDocument();
      });

      it('busca também no subtexto dos subitens', async () => {
        const user = userEvent.setup();
        await openSearch(user, 'planilha');

        await openSubmenu(user, 'Arquivo');
        expect(await screen.findByText('Exportar')).toBeInTheDocument();
      });

      it('mantém todos os subitens quando o próprio pai casa', async () => {
        const user = userEvent.setup();
        await openSearch(user, 'arquivo');

        await openSubmenu(user, 'Arquivo');
        expect(await screen.findByText('Novo documento')).toBeInTheDocument();
        expect(screen.getByText('Exportar')).toBeInTheDocument();
      });

      it('ignora acentos no termo e nos itens', async () => {
        const user = userEvent.setup();
        render(
          <Menu items={[{ id: 'inv', text: 'Inventário' }, { id: 'prod', text: 'Produtos' }]} search>
            <button>Abrir Menu</button>
          </Menu>
        );
        await user.click(screen.getByText('Abrir Menu'));
        const searchInput = await screen.findByTestId('search-input');

        await user.type(searchInput, 'inventario');
        expect(screen.getByText('Inventário')).toBeInTheDocument();
        expect(screen.queryByText('Produtos')).not.toBeInTheDocument();

        await user.clear(searchInput);
        await user.type(searchInput, 'invENTÁRIO');
        expect(screen.getByText('Inventário')).toBeInTheDocument();
      });

      it('mostra a mensagem de vazio quando nenhum item nem subitem casa', async () => {
        const user = userEvent.setup();
        await openSearch(user, 'inexistente');

        expect(screen.getByText('Nenhum resultado encontrado')).toBeInTheDocument();
      });
    });

    it('limpa o termo de busca quando o input é esvaziado', async () => {
      const user = userEvent.setup();
      render(
        <Menu items={mockItems} search>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      const searchInput = await screen.findByTestId('search-input');
      await user.type(searchInput, 'Item 1');

      await waitFor(() => {
        expect(screen.queryByText('Item 2')).not.toBeInTheDocument();
      });

      // Limpa o campo de busca
      await user.clear(searchInput);
      fireEvent.change(searchInput, { target: { value: '' } });

      await waitFor(() => {
        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.getByText('Item 2')).toBeInTheDocument();
      });
    });
  });

  describe('Seleção de Itens', () => {
    it('chama onItemSelect ao clicar em um item', async () => {
      const onItemSelect = vi.fn();
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} onItemSelect={onItemSelect}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));
      
      const item1 = await screen.findByText('Item 1');
      await user.click(item1);

      expect(onItemSelect).toHaveBeenCalledWith(mockItems[0]);
    });

    it('renderiza item desabilitado com atributo correto', async () => {
      const onItemSelect = vi.fn();
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} onItemSelect={onItemSelect}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));
      
      const item3 = await screen.findByText('Item 3');
      const menuItem = item3.closest('div[role="menuitem"]');
      
      expect(menuItem).toHaveAttribute('aria-disabled', 'true');
      expect(menuItem).toHaveAttribute('data-disabled');
    });

    it('marca itens selecionados corretamente', async () => {
      const user = userEvent.setup();
      const selectedItems = [mockItems[0]];

      render(
        <Menu items={mockItems} selectedItems={selectedItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        const item1 = screen.getByText('Item 1').closest('div[role="menuitem"]');
        expect(item1).toHaveAttribute('data-selected', 'true');
      });
    });

    it('marca todos os itens informados em selectedItems', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} selectedItems={[mockItems[0], mockItems[1]]}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      const item1 = (await screen.findByText('Item 1')).closest('div[role="menuitem"]');
      const item2 = screen.getByText('Item 2').closest('div[role="menuitem"]');
      expect(item1).toHaveAttribute('data-selected', 'true');
      expect(item2).toHaveAttribute('data-selected', 'true');
    });

    it('fecha o menu após selecionar um item', async () => {
      const onItemSelect = vi.fn();
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} onItemSelect={onItemSelect}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));
      
      const item1 = await screen.findByText('Item 1');
      await user.click(item1);

      await waitFor(() => {
        expect(screen.queryByText('Item 2')).not.toBeInTheDocument();
      });
    });

    it('mantém a seleção interna no modo não controlado', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));
      await user.click(await screen.findByText('Item 2'));
      await waitFor(() => expect(screen.queryByText('Item 2')).not.toBeInTheDocument());

      await user.click(screen.getByText('Abrir Menu'));

      const item2 = (await screen.findByText('Item 2')).closest('div[role="menuitem"]');
      expect(item2).toHaveAttribute('data-selected', 'true');
    });

    it('passa a refletir selectedItems quando muda de não controlado para controlado', async () => {
      const user = userEvent.setup();

      const { rerender } = render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      rerender(
        <Menu items={mockItems} selectedItems={[mockItems[1]]}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      const item2 = (await screen.findByText('Item 2')).closest('div[role="menuitem"]');
      expect(item2).toHaveAttribute('data-selected', 'true');
    });

    it('não altera a seleção no modo controlado quando o pai não atualiza selectedItems', async () => {
      const user = userEvent.setup();
      const selectedItems = [mockItems[0]];

      render(
        <Menu items={mockItems} selectedItems={selectedItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));
      await user.click(await screen.findByText('Item 2'));
      await waitFor(() => expect(screen.queryByText('Item 2')).not.toBeInTheDocument());

      await user.click(screen.getByText('Abrir Menu'));

      const item1 = (await screen.findByText('Item 1')).closest('div[role="menuitem"]');
      const item2 = screen.getByText('Item 2').closest('div[role="menuitem"]');
      expect(item1).toHaveAttribute('data-selected', 'true');
      expect(item2).not.toHaveAttribute('data-selected');
    });
  });

  describe('Foco e Teclado', () => {
    it('devolve o foco ao trigger após selecionar um item com o mouse', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      const trigger = screen.getByText('Abrir Menu');
      await user.click(trigger);
      await user.click(await screen.findByText('Item 1'));

      await waitFor(() => expect(trigger).toHaveFocus());
    });

    it('devolve o foco ao trigger após selecionar um item com o teclado', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      const trigger = screen.getByText('Abrir Menu');
      trigger.focus();
      await user.keyboard('{Enter}');
      await screen.findByText('Item 1');
      await user.keyboard('{ArrowDown}{Enter}');

      await waitFor(() => expect(trigger).toHaveFocus());
    });

    it('não abre o tooltip do trigger ao devolver o foco após seleção com o mouse', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems}>
          <Button tooltipText="Mais ações">Abrir Menu</Button>
        </Menu>
      );

      const trigger = screen.getByRole('button', { name: 'Abrir Menu' });
      await user.click(trigger);
      await user.click(await screen.findByText('Item 1'));

      await waitFor(() => expect(trigger).toHaveFocus());
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('mantém o onFocus de quem usa o Menu ao devolver o foco após seleção com o mouse', async () => {
      const user = userEvent.setup();
      const onFocus = vi.fn();

      render(
        <Menu items={mockItems}>
          <Button tooltipText="Mais ações" onFocus={onFocus}>Abrir Menu</Button>
        </Menu>
      );

      const trigger = screen.getByRole('button', { name: 'Abrir Menu' });
      await user.click(trigger);
      await screen.findByText('Item 1');
      onFocus.mockClear();
      await user.click(screen.getByText('Item 1'));

      await waitFor(() => expect(trigger).toHaveFocus());
      expect(onFocus).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('abre o tooltip do trigger ao devolver o foco após seleção com o teclado', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems}>
          <Button tooltipText="Mais ações">Abrir Menu</Button>
        </Menu>
      );

      const trigger = screen.getByRole('button', { name: 'Abrir Menu' });
      trigger.focus();
      await user.keyboard('{Enter}');
      await screen.findByText('Item 1');
      await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
      await user.keyboard('{ArrowDown}{Enter}');

      await waitFor(() => expect(trigger).toHaveFocus());
      await waitFor(() => expect(screen.getByRole('tooltip')).toBeInTheDocument());
    });

    it('foca o campo de busca ao abrir o menu pelo teclado', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} search>
          <button>Abrir Menu</button>
        </Menu>
      );

      screen.getByText('Abrir Menu').focus();
      await user.keyboard('{Enter}');

      expect(await screen.findByTestId('search-input')).toHaveFocus();
    });

    it('não foca o campo de busca ao abrir o menu com o mouse', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} search>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      expect(await screen.findByTestId('search-input')).not.toHaveFocus();
    });

    it('move o foco da busca para o primeiro item habilitado com ArrowDown', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} search>
          <button>Abrir Menu</button>
        </Menu>
      );

      screen.getByText('Abrir Menu').focus();
      await user.keyboard('{Enter}');
      await waitFor(() => expect(screen.getByTestId('search-input')).toHaveFocus());

      await user.keyboard('{ArrowDown}');

      const item1 = screen.getByText('Item 1').closest('div[role="menuitem"]');
      expect(item1).toHaveFocus();
    });

    it('devolve o foco à busca com ArrowUp no primeiro item habilitado', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} search>
          <button>Abrir Menu</button>
        </Menu>
      );

      screen.getByText('Abrir Menu').focus();
      await user.keyboard('{Enter}');
      const searchInput = await screen.findByTestId('search-input');
      await waitFor(() => expect(searchInput).toHaveFocus());

      await user.keyboard('{ArrowDown}{ArrowDown}');
      expect(screen.getByText('Item 2').closest('div[role="menuitem"]')).toHaveFocus();

      await user.keyboard('{ArrowUp}');
      expect(screen.getByText('Item 1').closest('div[role="menuitem"]')).toHaveFocus();

      await user.keyboard('{ArrowUp}');
      expect(searchInput).toHaveFocus();
    });

    it('não move o foco com ArrowUp no primeiro item quando search está desligado', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      screen.getByText('Abrir Menu').focus();
      await user.keyboard('{Enter}');
      const item1 = (await screen.findByText('Item 1')).closest('div[role="menuitem"]');
      await waitFor(() => expect(item1).toHaveFocus());

      await user.keyboard('{ArrowUp}');
      expect(item1).toHaveFocus();
    });

    it('não abre o tooltip do trigger ao fechar o menu clicando fora', async () => {
      const user = userEvent.setup();

      render(
        <div>
          <p data-testid="fora">Fora</p>
          <Menu items={mockItems}>
            <Button tooltipText="Mais ações">Abrir Menu</Button>
          </Menu>
        </div>
      );

      const trigger = screen.getByRole('button', { name: 'Abrir Menu' });
      await user.click(trigger);
      await screen.findByText('Item 1');
      await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());

      // O Radix aplica pointer-events: none no body com o menu aberto; dispara o pointerdown direto.
      const fora = screen.getByTestId('fora');
      fireEvent.pointerDown(fora, { button: 0, pointerType: 'mouse' });
      fireEvent.pointerUp(fora);
      fireEvent.click(fora);

      await waitFor(() => expect(screen.queryByText('Item 1')).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
      await new Promise((resolve) => setTimeout(resolve, 400));
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  describe('disabled', () => {
    it('não abre o menu e desabilita o trigger', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();

      render(
        <Menu items={mockItems} disabled onOpenChange={onOpenChange}>
          <Button>Abrir Menu</Button>
        </Menu>
      );

      const trigger = screen.getByRole('button', { name: 'Abrir Menu' });
      expect(trigger).toBeDisabled();
      expect(trigger).toHaveAttribute('data-disabled');

      fireEvent.pointerDown(trigger, { button: 0, pointerType: 'mouse' });
      fireEvent.keyDown(trigger, { key: 'Enter' });
      await user.keyboard('{ArrowDown}');

      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(onOpenChange).not.toHaveBeenCalled();
    });
  });

  describe('Menu com Subitens', () => {
    it('renderiza itens com children como submenu', async () => {
      const user = userEvent.setup();
      
      render(
        <Menu items={mockItemsWithChildren}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.getByText('Parent 1')).toBeInTheDocument();
        expect(screen.getByTestId('chevron-icon')).toBeInTheDocument();
      });
    });

    it('renderiza submenu com ícone e subtexto', async () => {
      const itemsWithSubMenu: MenuItemProps[] = [
        {
          id: '1',
          text: 'Parent com detalhes',
          value: 'parent',
          icon: <span>📁</span>,
          subText: 'Subtexto do parent',
          children: [
            { id: '1-1', text: 'Child 1', value: 'child-1' },
          ],
        },
      ];
      const user = userEvent.setup();
      
      render(
        <Menu items={itemsWithSubMenu}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.getByText('Parent com detalhes')).toBeInTheDocument();
        expect(screen.getByText('Subtexto do parent')).toBeInTheDocument();
        expect(screen.getByText('📁')).toBeInTheDocument();
      });
    });

    it('renderiza submenu desabilitado', async () => {
      const itemsWithDisabledSubMenu: MenuItemProps[] = [
        {
          id: '1',
          text: 'Parent desabilitado',
          value: 'parent-disabled',
          disabled: true,
          children: [
            { id: '1-1', text: 'Child 1', value: 'child-1' },
          ],
        },
      ];
      const user = userEvent.setup();
      
      render(
        <Menu items={itemsWithDisabledSubMenu}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        const parentItem = screen.getByText('Parent desabilitado').closest('[role="menuitem"]');
        expect(parentItem).toHaveAttribute('aria-disabled', 'true');
      });
    });
  });

  describe('Callbacks e Eventos', () => {
    it('chama onOpenChange quando o menu abre', async () => {
      const onOpenChange = vi.fn();
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} onOpenChange={onOpenChange}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(onOpenChange).toHaveBeenCalledWith(true);
      });
    });

    it('chama onOpenChange quando o menu fecha', async () => {
      const onOpenChange = vi.fn();
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} onOpenChange={onOpenChange}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));
      
      await waitFor(() => {
        expect(screen.getByText('Item 1')).toBeInTheDocument();
      });

      // Fecha o menu usando a tecla Escape
      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(onOpenChange).toHaveBeenCalledWith(false);
      });
    });
  });

  describe('Propriedades de Estilo e Layout', () => {
    it('aplica className customizada', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} className="custom-menu">
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        const content = document.querySelector('.custom-menu');
        expect(content).toBeInTheDocument();
      });
    });

    it('aplica maxHeight como número', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} maxHeight={300}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        const wrapper = document.querySelector('[style*="max-height"]');
        expect(wrapper).toHaveStyle({ maxHeight: '300px' });
      });
    });

    it('aplica maxHeight como string', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} maxHeight="50vh">
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        const wrapper = document.querySelector('[style*="max-height"]');
        expect(wrapper).toHaveStyle({ maxHeight: '50vh' });
      });
    });

    it('aplica escala 1.0 por padrão', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        const content = screen.getByRole('menu');
        expect(content.style.getPropertyValue('--giro-scale')).toBe('1');
      });
    });

    it('aplica escala 1.5 quando informado', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} scale={1.5}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        const content = screen.getByRole('menu');
        expect(content.style.getPropertyValue('--giro-scale')).toBe('1.5');
      });
    });

    it('aplica escala 2.0 quando informado', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems} scale={2}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        const content = screen.getByRole('menu');
        expect(content.style.getPropertyValue('--giro-scale')).toBe('2');
      });
    });

    it('aplica scale no trigger quando o children é Button', () => {
      render(
        <Menu items={mockItems} scale={2}>
          <Button>Abrir Menu</Button>
        </Menu>
      );

      const trigger = screen.getByRole('button', { name: 'Abrir Menu' });
      expect(trigger).toHaveAttribute('style', expect.stringContaining('--giro-scale: 2'));
    });
  });

  describe('Casos Extremos', () => {
    it('renderiza corretamente com lista vazia', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={[]}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.getByText('Nenhum resultado encontrado')).toBeInTheDocument();
      });
    });

    it('lida com itens sem value ou id', async () => {
      const itemsWithoutId = [{ text: 'Item sem ID' }];
      const user = userEvent.setup();

      render(
        <Menu items={itemsWithoutId}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));

      await waitFor(() => {
        expect(screen.getByText('Item sem ID')).toBeInTheDocument();
      });
    });

    it('usa chaves únicas para itens com o mesmo texto e ids diferentes', async () => {
      const user = userEvent.setup();
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

      render(
        <Menu items={[{ id: 'a', text: 'Repetido' }, { id: 'b', text: 'Repetido' }]}>
          <button>Abrir Menu</button>
        </Menu>
      );

      await user.click(screen.getByText('Abrir Menu'));
      expect(await screen.findAllByText('Repetido')).toHaveLength(2);
      expect(
        consoleError.mock.calls.some((args) => String(args[0]).includes('same key'))
      ).toBe(false);
      consoleError.mockRestore();
    });

    it('lida com múltiplas aberturas e fechamentos', async () => {
      const user = userEvent.setup();

      render(
        <Menu items={mockItems}>
          <button>Abrir Menu</button>
        </Menu>
      );

      // Abre e fecha 3 vezes
      for (let i = 0; i < 3; i++) {
        await user.click(screen.getByText('Abrir Menu'));
        
        await waitFor(() => {
          expect(screen.getByText('Item 1')).toBeInTheDocument();
        });

        await user.keyboard('{Escape}');
        
        await waitFor(() => {
          expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
        });
      }
    });
  });
});

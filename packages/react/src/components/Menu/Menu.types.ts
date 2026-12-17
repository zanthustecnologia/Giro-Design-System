import * as React from 'react';
import { ReactElement } from 'react';

import { ScalableProps } from '../../types/common.types';

/**
 * Representa um item do menu (suporta subitens aninhados)
 */
export interface MenuItemProps {
  /** ID único do item */
  id?: string;
  
  /** Texto principal do item */
  text?: string;
  
  /** Texto secundário/descrição do item */
  subText?: string;
  
  /** Estado desabilitado do item */
  disabled?: boolean;
  
  /** Ícone do item */
  icon?: React.ReactNode;
  
  /** Subitens do menu (para menus aninhados) */
  children?: MenuItemProps[];
  
  /** Valor do item */
  value?: string;
}

/**
 * Props para renderização customizada de item do menu
 */
export interface DefaultMenuItemProps {
  /** Dados do item */
  item: MenuItemProps;
  
  /** Define se o item está selecionado */
  isSelected: boolean;
  
  /** Callback executado ao selecionar o item: (item) => void */
  onSelect: (item: MenuItemProps) => void;
}

/**
 * Props do componente Menu
 * @example
 * ```tsx
 * <Menu 
 *   items={[
 *     { id: '1', text: 'Perfil', icon: <UserIcon /> },
 *     { id: '2', text: 'Configurações', icon: <SettingsIcon /> }
 *   ]}
 *   onItemSelect={(item) => handleSelect(item)}
 * >
 *   <Button>Menu</Button>
 * </Menu>
 * ```
 * @example
 * ```tsx
 * <Menu 
 *   items={menuItems}
 *   type="icon"
 *   search={true}
 *   enableInfiniteScroll={true}
 *   onScrollEnd={loadMore}
 *   maxHeight="400px"
 *   align="end"
 * />
 * ```
 */
export interface MenuProps extends ScalableProps {
  /** Array de itens do menu */
  items: MenuItemProps[];
  
  /** Elemento trigger customizado para abrir o menu */
  children?: ReactElement;
  
  /**
   * Tipo de visualização dos itens do menu.
   * - `'text'` (padrão): exibe texto e ícone lado a lado
   * - `'icon'`: exibe apenas ícones, sem texto
   */
  type?: 'text' | 'icon';
  
  /** Callback executado quando um item é selecionado: (item) => void */
  onItemSelect?: (items: MenuItemProps) => void;
  
  /** Array de itens selecionados */
  selectedItems?: MenuItemProps[];
  
  /** Habilita campo de busca */
  search?: boolean;

  /** Placeholder do campo de busca. Padrão: `"Buscar"` */
  searchPlaceholder?: string;

  /** Texto exibido quando a busca não encontra itens. Padrão: `"Nenhum resultado encontrado"` */
  noResultsText?: string;
  
  /** Alinhamento do menu */
  align?: 'start' | 'end' | 'center';
  
  /** Altura máxima do menu */
  maxHeight?: number | string;

  /**
   * @deprecated Futuramente o carregamento remoto será removido do Menu.
   * Para seleção de dados remotos, utilize o componente recomendado
   * no guia de migração.
   */
  enableInfiniteScroll?: boolean;
  
  /**
   * @deprecated Futuramente será removido do Menu.
   */
  onScrollEnd?: () => void;
  
  /**
   * @deprecated Futuramente será removido do Menu.
   */
  isLoadingMore?: boolean;
  
  /**
   * @deprecated Futuramente a busca remota será removida do Menu.
   */
  enableApiSearch?: boolean;
  
  /**
   * @deprecated Futuramente a busca remota será removida do Menu.
   */
  onApiSearch?: (searchTerm: string) => void;
  
  /** Callback executado quando o menu abre/fecha: (open) => void */
  onOpenChange?: (open: boolean) => void;
}

import { ReactNode, ReactElement } from 'react';

import { Variant, BaseProps, Locale, Side, Align } from '../../types/common.types';

import type { DateRange } from '../Calendar/Calendar.types';

export interface FilterItem {
  /** Identificador único do item (usado em `selectedIds` e `onApplyFilter`) */
  id?: BaseProps['id'];
  /** Texto principal exibido no item */
  text: string;
  /** Texto secundário exibido abaixo do texto principal */
  subText?: string;
  /** Ícone exibido à esquerda do texto */
  icon?: ReactNode;
  /** Desabilita o item, impedindo sua seleção */
  disabled?: BaseProps['disabled'];
}

export type FilterTypes = 'single' | 'multiple' | 'calendar';

/**
 * Props do componente Filter
 * @example
 * ```tsx
 * <Filter 
 *   items={filterItems}
 *   type="multiple"
 *   placeholder="Filtrar por categoria"
 *   onApplyFilter={(ids) => handleFilter(ids)}
 *   buttonText="Filtros"
 * />
 * ```
 * @example
 * ```tsx
 * <Filter 
 *   type="calendar"
 *   selectedDate={selectedDate}
 *   onDateSelect={handleDateSelect}
 *   minDate={new Date('2024-01-01')}
 *   locale="pt-br"
 *   icon={<CalendarIcon />}
 * />
 * ```
 * @example
 * ```tsx
 * <Filter 
 *   type="calendar"
 *   calendarMode="range"
 *   selectedRange={period}
 *   onRangeSelect={setPeriod}
 * />
 * ```
 */
export interface FilterProps extends BaseProps {
  /** Array de itens para filtros do tipo dropdown */
  items?: FilterItem[];
  
  /** Tipo do filtro (dropdown ou calendário) */
  type?: FilterTypes;
  
  /** IDs dos itens selecionados */
  selectedIds?: string[];
  
  /** Callback executado ao aplicar filtro: (selectedIds) => void */
  onApplyFilter?: (selectedIds: string[]) => void;
  
  /** Placeholder do campo de busca */
  placeholder?: string;
  
  /** Habilita campo de busca no dropdown */
  enableSearch?: boolean;
  
  /** Texto ou conteúdo do botão de filtro */
  buttonText?: string | ReactNode;
  
  /** Ícone do botão de filtro */
  icon?: ReactElement;
  
  /** Variante visual do botão */
  variant?: Variant;
  
  /** Callback executado ao abrir o filtro: () => void */
  onOpen?: () => void;
  
  /** Callback executado ao fechar o filtro: () => void */
  onClose?: () => void;
  
  /** Posição do popover em relação ao botão */
  side?: Side;

  /** Alinhamento do popover em relação ao botão */
  align?: Exclude<Align, 'center'>;
  
  /**
   * Modo de seleção do calendário (para tipo calendar): uma data (`single`) ou um
   * intervalo de datas (`range`). No modo `range`, use `selectedRange` e `onRangeSelect`
   * no lugar de `selectedDate` e `onDateSelect`.
   * @default 'single'
   */
  calendarMode?: 'single' | 'range';

  /** Data selecionada (para tipo calendar no modo `single`) */
  selectedDate?: Date | null;

  /** Intervalo selecionado (para tipo calendar no modo `range`) */
  selectedRange?: DateRange | null;

  /**
   * Callback executado ao selecionar um intervalo (modo `range`): (range) => void.
   * Recebe `{ from, to: undefined }` após o primeiro clique, o intervalo completo após
   * o segundo (quando o popover fecha) e `undefined` quando a seleção é desmarcada.
   */
  onRangeSelect?: (range: DateRange | undefined) => void;
  
  /** Callback executado ao selecionar data: (date) => void */
  onDateSelect?: (date: Date) => void;
  
  /** Callback executado ao limpar data: () => void */
  onClearDate?: () => void;
  
  /** Data mínima selecionável (para tipo calendar) */
  minDate?: Date;
  
  /** Data máxima selecionável (para tipo calendar) */
  maxDate?: Date;
  
  /** Idioma do calendário */
  locale?: Locale;

  /** Classe CSS opcional */
  className?: BaseProps['className'];

  /**
   * Modo de exibição do filtro
   * - `'simple'`: filtro simples com popover (padrão)
   * - `'combined'`: filtro combinado com painel lateral onde o conteúdo é composto via children
   */
  mode?: 'simple' | 'combined';

  // ─── Props exclusivas do modo combined ─────────────────────────────────────

  /** Largura do painel lateral no modo combined (ex: '400px', '50vw'). Quando omitido, usa o tamanho padrão do Drawer */
  drawerWidth?: string;

  /** Título do painel lateral (padrão: 'Filtrar') */
  title?: string;

  /** Número de filtros aplicados exibido como badge no botão */
  appliedFilterCount?: number;

  /** Conteúdo customizado no cabeçalho do Drawer */
  drawerHeaderContent?: ReactNode;

  /** Conteúdo do painel lateral no modo combined */
  children?: ReactNode;

  /** Callback ao aplicar no modo combined: () => void */
  onApply?: () => void;

  /** Callback ao limpar no modo combined: () => void */
  onClear?: () => void;
}

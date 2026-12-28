import { ChevronUp16Regular, ChevronDown16Regular } from '@fluentui/react-icons';
import clsx from 'clsx';
import { Select as SelectRadix } from 'radix-ui';
import React, { useMemo, useId, useRef, useEffect, useState } from 'react';

import CheckboxSelectItem from './components/CheckboxSelectItem';
import ExpandableSelectItem from './components/ExpandableSelectItem';
import SelectItem from './components/SelectItem';
import { useSelectLogic } from './hooks/useSelectLogic';
import styles from './Select.module.scss';
import { SelectProps } from './Select.types';
import LabelComponent from '../../shared/Label';
import Search from '../Search/Search';

const ROW_SELECTOR = '[role="option"], [data-select-row]';

const getNavigableRows = (content: HTMLElement) =>
  Array.from(content.querySelectorAll<HTMLElement>(ROW_SELECTOR)).filter(
    (row) => !row.hasAttribute('data-disabled') && row.getAttribute('aria-disabled') !== 'true'
  );
const Select: React.FC<SelectProps> = ({
  items,
  onValueChange,
  onOpenChange,
  variant,
  required = false,
  value,
  
  label,
  helperText,
  placeholder = 'Selecione',
  maxWidth,
  search = false,
  error,
  errorMessage,
  disabled = false,
  className,
  style,
  'aria-label': ariaLabel,
  'data-testid': testId,
  tooltipText,
  tooltipSide = 'bottom',
  tooltipAlign = 'start',
  onScrollEnd,
  enableInfiniteScroll,
  hasMore = true,
  isLoadingMore = false,
  onApiSearch,
  isSearching = false,
  scale = 1,
  // Depreciada e sem efeito: retirada aqui para não chegar ao DOM pelo `rest`.
  multiple: _multiple,
  ...rest
}) => {
  const componentId = useId();
  const selectId = `select-${componentId}`;
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const hasReachedEndRef = useRef<boolean>(false);
  const wasLoadingMoreRef = useRef<boolean>(false);
  const initialFocusPendingRef = useRef<boolean>(false);
  const isApiSearch = Boolean(onApiSearch);
  // `enableInfiniteScroll` (depreciada) só serve para desligar: com `false`, ignora o `onScrollEnd`.
  const isInfiniteScroll = Boolean(onScrollEnd) && enableInfiniteScroll !== false;
  const helperId = `${selectId}-helper`;
  const errorId = `${selectId}-error`;
  const {
    state,
    actions,
    refs,
    utils,
  } = useSelectLogic({
    value,
    required,
    search,
    onValueChange,
    onOpenChange,
    onApiSearch,
    isSearching,
    error,
  });

  useEffect(() => {
    if (!viewport || !isInfiniteScroll) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = viewport;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;

      if (isAtBottom && !hasReachedEndRef.current && onScrollEnd && !isLoadingMore && hasMore) {
        hasReachedEndRef.current = true;
        onScrollEnd();
      } else if (!isAtBottom && hasReachedEndRef.current) {
        hasReachedEndRef.current = false;
      }
    };

    viewport.addEventListener('scroll', handleScroll);

    return () => {
      viewport.removeEventListener('scroll', handleScroll);
    };
  }, [viewport, isInfiniteScroll, onScrollEnd, isLoadingMore, hasMore]);

  // Arma a correção do foco inicial a cada abertura (ver handleContentFocus).
  useEffect(() => {
    initialFocusPendingRef.current = state.isOpen;
  }, [state.isOpen]);

  useEffect(() => {
    if (state.isOpen && isInfiniteScroll) {
      hasReachedEndRef.current = false;
    }
  }, [state.isOpen, isInfiniteScroll]);

  useEffect(() => {
    if (wasLoadingMoreRef.current && !isLoadingMore && isInfiniteScroll) {
      hasReachedEndRef.current = false;
    }
    wasLoadingMoreRef.current = isLoadingMore;
  }, [isLoadingMore, isInfiniteScroll]);

  const displayText = useMemo(
    () => utils.getDisplayText(state.selectedValues, placeholder, variant, items),
    [state.selectedValues, placeholder, variant, items, utils]
  );

  const filteredItems = useMemo(() => {
    const termToFilter = isApiSearch ? state.searchTerm : state.searchInput;
    return utils.getFilteredItems(items, termToFilter);
  }, [items, state.searchTerm, state.searchInput, isApiSearch, utils]);

  useEffect(() => {
    if (!state.isOpen || !viewport || !isInfiniteScroll || !onScrollEnd || isLoadingMore) return;

    const timer = setTimeout(() => {
      const { scrollHeight, clientHeight } = viewport;

      if (scrollHeight <= clientHeight && !hasReachedEndRef.current && hasMore) {
        hasReachedEndRef.current = true;
        onScrollEnd();
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [state.isOpen, viewport, isInfiniteScroll, onScrollEnd, isLoadingMore, hasMore, filteredItems.length]);

  const containerStyle = useMemo(() => ({
    maxWidth: maxWidth ? `${maxWidth}px` : undefined,
    '--giro-scale': scale,
  } as React.CSSProperties), [maxWidth, scale]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    actions.setSearchInput(value);
    
    if (isApiSearch) {
      actions.setSearchTerm(value);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const isNavigationKey = ['ArrowDown', 'ArrowUp', 'Enter', 'Escape', 'Tab'].includes(e.key);
    
    if (!isNavigationKey) {
      e.stopPropagation();
      return;
    }
    
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (filteredItems.length === 0) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      e.currentTarget.blur();
      return;
    }

    if (e.key === 'Enter') {
      e.currentTarget.blur();
      return;
    } else if (e.key === 'Escape') {
      e.preventDefault();
      actions.resetSearch();
    }
  };

  const handleClear = () => {
    actions.resetSearch();
    if (onApiSearch) {
      onApiSearch('');
    }
  };

  const showError = state.hasError && state.touched;
  const showHelper = Boolean(helperText) && !showError;
  // "Campo obrigatório" só descreve o erro de obrigatoriedade. Um `error`
  // externo sem `errorMessage` mostra o `helperText` como erro (ou nada).
  const isRequiredError = required && state.selectedValues.length === 0;
  const errorText = errorMessage || (isRequiredError ? 'Campo obrigatório' : helperText);
  const describedBy = showError && errorText ? errorId : showHelper ? helperId : undefined;

  // Itens fora do Select.Item do Radix não entram na navegação por setas dele.
  const hasCustomRows =
    variant === 'checkbox' || items.some((item) => item.children && item.children.length > 0);

  const handleContentKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;

    const rows = getNavigableRows(e.currentTarget);
    if (rows.length === 0) return;

    const currentRow = (e.target as HTMLElement).closest<HTMLElement>(ROW_SELECTOR);
    const currentIndex = currentRow ? rows.indexOf(currentRow) : -1;

    const searchInput = refs.searchInputRef.current;
    if (search && searchInput && e.key === 'ArrowUp' && currentIndex === 0) {
      e.preventDefault();
      searchInput.focus();
      return;
    }

    if (!hasCustomRows) return;
    const lastIndex = rows.length - 1;

    let nextIndex: number;
    if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = lastIndex;
    else if (e.key === 'ArrowDown') nextIndex = Math.min(currentIndex + 1, lastIndex);
    else nextIndex = currentIndex === -1 ? lastIndex : Math.max(currentIndex - 1, 0);

    e.preventDefault();
    rows[nextIndex].focus();
  };

  // O Radix foca o `Select.Item` selecionado ou, sem seleção, o primeiro `Select.Item`,
  // e não conhece as linhas próprias (itens-pai e checkbox). Por isso o primeiro foco
  // de cada abertura é corrigido aqui; depois dele, setas e mouse seguem livres.
  const handleContentFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!initialFocusPendingRef.current) return;
    initialFocusPendingRef.current = false;
    if (!hasCustomRows || search) return;

    const rows = getNavigableRows(e.currentTarget);
    const initialRow =
      rows.find(
        (row) =>
          row.getAttribute('aria-selected') === 'true' ||
          row.getAttribute('data-selected') === 'true' ||
          row.getAttribute('data-state') === 'checked'
      ) ??
      rows.find((row) => row.hasAttribute('data-contains-selected')) ??
      rows[0];
    if (initialRow && initialRow !== e.target) initialRow.focus();
  };

  return (
    <SelectRadix.Root
      value={variant === 'checkbox' || (search && state.isOpen) ? '' : (state.selectedValues[0] || '')}
      onValueChange={variant === 'checkbox' ? undefined : actions.handleSingleSelect}
      required={required}
      open={state.isOpen}
      onOpenChange={actions.setOpen}
      disabled={disabled}
      {...rest}
    >
      <div
        className={clsx(styles.container, className)}
        style={{ ...containerStyle, ...style }}
        data-testid={testId}
      >
        <div className={styles.fieldContainer}>
          <div className={styles.containerLabel}>
            <LabelComponent
              htmlFor={selectId}
              required={required}
              tooltipText={tooltipText}
              tooltip={!!tooltipText}
              side={tooltipSide}
              align={tooltipAlign}
              error={showError}
              disabled={disabled}
              scale={scale}
            >
              {label}
            </LabelComponent>
            
            <SelectRadix.Trigger
              className={clsx(styles.trigger, {
                [styles.error]: showError,
                [styles.disabled]: disabled,
                [styles.hasValue]: state.selectedValues.length > 0,
                [styles.open]: state.isOpen,
              })}
              id={selectId}
              aria-label={ariaLabel}
              aria-invalid={showError || undefined}
              aria-describedby={describedBy}
              data-testid={`${testId}-trigger`}
            >
              {variant === 'checkbox' ? (
                <span className={styles.triggerText}>{displayText}</span>
              ) : (
                <SelectRadix.Value placeholder={placeholder} className={styles.placeholder}>{displayText}</SelectRadix.Value>
              )}
              <div className={styles.triggerIcon}>
                {state.isOpen ? <ChevronUp16Regular /> : <ChevronDown16Regular />}
              </div>
            </SelectRadix.Trigger>

            {showHelper && (
              <span id={helperId} className={clsx(
                styles.helper,
                {
                  [styles.disabled]: disabled
                }                
              )}>{helperText}</span>
            )}
            
            {showError && errorText && (
              <span id={errorId} className={styles.errorMessage}>
                {errorText}
              </span>
            )}
          </div>
        </div>

        <SelectRadix.Portal>
          <SelectRadix.Content
            className={styles.content}
            style={{ '--giro-scale': scale } as React.CSSProperties}
            position="popper"
            side="bottom"
            sideOffset={8}
            align="start"
            avoidCollisions={true}
            onKeyDown={handleContentKeyDown}
            onFocus={handleContentFocus}
          >
            {search && (
              <div className={styles.searchWrapper}>
                <Search
                  ref={refs.searchInputRef}
                  className={styles.search}
                  placeholder="Buscar"
                  value={state.searchInput}
                  onChange={handleSearchChange}
                  onKeyDown={handleSearchKeyDown}
                  onClear={handleClear}
                  data-testid={`${testId}-search`}
                  scale={scale}
                />
              </div>
            )}
            
            <SelectRadix.Viewport ref={setViewport} className={styles.viewport} data-testid={testId ? `${testId}-viewport` : undefined}>
              <SelectRadix.Group className={styles.group}>
                {filteredItems.length === 0 ? (
                  <div className={styles.noResults}>
                    Nenhum resultado encontrado
                  </div>
                ) : (
                  <>
                    {filteredItems.map((item) => {
                      const hasChildren = item.children && item.children.length > 0;
                      
                      if (hasChildren) {
                        return (
                          <ExpandableSelectItem
                            key={item.id || item.value}
                            item={item}
                            variant={variant}
                            selectedValues={state.selectedValues}
                            onSelect={(value) => {
                              if (variant === 'checkbox') {
                                const isSelected = state.selectedValues.includes(value);
                                actions.handleMultipleSelect(value, !isSelected);
                              } else {
                                actions.handleSingleSelect(value);
                              }
                            }}
                          />
                        );
                      }
                      
                      return variant === 'checkbox' ? (
                        <CheckboxSelectItem
                          key={item.id || item.value}
                          {...item}
                          checked={state.selectedValues.includes(item.value)}
                          onCheckedChange={(checked: boolean) =>
                            actions.handleMultipleSelect(item.value, checked)
                          }
                        />
                      ) : (
                        <SelectItem
                          key={item.id || item.value}
                          {...item}
                          variant={variant}
                          disableFocusOnHover={search}
                        />
                      );
                    })}
                    {isInfiniteScroll && isLoadingMore && (
                      <div className={styles.loadingMore}>
                        Carregando mais itens...
                      </div>
                    )}
                  </>
                )}
              </SelectRadix.Group>
            </SelectRadix.Viewport>
          </SelectRadix.Content>
        </SelectRadix.Portal>
      </div>
    </SelectRadix.Root>
  );
};

Select.displayName = 'Select';

export default Select;
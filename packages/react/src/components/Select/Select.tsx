import { ChevronUp16Regular, ChevronDown16Regular } from '@fluentui/react-icons';
import clsx from 'clsx';
import { Select as SelectRadix } from 'radix-ui';
import React, { useMemo, useId, useRef, useEffect, useState } from 'react';

import CheckboxSelectItem from './components/CheckboxSelectItem';
import ExpandableSelectItem from './components/ExpandableSelectItem';
import SelectItem from './components/SelectItem';
import { useSelectKeyboard } from './hooks/useSelectKeyboard';
import { useSelectLogic } from './hooks/useSelectLogic';
import styles from './Select.module.scss';
import { SelectProps } from './Select.types';
import LabelComponent from '../../shared/Label';
import Search from '../Search/Search';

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

  const { handleContentKeyDown, handleContentFocus } = useSelectKeyboard({
    items,
    variant,
    search,
    isOpen: state.isOpen,
    searchInputRef: refs.searchInputRef,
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
                // Com busca, o valor do Radix fica vazio enquanto a lista está aberta (para o foco
                // não sair do campo de busca). O texto do item escolhido continua no campo.
                <SelectRadix.Value placeholder={search && state.isOpen ? displayText : placeholder} className={styles.placeholder}>
                  {displayText}
                </SelectRadix.Value>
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
                          selected={state.selectedValues[0] === item.value}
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
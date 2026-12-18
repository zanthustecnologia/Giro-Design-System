import clsx from 'clsx';
import { ToggleGroup as ToggleGroupRadix } from 'radix-ui';
import React from 'react';

import Tooltip from '../../Tooltip';
import styles from '../ToggleButton.module.scss';

import type { ToggleButtonProps } from '../ToggleButton.types';

const ToggleGroup: React.FC<ToggleButtonProps> = ({
  selectionType = 'single',
  value,
  defaultValue,
  onValueChange,
  requireSelection = false,
  disabled = false,
  items = [],
  expandOnSelect: groupExpandOnSelect = false,
  className,
  id,
  size = 'lg',
  scale = 1,
  style,
  tooltipText,
  tooltipDisabledText,
  tooltipSide = 'top',
  tooltipAlign = 'center',
  mode: _mode,
  icon: _icon,
  iconOnly: _iconOnly,
  pressed: _pressed,
  defaultPressed: _defaultPressed,
  onPressedChange: _onPressedChange,
  ...rest
}) => {
  const singleValueProp = value as string | undefined;
  const singleOnValueChange = onValueChange as ((value: string) => void) | undefined;
  const isSingleControlled = singleValueProp !== undefined;

  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    (defaultValue as string | undefined) ?? '',
  );

  const handleSingleValueChange = React.useCallback(
    (next: string) => {
      if (requireSelection && !next) {
        return;
      }
      if (!isSingleControlled) {
        setUncontrolledValue(next);
      }
      singleOnValueChange?.(next);
    },
    [requireSelection, isSingleControlled, singleOnValueChange],
  );

  const rootProps =
    selectionType === 'multiple'
      ? {
          type: 'multiple' as const,
          value: value as string[] | undefined,
          defaultValue: defaultValue as string[] | undefined,
          onValueChange: onValueChange as
            | ((value: string[]) => void)
            | undefined,
        }
      : requireSelection
        ? {
            type: 'single' as const,
            value: isSingleControlled ? singleValueProp : uncontrolledValue,
            onValueChange: handleSingleValueChange,
          }
        : {
            type: 'single' as const,
            value: singleValueProp,
            defaultValue: defaultValue as string | undefined,
            onValueChange: singleOnValueChange,
          };

  const hasExpandableItems = groupExpandOnSelect || items.some((item) => item.expandOnSelect);

  const group = (
    <ToggleGroupRadix.Root
      {...rootProps}
      disabled={disabled}
      className={clsx(styles.group, { [styles.groupExpandable]: hasExpandableItems }, className)}
      id={id}
      style={{ '--giro-scale': scale, ...style } as React.CSSProperties}
      {...rest}
    >
      {items.map((item) => {
        const expandOnSelect = item.expandOnSelect ?? groupExpandOnSelect;

        return (
          <ToggleGroupRadix.Item
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={clsx(
              styles.item,
              styles[`item-${size}`],
              {
                [styles.toggleIconOnly]: item.iconOnly && !expandOnSelect,
                [styles.toggleWithIcon]: !!item.icon && !item.iconOnly && !expandOnSelect,
                [styles.itemExpandOnSelect]: expandOnSelect,
              },
            )}
            style={{ '--giro-scale': scale } as React.CSSProperties}
          >
            {expandOnSelect ? (
              <>
                {item.icon && <span className={styles.toggleIconLeft} aria-hidden="true">{item.icon}</span>}
                <span className={styles.toggleLabel}>{item.label}</span>
              </>
            ) : item.iconOnly ? (
              <span className={styles.toggleIconLeft} aria-hidden="true">{item.icon}</span>
            ) : (
              <>
                {item.icon && <span className={styles.toggleIconLeft} aria-hidden="true">{item.icon}</span>}
                {item.label}
              </>
            )}
          </ToggleGroupRadix.Item>
        );
      })}
    </ToggleGroupRadix.Root>
  );

  if (tooltipText) {
    return (
      // Desabilitado, o tooltip só abre se houver `tooltipDisabledText`, como no Button e no Label dos campos
      <Tooltip
        text={tooltipText}
        side={tooltipSide}
        align={tooltipAlign}
        disabled={disabled}
        disabledText={tooltipDisabledText}
      >
        {group}
      </Tooltip>
    );
  }

  return group;
};

export default ToggleGroup;

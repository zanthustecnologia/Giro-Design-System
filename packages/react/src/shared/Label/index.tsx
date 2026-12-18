import * as React from 'react';
import { Label } from 'radix-ui';
import styles from './index.module.scss';
import clsx from 'clsx';
import Tooltip from '../../components/Tooltip/Tooltip';
import { Info12Regular } from '@fluentui/react-icons';
import type { Side, Align } from '@/types';

interface LabelProps {
  children: React.ReactNode;
  htmlFor: string;
  required?: boolean;
  className?: string;
  tooltipText?: string;
  tooltipDisabledText?: string;
  tooltip?: boolean;
  side?: Side;
  align?: Align;
  error?: boolean;
  disabled?: boolean;
  scale?: number;
}

const LabelComponent = ({
  children,
  htmlFor,
  required = false,
  tooltip = false,
  tooltipText,
  tooltipDisabledText,
  side = 'bottom',
	align = 'start',
  className,
  error = false,
  disabled = false,
  scale = 1,
}: LabelProps) => {
  // Com texto de desabilitado a dica continua disponível, então o ícone não fica cinza
  const showDisabledIcon = disabled && !tooltipDisabledText;

  const containerStyle = {
    '--giro-scale': scale,
  } as React.CSSProperties;

  const container = (
    <div
      className={clsx(styles.labelContainer, disabled && styles.disabledContainer)}
      style={containerStyle}
    >
      <Label.Root
        className={clsx(
          styles.wrapperLabel,
          error && !disabled && styles.errorLabel,
          disabled && styles.disabledLabel,
          className
        )}
        htmlFor={htmlFor}
      >
        {children}
        {required && <span className={styles.requiredLabel}>*</span>}
      </Label.Root>
      {tooltip && (
        <span
          className={
            showDisabledIcon ? styles.disabledIcon : error && !disabled ?
            styles.errorIcon : styles.infoIcon
          }
        >
          <Info12Regular />
        </span>
      )}
    </div>
  );

  if (tooltip) {
    return (
      <Tooltip
        side={side}
        align={align}
        text={tooltipText || ''}
        disabled={disabled}
        disabledText={tooltipDisabledText}
      >
        {container}
      </Tooltip>
    );
  }

  return container;
};

export default LabelComponent;

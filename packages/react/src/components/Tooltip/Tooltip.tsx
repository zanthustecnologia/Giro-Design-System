import { Tooltip as TooltipRadix} from "radix-ui";
import clsx from 'clsx';
import React from 'react';

import styles from './Tooltip.module.scss';
import { TooltipProps } from './Tooltip.types';


const Tooltip: React.FC<TooltipProps> = ({
	children,
	text,
	side = 'bottom',
	align = 'start',
	maxWidth,
	sideOffset = 10,
	className,
	style,
	open,
	defaultOpen,
	onOpenChange,
	delayDuration,
	disableHoverableContent,
	// `disabled` vem de BaseProps mas não tem efeito no Tooltip: é descartado
	// para não virar um atributo `disabled` inválido no <div> do conteúdo.
	disabled: _disabled,
	...rest
}) => {
	return (
		<TooltipRadix.Provider>
			<TooltipRadix.Root
				open={open}
				defaultOpen={defaultOpen}
				onOpenChange={onOpenChange}
				delayDuration={delayDuration}
				disableHoverableContent={disableHoverableContent}
			>
				<TooltipRadix.Trigger asChild>
					<span className={styles.triggerWrapper}>
						{children}
					</span>
				</TooltipRadix.Trigger>
				<TooltipRadix.Portal>
					<TooltipRadix.Content
						{...rest}
						className={clsx(styles.tooltipContent, className)}
						side={side}
						align={align}
						sideOffset={sideOffset}
						style={{
							...style,
							maxWidth: maxWidth ? `${maxWidth}px` : (style?.maxWidth ?? 'auto'),
						}}
					>
						{text}
					</TooltipRadix.Content>
				</TooltipRadix.Portal>
			</TooltipRadix.Root>
		</TooltipRadix.Provider>
	);
};

export default Tooltip

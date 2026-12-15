import { Tooltip as TooltipRadix} from "radix-ui";
import clsx from 'clsx';
import React, { useLayoutEffect, useRef, useState } from 'react';

import styles from './Tooltip.module.scss';
import { TooltipProps } from './Tooltip.types';

const canBeDirectTrigger = (children: React.ReactNode): children is React.ReactElement => {
	if (!React.isValidElement(children) || children.type === React.Fragment) return false;
	return !(children.props as { disabled?: boolean }).disabled;
};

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
	disabled,
	...rest
}) => {
	const triggerRef = useRef<HTMLButtonElement>(null);
	const [refNotForwarded, setRefNotForwarded] = useState(false);
	const useWrapper = refNotForwarded || !canBeDirectTrigger(children);

	useLayoutEffect(() => {
		if (disabled || useWrapper) return;
		if (!(triggerRef.current instanceof Element)) setRefNotForwarded(true);
	});

	if (disabled) return <>{children}</>;

	const hasMaxWidth = maxWidth !== undefined || style?.maxWidth !== undefined;

	return (
		<TooltipRadix.Provider>
			<TooltipRadix.Root
				open={open}
				defaultOpen={defaultOpen}
				onOpenChange={onOpenChange}
				delayDuration={delayDuration}
				disableHoverableContent={disableHoverableContent}
			>
				{useWrapper ? (
					<TooltipRadix.Trigger asChild>
						<span className={styles.triggerWrapper}>
							{children}
						</span>
					</TooltipRadix.Trigger>
				) : (
					<TooltipRadix.Trigger asChild ref={triggerRef}>
						{children}
					</TooltipRadix.Trigger>
				)}
				<TooltipRadix.Portal>
					<TooltipRadix.Content
						{...rest}
						className={clsx(styles.tooltipContent, className)}
						side={side}
						align={align}
						sideOffset={sideOffset}
						style={{
							...style,
							...(hasMaxWidth ? { whiteSpace: style?.whiteSpace ?? 'normal' } : {}),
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

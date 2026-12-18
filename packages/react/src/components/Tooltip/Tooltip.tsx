import { Tooltip as TooltipRadix} from "radix-ui";
import clsx from 'clsx';
import React, { useLayoutEffect, useRef, useState } from 'react';

import styles from './Tooltip.module.scss';
import { TooltipProps } from './Tooltip.types';

const isSingleElement = (children: React.ReactNode): children is React.ReactElement =>
	React.isValidElement(children) && children.type !== React.Fragment;

const isDisabledElement = (children: React.ReactElement) =>
	!!(children.props as { disabled?: boolean }).disabled;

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
	disabledText,
	...rest
}) => {
	const triggerRef = useRef<HTMLButtonElement>(null);
	const [refNotForwarded, setRefNotForwarded] = useState(false);
	const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);

	// Desabilitado, o tooltip só aparece se houver `disabledText`, e mostra esse texto no lugar de `text`.
	const hasDisabledText = disabledText !== undefined && disabledText !== null && disabledText !== '';
	const isActive = !disabled || hasDisabledText;
	const content = disabled ? disabledText : text;

	// Texto solto e vários elementos sempre vão num <span>. Um elemento `disabled` também,
	// para o hover abrir a dica; com o tooltip desligado não há dica, então ele fica direto.
	const useWrapper = !isSingleElement(children)
		|| (isActive && (refNotForwarded || isDisabledElement(children)));

	useLayoutEffect(() => {
		if (!isActive || useWrapper) return;
		if (!(triggerRef.current instanceof Element)) setRefNotForwarded(true);
	});

	// `disabled` não desmonta nada: só mantém o tooltip fechado. Assim o children não é
	// remontado ao ligar/desligar (ex.: Button entrando em `loading`) e não perde o foco.
	// O Root fica sempre controlado para não alternar entre controlado e não controlado.
	const isOpen = isActive && (open ?? internalOpen);
	const handleOpenChange = (next: boolean) => {
		if (!isActive) return;
		if (open === undefined) setInternalOpen(next);
		onOpenChange?.(next);
	};

	const hasMaxWidth = maxWidth !== undefined || style?.maxWidth !== undefined;

	return (
		<TooltipRadix.Provider>
			<TooltipRadix.Root
				open={isOpen}
				onOpenChange={handleOpenChange}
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
						{content}
					</TooltipRadix.Content>
				</TooltipRadix.Portal>
			</TooltipRadix.Root>
		</TooltipRadix.Provider>
	);
};

export default Tooltip

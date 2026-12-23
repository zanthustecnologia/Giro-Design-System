import { Slot, Tooltip as TooltipRadix} from "radix-ui";
import clsx from 'clsx';
import React, { useLayoutEffect, useRef, useState } from 'react';

import styles from './Tooltip.module.scss';
import { TooltipProps } from './Tooltip.types';

const isSingleElement = (children: React.ReactNode): children is React.ReactElement =>
	React.isValidElement(children) && children.type !== React.Fragment;

const isDisabledElement = (children: React.ReactElement) =>
	!!(children.props as { disabled?: boolean }).disabled;

type TriggerChildProps = React.HTMLAttributes<HTMLElement> & { 'data-state'?: string };

// O Trigger do Radix injeta o próprio `data-state` (closed, delayed-open...) no filho, e ele
// sobrescreve o do filho (ex.: o "on" do Toggle). Aqui ele é descartado; ref e demais props
// seguem para o filho.
const TriggerChild = React.forwardRef<HTMLElement, TriggerChildProps>(
	({ 'data-state': _tooltipState, ...props }, ref) => <Slot.Root {...props} ref={ref} />
);
TriggerChild.displayName = 'TooltipTriggerChild';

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
	const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);

	// Texto solto e vários elementos sempre vão num <span>. Um elemento `disabled` também,
	// para o hover abrir a dica; com o tooltip desligado não há dica, então ele fica direto.
	const useWrapper = !isSingleElement(children)
		|| (!disabled && (refNotForwarded || isDisabledElement(children)));

	useLayoutEffect(() => {
		if (disabled || useWrapper) return;
		if (!(triggerRef.current instanceof Element)) setRefNotForwarded(true);
	});

	// `disabled` não desmonta nada: só mantém o tooltip fechado. Assim o children não é
	// remontado ao ligar/desligar (ex.: Button entrando em `loading`) e não perde o foco.
	// O Root fica sempre controlado para não alternar entre controlado e não controlado.
	const isOpen = !disabled && (open ?? internalOpen);
	const handleOpenChange = (next: boolean) => {
		if (disabled) return;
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
						<TriggerChild>{children}</TriggerChild>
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

import { Slot, Tooltip as TooltipRadix} from "radix-ui";
import clsx from 'clsx';
import React, { useState } from 'react';

import styles from './Tooltip.module.scss';
import { TooltipProps } from './Tooltip.types';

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
	asChild = false,
	...rest
}) => {
	const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);
	const [prevDisabled, setPrevDisabled] = useState(disabled);

	// Ao desabilitar, a dica aberta é fechada de vez: sem isso, `internalOpen` continuaria
	// `true` e ela reabriria sozinha ao reabilitar, mesmo com o ponteiro já fora.
	if (disabled !== prevDisabled) {
		setPrevDisabled(disabled);
		if (disabled) setInternalOpen(false);
	}

	// `disabled` não desmonta nada: só mantém o tooltip fechado. Assim o children não é
	// remontado ao ligar/desligar (ex.: Button entrando em `loading`) e não perde o foco.
	// O Root fica sempre controlado para não alternar entre controlado e não controlado.
	const isOpen = !disabled && (open ?? internalOpen);
	const handleOpenChange = (next: boolean) => {
		// Desabilitado, só o fechamento é registrado; a abertura é ignorada
		if (open === undefined && (!disabled || !next)) setInternalOpen(next);
		if (disabled) return;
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
				{/* A estrutura depende só de `asChild`, nunca de `disabled` ou do filho: trocar
				    entre "com <span>" e "sem <span>" remontaria o filho. */}
				<TooltipRadix.Trigger asChild>
					{asChild ? (
						<TriggerChild>{children}</TriggerChild>
					) : (
						<span className={styles.triggerWrapper}>{children}</span>
					)}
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

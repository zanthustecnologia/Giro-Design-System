import React from 'react';

/** Tamanho do componente: 'sm' (pequeno) ou 'lg' (grande) */
export type Size = 'sm' | 'lg';

/** Variante visual do componente: 'filled' (preenchido), 'outlined' (contorno) ou 'text' (apenas texto) */
export type Variant = 'filled' | 'outlined' | 'text';

/** Variante de cor do texto: 'neutral' (neutro), 'brand' (marca), 'color' (colorido), 'success' (sucesso) ou 'alert' (alerta) */
export type TextVariant = 'neutral' | 'brand' | 'color' | 'success' | 'alert';

/** Lado de posicionamento: 'top' (topo), 'right' (direita), 'bottom' (base) ou 'left' (esquerda) */
export type Side = 'top' | 'right' | 'bottom' | 'left';

/** Alinhamento do componente: 'start' (início), 'center' (centro) ou 'end' (fim) */
export type Align = 'start' | 'center' | 'end';

/** Props de posicionamento compartilhadas pelas configurações de tooltip dos componentes */
interface BaseTooltipConfig {
  /** Lado em que o tooltip será exibido */
  tooltipSide?: Side;
  /** Alinhamento do tooltip */
  tooltipAlign?: Align;
}

/**
 * Configuração de tooltip com texto.
 * `tooltipSide`/`tooltipAlign` só são aceitos quando há `tooltipText`.
 */
export interface WithTooltip extends BaseTooltipConfig {
  /** Texto do tooltip exibido no hover */
  tooltipText: string;
  /**
   * Texto do tooltip exibido quando o componente está desabilitado, no lugar de `tooltipText`.
   * Sem ele, o tooltip não aparece com o componente desabilitado.
   */
  tooltipDisabledText?: string;
}

/** Configuração sem tooltip. */
export interface WithoutTooltip {
  tooltipText?: never;
  tooltipDisabledText?: never;
  tooltipSide?: never;
  tooltipAlign?: never;
}

/**
 * Configuração de tooltip dos componentes que aceitam `tooltipText`
 * (`Button`, `Select`, `TextField`, `TextArea`, `ToggleButton`).
 * Pode ter tooltip com texto (e opcionalmente side/align) ou sem tooltip.
 */
export type TooltipConfig = WithTooltip | WithoutTooltip;

/** Posição horizontal de um elemento secundário: 'right' (direita), 'left' (esquerda) ou 'both' (ambos os lados) */
export type Position = 'right' | 'left' | 'both';

export type Scale = 1 | 1.5 | 2;

/** Localidade do componente: 'pt-br' (Português do Brasil) ou 'en-us' (Inglês dos EUA) */
export type Locale = 'pt-br' | 'en-us';

/** Props base compartilhadas por todos os componentes do design system */
export interface BaseProps {
  /** Identificador único do elemento HTML */
  id?: string;
  /** Classes CSS adicionais a serem aplicadas ao componente */
  className?: string;
  /** Quando `true`, desabilita interações com o componente */
  disabled?: boolean;
}

/** Props para componentes que suportam escala visual (1, 1.5 ou 2) */
export interface ScalableProps extends BaseProps {
  /** Escala visual do componente */
  scale?: Scale;
  /** Estilos CSS inline adicionais */
  style?: React.CSSProperties;
}

/** CSS custom properties injetadas via style para controle de escala */
export type ScaleCSSProperties = React.CSSProperties & {
  '--giro-scale'?: Scale;
};

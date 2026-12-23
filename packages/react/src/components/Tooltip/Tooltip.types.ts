import React from 'react';
import { BaseProps, Side, Align } from '@/types';

export interface TooltipProps extends BaseProps {
  /** Conteúdo textual exibido dentro do tooltip */
  text: React.ReactNode;

  /** Lado em que o tooltip aparece em relação ao elemento filho. @default 'bottom' */
  side?: Side;

  /** Alinhamento do tooltip em relação ao elemento filho. @default 'start' */
  align?: Align;

  /** Deslocamento em pixels no eixo lateral (side) entre o tooltip e o elemento filho. @default 10 */
  sideOffset?: number;

  /** Deslocamento em pixels no eixo de alinhamento */
  alignOffset?: number;

  /**
   * Quando `true`, a dica não abre (nem por hover, foco ou `open`/`defaultOpen`) e o
   * `children` não recebe `aria-describedby`. O `children` continua montado no mesmo
   * lugar, então ligar e desligar não o remonta nem tira o foco dele.
   * Use para não exibir a dica em componentes desabilitados ou ocupados. @default false
   */
  disabled?: boolean;

  /**
   * Largura máxima do tooltip em pixels. Tem precedência sobre `style.maxWidth`.
   * Com largura máxima (por esta prop ou por `style.maxWidth`) o texto quebra linha.
   */
  maxWidth?: number;

  /** Estilos inline do conteúdo do tooltip, mesclados com o `maxWidth` calculado */
  style?: React.CSSProperties;

  /**
   * Elemento que dispara o tooltip ao hover e ao foco. Por padrão fica dentro de um
   * `<span>`, que recebe o `aria-describedby`. Com `asChild`, o próprio filho é o trigger.
   */
  children: React.ReactNode;

  /**
   * Usa o filho como trigger, sem o `<span>`: ele recebe o `aria-describedby` e o leitor de
   * tela anuncia a dica no elemento focado. O filho precisa ser um único elemento que
   * repasse `ref` e props ao DOM (como `<button>` ou `Button`). Um elemento `disabled` nativo
   * não dispara eventos de ponteiro, então o hover não abre a dica nele. @default false
   */
  asChild?: boolean;

  /** Classe CSS opcional */
  className?: string;

  /** Estado de abertura controlado. Use junto com `onOpenChange`. */
  open?: boolean;

  /** Estado de abertura inicial quando não controlado. @default false */
  defaultOpen?: boolean;

  /** Chamado quando o estado de abertura muda */
  onOpenChange?: (open: boolean) => void;

  /** Tempo em milissegundos entre o hover no elemento e a abertura do tooltip. @default 700 */
  delayDuration?: number;

  /**
   * Quando `true`, o tooltip fecha assim que o ponteiro sai do elemento,
   * mesmo que vá para cima do próprio tooltip. @default false
   */
  disableHoverableContent?: boolean;
}

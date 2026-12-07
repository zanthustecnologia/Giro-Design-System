import React from 'react';

import { TooltipConfig } from '../../types/common.types';

import type { VirtualKeyboardType } from '../VirtualKeyboard/VirtualKeyboard.types';

/**
 * Configuração de tooltip do TextArea.
 * Alias de `TooltipConfig` (ver `types/common.types.ts`), mantido por compatibilidade.
 */
export type TextAreaTooltipConfig = TooltipConfig;

/**
 * Props base do componente TextArea.
 */
interface TextAreaPropsBase extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'onChange' | 'value'
> {
  /** Valor controlado do campo */
  value?: string;

  /** Callback executado quando o valor muda: (value) => void */
  onChange?: (value: string) => void;

  /** Label do campo */
  label?: string;

  /** Texto de ajuda exibido abaixo do campo */
  helperText?: string;

  /**
   * Mensagem de erro exibida no campo.
   * Usada tanto pela validação interna (required, etc.)
   * quanto pelo controle externo via formulários (react-hook-form, formik, etc.)
   */
  errorMessage?: string;

  /** Sinaliza erro externo para controle via formulários (react-hook-form, formik, etc.) */
  error?: boolean;

  /** Controla o redimensionamento do textarea */
  resize?: 'none' | 'vertical' | 'both';

  /** Exibe contador de caracteres (requer maxLength) */
  charCount?: boolean;

  /** Altura do textarea em pixels */
  height?: number;

  /** Classe CSS opcional */
  className?: string;

  /** Tipo do teclado virtual (padrão: undefined = desabilitado) */
  virtualKeyboard?: VirtualKeyboardType;
}

/**
 * Props completas do TextArea, incluindo a configuração de tooltip.
 *
 * O tooltip é ativado automaticamente quando `tooltipText` é informado,
 * e as props `tooltipSide` e `tooltipAlign` ficam disponíveis para posicionamento.
 */
export type TextAreaProps = TextAreaPropsBase & TextAreaTooltipConfig;

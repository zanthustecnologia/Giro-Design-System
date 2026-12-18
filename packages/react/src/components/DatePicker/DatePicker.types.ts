import { Locale, ScalableProps, Side, Align } from '../../types/common.types';

import type { DateRange } from '../Calendar/Calendar.types';

/** Props comuns aos modos `single` e `range` do DatePicker */
interface DatePickerBaseProps extends ScalableProps {
  /** Idioma para formatação da data */
  locale?: Locale;

  /** Posição do calendário em relação ao campo */
  calendarSide?: Side;

  /** Alinhamento do calendário em relação ao campo */
  calendarAlign?: Exclude<Align, 'center'>;

  /** Texto de ajuda exibido abaixo do campo */
  helperText?: string;

  /** Define se o campo é obrigatório */
  required?: boolean;

  /** Label do campo de data */
  label?: string;

  /** Sinaliza erro externo para controle via formulários (react-hook-form, formik, etc.) */
  error?: boolean;

  /**
   * Mensagem exibida no lugar do `helperText` quando `error` é `true`.
   * Tem prioridade sobre os erros internos de validação ("Data inválida", "Data fora do intervalo
   * permitido" e, no modo `range`, "A data final não pode ser anterior à inicial"), como no
   * `TextField`: prioridade erro externo > validação interna > `helperText`.
   */
  errorMessage?: string;

  /** Data mínima selecionável */
  minDate?: Date;

  /** Data máxima selecionável */
  maxDate?: Date;

  /** Define se o calendário pode ser aberto ao clicar/focar no campo */
  showCalendar?: boolean;

  /**
   * ID do campo de data (o `<input>`). Use com um `<label htmlFor>` externo ou para focar o campo.
   * Quando omitido, é gerado automaticamente.
   */
  id?: string;

  /** ID para testes automatizados */
  'data-testid'?: string;
}

/**
 * Props do DatePicker no modo `single` (padrão): seleciona uma data.
 * @example
 * ```tsx
 * <DatePicker
 *   label="Data de nascimento"
 *   value={birthDate}
 *   onChange={setBirthDate}
 *   locale="pt-br"
 * />
 * ```
 */
export interface DatePickerSingleProps extends DatePickerBaseProps {
  /**
   * Modo de seleção: uma data (`single`) ou um intervalo de datas (`range`).
   * @default 'single'
   */
  mode?: 'single';

  /** Valor controlado da data */
  value?: Date | null;

  /** Valor inicial para modo não controlado */
  defaultValue?: Date | null;

  /** Callback executado quando a data muda: (date) => void */
  onChange?: (date: Date | null) => void;
}

/**
 * Props do DatePicker no modo `range`: seleciona um intervalo de datas.
 *
 * Pelo calendário, o primeiro clique define o início e o segundo, o fim. Pelo
 * campo, digite as duas datas (`DD/MM/AAAA - DD/MM/AAAA`).
 * @example
 * ```tsx
 * <DatePicker
 *   mode="range"
 *   label="Período"
 *   value={period}
 *   onChange={setPeriod}
 * />
 * ```
 */
export interface DatePickerRangeProps extends DatePickerBaseProps {
  /**
   * Modo de seleção: uma data (`single`) ou um intervalo de datas (`range`).
   * @default 'single'
   */
  mode: 'range';

  /**
   * Valor controlado do intervalo. Enquanto só o início foi escolhido,
   * `to` fica `undefined`.
   */
  value?: DateRange | null;

  /** Intervalo inicial para modo não controlado */
  defaultValue?: DateRange | null;

  /**
   * Callback executado quando o intervalo muda: (range) => void.
   * Recebe `{ from, to: undefined }` quando só o início foi escolhido no
   * calendário e `null` quando o campo é limpo ou o intervalo digitado é inválido.
   */
  onChange?: (range: DateRange | null) => void;
}

/**
 * Props do componente DatePicker
 * @example
 * ```tsx
 * <DatePicker
 *   label="Data de início"
 *   required
 *   helperText="Selecione a data de início do projeto"
 *   minDate={new Date()}
 *   calendarSide="right"
 *   error={!!errors.startDate}
 *   errorMessage={errors.startDate?.message}
 * />
 * ```
 */
export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

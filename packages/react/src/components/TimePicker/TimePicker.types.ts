import type { Align, Locale, ScalableProps, Side } from '../../types/common.types';

/**
 * Props do componente TimePicker
 *
 * O valor é sempre um texto "HH:mm" em 24 h (como o `<input type="time">`), em qualquer `locale`.
 * O `locale` muda só o que a pessoa vê: 24 h em `pt-br` e 12 h com AM/PM em `en-us`.
 *
 * @example
 * ```tsx
 * <TimePicker
 *   label="Horário de retirada"
 *   helperText="Das 08:00 às 18:00"
 *   minTime="08:00"
 *   maxTime="18:00"
 *   minuteStep={15}
 *   value={horario}
 *   onChange={setHorario}
 * />
 * ```
 */
export interface ITimePickerProps extends ScalableProps {
  /** Idioma: 'pt-br' mostra 24 h; 'en-us' mostra 12 h com AM/PM */
  locale?: Locale;

  /** Label do campo */
  label?: string;

  /** Texto de ajuda exibido abaixo do campo. Use para dizer a faixa permitida. */
  helperText?: string;

  /** Define se o campo é obrigatório */
  required?: boolean;

  /** Valor controlado, em "HH:mm" (24 h). `null` deixa o campo vazio. */
  value?: string | null;

  /** Valor inicial para o modo não controlado, em "HH:mm" (24 h) */
  defaultValue?: string | null;

  /**
   * Chamado quando o horário muda: ao Salvar na caixa ou ao terminar de digitar um horário válido.
   * Recebe "HH:mm" (24 h), ou `null` quando o campo fica vazio ou o horário digitado é inválido.
   */
  onChange?: (value: string | null) => void;

  /** Chamado quando o campo perde o foco */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /** Mostra o campo em estado de erro */
  error?: boolean;

  /** Mensagem exibida quando `error` é `true` */
  errorMessage?: string;

  /**
   * Primeiro horário permitido, em "HH:mm" (24 h).
   * A faixa fica dentro do mesmo dia: `minTime` precisa ser menor ou igual a `maxTime`
   * (uma faixa que cruza a meia-noite, como 22:00–02:00, não é suportada).
   */
  minTime?: string;

  /** Último horário permitido, em "HH:mm" (24 h). Precisa ser maior ou igual a `minTime`. */
  maxTime?: string;

  /** Passo da coluna de horas (1 = todas as horas) */
  hourStep?: number;

  /** Passo da coluna de minutos (ex.: 15 mostra 00, 15, 30 e 45) */
  minuteStep?: number;

  /** Define se a caixa de seleção pode ser aberta. Com `false`, o horário só é digitado. */
  showPicker?: boolean;

  /** Posição da caixa em relação ao campo: embaixo ou em cima */
  pickerSide?: Extract<Side, 'top' | 'bottom'>;

  /** Alinhamento da caixa em relação ao campo */
  pickerAlign?: Exclude<Align, 'center'>;

  /** Nome do campo em formulários HTML. O valor enviado é "HH:mm" (24 h). */
  name?: string;

  /** ID para testes automatizados */
  'data-testid'?: string;
}

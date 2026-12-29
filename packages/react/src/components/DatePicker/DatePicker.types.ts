import { Locale, ScalableProps, Side, Align } from '../../types/common.types';

/**
 * Props do componente DatePicker
 * @example
 * ```tsx
 * <DatePicker 
 *   label="Data de nascimento"
 *   value={birthDate}
 *   onChange={setBirthDate}
 *   locale="pt-br"
 * />
 * ```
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
export interface DatePickerProps extends ScalableProps {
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
  
  /** Valor controlado da data */
  value?: Date | null;
  
  /** Valor inicial para modo não controlado */
  defaultValue?: Date | null;
  
  /** Callback executado quando a data muda: (date) => void */
  onChange?: (date: Date | null) => void;
  
  /** Sinaliza erro externo para controle via formulários (react-hook-form, formik, etc.) */
  error?: boolean;

  /**
   * Mensagem exibida no lugar do `helperText` quando `error` é `true`.
   * Tem prioridade sobre os erros internos de validação ("Data inválida", "Data fora do intervalo
   * permitido"), como no `TextField`: prioridade erro externo > validação interna > `helperText`.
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

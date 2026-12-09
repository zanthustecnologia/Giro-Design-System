/**
 * Tipos de uma seção com menu lateral (Fundamentos, Giro e IA): a visão geral sozinha e as
 * outras páginas em grupos. O SectionLayout monta o menu, a trilha e o "anterior / próximo".
 */
export interface SectionGroup<Id extends string = string> {
  id: Id;
  label: string;
  description: string;
}

export interface SectionPage<Id extends string = string> {
  /** Parte final do endereço; vazio é a visão geral. */
  slug: string;
  label: string;
  description: string;
  /** Grupo da página. A visão geral não tem grupo. */
  group?: Id;
  /** Página já publicada. As outras aparecem no menu como "em breve". */
  ready: boolean;
}

export interface Section {
  /** Nome da seção: título do menu, da trilha e da visão geral. */
  title: string;
  /** Nome da visão geral na aba, quando o título já tem o Giro ("Giro e IA" vira "IA · Giro"). */
  tab?: string;
  pages: SectionPage[];
  groups: SectionGroup[];
  /** Endereço de uma página pelo slug. */
  href: (slug: string) => string;
}

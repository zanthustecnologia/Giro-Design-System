/** Remove acentos e outros diacríticos: "Inventário" -> "Inventario". */
const stripDiacritics = (text: string): string =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/**
 * Normaliza um texto para busca: minúsculas e sem acentos, para "inventario" encontrar
 * "Inventário" e vice-versa. Valores que não são texto nem primitivos viram string vazia.
 */
export const normalizeText = (text: React.ReactNode): string => {
  if (
    typeof text === 'string' ||
    typeof text === 'number' ||
    typeof text === 'bigint' ||
    typeof text === 'boolean'
  ) {
    return stripDiacritics(text.toString().toLowerCase());
  }
  return '';
};

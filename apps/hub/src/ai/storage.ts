/**
 * O armazenamento do navegador pode estar bloqueado (navegação privada, política da empresa,
 * cota cheia) ou guardar um valor inválido. Quem lê recebe o padrão; quem grava fica sabendo se
 * gravou. Assim nenhuma ilha cai por causa dele.
 */
type Area = 'session' | 'local';

const area = (name: Area) => (name === 'session' ? window.sessionStorage : window.localStorage);

/** O texto guardado, ou `null` se não há (ou se não dá para ler). */
export function storedText(name: Area, key: string): string | null {
  try {
    return area(name).getItem(key);
  } catch {
    return null;
  }
}

/** Grava e diz se conseguiu. O que só pode acontecer uma vez por sessão usa a resposta. */
export function storeText(name: Area, key: string, value: string): boolean {
  try {
    area(name).setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

/** Uma lista guardada em JSON; o que não for do tipo esperado fica de fora. */
export function storedList<T>(name: Area, key: string, isItem: (value: unknown) => value is T): T[] {
  try {
    const value: unknown = JSON.parse(storedText(name, key) ?? '[]');
    return Array.isArray(value) ? value.filter(isItem) : [];
  } catch {
    return [];
  }
}

export const isNumber = (value: unknown): value is number => typeof value === 'number';
export const isString = (value: unknown): value is string => typeof value === 'string';

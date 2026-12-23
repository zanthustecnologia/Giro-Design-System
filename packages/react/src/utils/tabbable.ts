/**
 * Utilitários para encontrar elementos que entram na ordem de `Tab` da página.
 *
 * Usados por componentes que controlam o foco fora do fluxo normal, como o `DatePicker`, cujo
 * calendário é renderizado num Portal e precisa devolver o `Tab` ao componente seguinte ao campo.
 */

const TABBABLE_SELECTOR = [
  'a[href]',
  'button:not(:disabled)',
  'input:not(:disabled):not([type="hidden"])',
  'select:not(:disabled)',
  'textarea:not(:disabled)',
  '[tabindex]',
  '[contenteditable="true"]',
].join(', ');

/**
 * O navegador não foca elementos não renderizados: `display: none` no próprio elemento ou em um
 * ancestral (menu responsivo, accordion fechado) ou `visibility: hidden`/`collapse`.
 * Usa o `checkVisibility` nativo quando existe; senão (ex.: jsdom) confere os estilos computados.
 */
const isRendered = (el: HTMLElement) => {
  if (typeof el.checkVisibility === 'function') {
    return el.checkVisibility({ visibilityProperty: true });
  }
  const view = el.ownerDocument.defaultView;
  if (!view) return true;
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    if (view.getComputedStyle(node).display === 'none') return false;
  }
  const { visibility } = view.getComputedStyle(el);
  return visibility !== 'hidden' && visibility !== 'collapse';
};

/**
 * Fora da ordem de `Tab`: `tabindex` negativo, guardas de foco do Radix, conteúdo `inert`,
 * `hidden` ou `aria-hidden`, e elementos não renderizados.
 */
const isTabbable = (el: HTMLElement) =>
  el.tabIndex >= 0 &&
  !el.hasAttribute('data-radix-focus-guard') &&
  !el.closest('[inert], [hidden], [aria-hidden="true"]') &&
  isRendered(el);

/**
 * Lista os elementos de `root` que entram na ordem de `Tab`, na ordem do documento.
 *
 * Considera links, botões e campos habilitados, elementos com `tabindex` e `contenteditable`.
 * Descarta `tabindex` negativo, guardas de foco do Radix (`data-radix-focus-guard`), conteúdo
 * dentro de `[inert]`, `[hidden]` ou `[aria-hidden="true"]` e elementos ocultos por CSS.
 * Não reordena por `tabindex` positivo.
 *
 * @param root - Elemento ou documento onde procurar. `null`/`undefined` retorna lista vazia.
 * @returns Os elementos focáveis por `Tab`, na ordem em que aparecem no DOM.
 */
export const getTabbablesIn = (root: ParentNode | null | undefined): HTMLElement[] =>
  Array.from(root?.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR) ?? []).filter(isTabbable);

/**
 * Próximo elemento da ordem de `Tab` da página depois de `reference`, ignorando o que estiver
 * dentro de `exclude`. Usado para sair de um conteúdo renderizado em Portal (ex.: o calendário
 * do `DatePicker`) indo para o componente seguinte ao campo, como se o foco estivesse nele.
 *
 * @param reference - Elemento a partir do qual procurar (ex.: o `<input>` do campo).
 * @param exclude - Contêiner cujos elementos são ignorados (ex.: o conteúdo do Portal).
 * @returns O próximo elemento focável por `Tab`, ou `null` se `reference` for `null`/`undefined`,
 * não estiver na ordem de `Tab` ou for o último dela.
 */
export const getNextTabbableAfter = (
  reference: Element | null | undefined,
  exclude?: Element | null
): HTMLElement | null => {
  if (!reference) return null;
  const tabbables = getTabbablesIn(reference.ownerDocument).filter((el) => !exclude?.contains(el));
  const index = tabbables.indexOf(reference as HTMLElement);
  return index === -1 ? null : (tabbables[index + 1] ?? null);
};

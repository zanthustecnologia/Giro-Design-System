/**
 * Retorna o botão de dia que deve receber o foco ao entrar na grade do calendário.
 *
 * O react-day-picker aplica roving tabindex: só o dia "alvo" (focado > selecionado > hoje >
 * primeiro habilitado) recebe tabindex="0". Ignora as cópias usadas na animação de troca de mês
 * (marcadas com aria-hidden) e qualquer conteúdo inerte.
 */
const getCalendarDayFocusTarget = (
  root: ParentNode | null | undefined
): HTMLButtonElement | null =>
  Array.from(
    root?.querySelectorAll<HTMLButtonElement>('[role="grid"] button[tabindex="0"]') ?? []
  ).find((el) => !el.closest('[aria-hidden="true"], [inert]')) ?? null;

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

const isTabbable = (el: HTMLElement) =>
  el.tabIndex >= 0 &&
  !el.hasAttribute('data-radix-focus-guard') &&
  !el.closest('[inert], [hidden], [aria-hidden="true"]') &&
  isRendered(el);

export const getTabbablesIn = (root: ParentNode | null | undefined): HTMLElement[] =>
  Array.from(root?.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR) ?? []).filter(isTabbable);

/**
 * Elemento que recebe o foco ao entrar no calendário: o dia alvo (ver
 * `getCalendarDayFocusTarget`) ou, quando nenhum dia do mês exibido está habilitado (ex.: `minDate`
 * daqui a dois meses), o botão do ano, que leva a qualquer mês e serve tanto para `minDate` quanto
 * para `maxDate`. Sem ele, o primeiro controle habilitado. Assim o teclado sempre chega à
 * navegação de mês.
 */
export const getCalendarFocusTarget = (root: ParentNode | null | undefined): HTMLElement | null => {
  const tabbables = getTabbablesIn(root);
  return (
    getCalendarDayFocusTarget(root) ??
    tabbables.find((el) => el.hasAttribute('data-calendar-year-button')) ??
    tabbables[0] ??
    null
  );
};

/**
 * Próximo elemento da ordem de Tab da página depois de `reference`, ignorando o que estiver
 * dentro de `exclude` (ex.: o calendário renderizado no Portal). Usado para sair do calendário
 * com Tab indo para o componente seguinte ao campo, como se o foco estivesse no input.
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

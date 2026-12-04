/**
 * Retorna o botão de dia que deve receber o foco ao entrar na grade do calendário.
 *
 * O react-day-picker aplica roving tabindex: só o dia "alvo" (focado > selecionado > hoje >
 * primeiro habilitado) recebe tabindex="0". Ignora as cópias usadas na animação de troca de mês
 * (marcadas com aria-hidden) e qualquer conteúdo inerte.
 */
export const getCalendarDayFocusTarget = (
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
 * Próximo elemento da ordem de Tab da página depois de `reference`, ignorando o que estiver
 * dentro de `exclude` (ex.: o calendário renderizado no Portal). Usado para sair do calendário
 * com Tab indo para o componente seguinte ao campo, como se o foco estivesse no input.
 */
export const getNextTabbableAfter = (
  reference: Element | null | undefined,
  exclude?: Element | null
): HTMLElement | null => {
  if (!reference) return null;
  const tabbables = Array.from(
    reference.ownerDocument.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR)
  ).filter(
    (el) =>
      el.tabIndex >= 0 &&
      !exclude?.contains(el) &&
      // Os "focus guards" do Radix são spans invisíveis com tabindex=0 no início/fim do <body>,
      // removidos quando o popover fecha: focar neles deixaria o foco perdido no <body>
      !el.hasAttribute('data-radix-focus-guard') &&
      !el.closest('[inert], [hidden], [aria-hidden="true"]')
  );
  const index = tabbables.indexOf(reference as HTMLElement);
  return index === -1 ? null : (tabbables[index + 1] ?? null);
};

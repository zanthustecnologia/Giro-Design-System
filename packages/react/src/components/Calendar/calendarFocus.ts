import { getTabbablesIn } from '../../utils/tabbable';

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

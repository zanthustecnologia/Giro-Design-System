/**
 * Contraste WCAG entre tokens de cor (texto sobre superfície), nos dois temas.
 * Usado pela página de Cores e pela de Acessibilidade.
 */
import { resolvedValue, type Theme } from './tokens';

/** Pares texto/superfície documentados (mesmos da documentação do Storybook). */
export const CONTRAST_PAIRS: [string, string][] = [
  ['color.text.primary', 'color.surface.default'],
  ['color.text.secondary', 'color.surface.default'],
  ['color.text.placeholder', 'color.surface.default'],
  ['color.text.brand', 'color.surface.default'],
  ['color.text.success', 'color.surface.default'],
  ['color.text.alert', 'color.surface.default'],
  ['color.text.onBrand', 'color.surface.brand.default'],
  ['color.text.onSuccess', 'color.surface.success.default'],
  ['color.text.onAlert', 'color.surface.alert.default'],
  ['color.text.inverse', 'color.surface.inverse'],
];

export const THEMES: { id: Theme; label: string }[] = [
  { id: 'light', label: 'Claro' },
  { id: 'dark', label: 'Escuro' },
];

/** Mínimos da WCAG 2.2. */
export const AA_TEXT = 4.5;
export const AA_LARGE = 3;
export const AAA_TEXT = 7;

const HEX6 = /^#[0-9a-f]{6}$/i;

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razão de contraste entre duas cores hex (0 quando o valor não é hex de 6 dígitos). */
export function contrast(a: string, b: string) {
  if (!HEX6.test(a) || !HEX6.test(b)) return 0;
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Razão truncada em uma casa ("6,9:1"), para nunca parecer melhor do que é. */
export const formatRatio = (ratio: number) => `${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1`;

/** Contraste de um par de tokens num tema, com as cores resolvidas. */
export function pairContrast(fg: string, bg: string, theme: Theme) {
  const color = resolvedValue(fg, theme);
  const background = resolvedValue(bg, theme);
  return { color, background, ratio: contrast(color, background) };
}

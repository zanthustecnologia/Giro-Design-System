/**
 * Marca do produto (multimarcas) no Hub. O produto sobrescreve só tokens core: a escala da
 * marca (primária e secundária), as escalas de feedback (sucesso e alerta) e a família
 * tipográfica. Por padrão os mesmos valores valem nos dois temas; opcionalmente, o tema
 * escuro tem valores próprios. Editada no Playground de temas (/temas), salva no navegador
 * e aplicada no Hub inteiro (script inline do Layout + BrandFab).
 *
 * O contrato (escalas, passos, valores do Giro, pares de contraste, fonte) vem do
 * @giro-ds/tokens (src/brand/contract.json), o mesmo que gera o GiroBrand do Flutter.
 */
import contract from '@giro-ds/tokens/build/brand/contract.json';

// Mesma chave do antigo apps/theme-playground: quem já gerou uma marca não a perde.
export const BRAND_KEY = 'giro-playground-brand';
/** O CSS pronto da marca, lido pelo script inline do Layout antes da primeira pintura. */
export const BRAND_CSS_KEY = 'giro-playground-brand-css';

/** Disparado no window quando a marca muda nesta aba (detail: a marca aplicada). */
export const BRAND_EVENT = 'giro-brand-change';

/**
 * Versão do contrato de marca (README do @giro-ds/tokens). Mudou a lista de tokens → nova
 * versão. A 5 deixou as quatro escalas com os mesmos tons, de 100 a 700.
 */
export const BRAND_CONTRACT_VERSION = contract.version;

export type ScaleId = 'primary' | 'secondary' | 'success' | 'alert';
export type StepId = '100' | '200' | '300' | '400' | '500' | '600' | '700' | 'on';
export type Scale = Record<string, string>;
export type Palette = Record<ScaleId, Scale>;
export type Theme = 'light' | 'dark';
export interface BrandFont {
  family: string;
  /** A fonte vem do Google Fonts (senão, o produto hospeda os arquivos). */
  googleFonts: boolean;
}
export interface Brand extends Palette {
  font: BrandFont;
  /** Valores próprios do tema escuro; null = o escuro usa os mesmos do claro. */
  dark: Palette | null;
}

export interface ScaleDef {
  id: ScaleId;
  title: string;
  kind: 'brand' | 'feedback';
  steps: [StepId, string][];
}

export const SCALES: ScaleDef[] = contract.scales.map((scale) => ({
  id: scale.id as ScaleId,
  title: scale.title,
  kind: scale.kind as ScaleDef['kind'],
  steps: scale.steps.map(({ step, role }): [StepId, string] => [step as StepId, role]),
}));
export const BRAND_SCALES = SCALES.filter((def) => def.kind === 'brand');
export const FEEDBACK_SCALES = SCALES.filter((def) => def.kind === 'feedback');
export const scaleDef = (id: ScaleId) => SCALES.find((def) => def.id === id)!;

/** Família padrão do Giro (já carregada pelo giro-tokens.css). */
export const GIRO_FONT: BrandFont = { family: contract.font.family, googleFonts: true };

/** Fontes do Google Fonts com os 3 pesos usados pelo Giro (400, 500 e 700). */
export const FONT_OPTIONS = [
  'Figtree',
  'Inter',
  'Roboto',
  'Open Sans',
  'Montserrat',
  'Poppins',
  'Nunito Sans',
  'DM Sans',
  'Work Sans',
  'IBM Plex Sans',
  'Source Sans 3',
  'Manrope',
  'Rubik',
];
const FONT_WEIGHTS = contract.font.weights.join(';');
const FONT_NAME = /^[A-Za-z0-9][A-Za-z0-9 -]*$/;

/** Valores do Giro (os tokens core do @giro-ds/tokens). */
export const GIRO_PALETTE = Object.fromEntries(
  contract.scales.map((scale) => [scale.id, Object.fromEntries(scale.steps.map(({ step, giro }) => [step, giro]))]),
) as Palette;

export const GIRO_BRAND: Brand = { ...GIRO_PALETTE, font: GIRO_FONT, dark: null };

/** Fundos de página dos dois temas (background.default). */
export const PAGE_BACKGROUND: Record<Theme, string> = contract.background;
/** Candidatos ao "on" gerado (o de maior contraste sobre o 500). */
const ON_CANDIDATES = ['#FFFFFF', '#111119'];
export const MIN_CONTRAST = contract.minContrast;

export const HEX = /^#[0-9a-f]{6}$/i;

/* ---------- Passos calculados ---------- */

type Mix = [string, string, number];
/** Passos com cálculo próprio no contrato (o 200 é o meio do caminho entre o 100 e o 300). */
const MIXES = Object.fromEntries(
  contract.scales.map((scale) => [
    scale.id,
    scale.steps.flatMap((step) => ('mix' in step && step.mix ? [[step.step, step.mix as Mix] as const] : [])),
  ]),
) as Record<ScaleId, (readonly [string, Mix])[]>;

/** Mistura em sRGB com 8 bits por canal: a mesma do @giro-ds/tokens (mixHex) e do GiroBrand. */
export function mixHex(a: string, b: string, t: number) {
  const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [x, y] = [channels(a), channels(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

const mixOf = (colors: Scale, [a, b, t]: Mix) =>
  HEX.test(colors[a] ?? '') && HEX.test(colors[b] ?? '') ? mixHex(colors[a], colors[b], t) : undefined;

/** Completa os passos calculados que faltam na escala (marca salva num contrato antigo). */
export function withDerived(scale: ScaleId, colors: Scale): Scale {
  const next = { ...colors };
  for (const [step, mix] of MIXES[scale]) if (!HEX.test(next[step] ?? '')) next[step] = mixOf(next, mix) ?? next[step];
  return next;
}

/**
 * Troca um tom à mão. Um passo calculado que ainda segue a regra acompanha as cores de onde
 * ele sai; se a pessoa já o ajustou, fica como está.
 */
export function editStep(scale: ScaleId, colors: Scale, step: string, value: string): Scale {
  const next = { ...colors, [step]: value };
  for (const [derived, mix] of MIXES[scale]) {
    if (derived === step || !mix.slice(0, 2).includes(step)) continue;
    if ((colors[derived] ?? '').toUpperCase() === mixOf(colors, mix)) next[derived] = mixOf(next, mix) ?? next[derived];
  }
  return next;
}

const CSS_VARS = Object.fromEntries(
  contract.scales.map((scale) => [scale.id, Object.fromEntries(scale.steps.map(({ step, cssVar }) => [step, cssVar]))]),
) as Record<ScaleId, Record<string, string>>;
export const cssVar = (scale: ScaleId, step: StepId | string) => CSS_VARS[scale][step];

const DART_NAMES = Object.fromEntries(
  contract.scales.map((scale) => [scale.id, Object.fromEntries(scale.steps.map(({ step, dart }) => [step, dart]))]),
) as Record<ScaleId, Record<string, string>>;
/** Campo do GiroBrand (Flutter) de um passo: `brandPrimary500`. */
export const dartField = (scale: ScaleId, step: StepId | string) => DART_NAMES[scale][step];

const cloneScale = (scale: Scale) => ({ ...scale });
export const clonePalette = (palette: Palette): Palette => ({
  primary: cloneScale(palette.primary),
  secondary: cloneScale(palette.secondary),
  success: cloneScale(palette.success),
  alert: cloneScale(palette.alert),
});
export const cloneBrand = (brand: Brand): Brand => ({
  ...clonePalette(brand),
  font: { ...GIRO_FONT, ...brand.font },
  dark: brand.dark ? clonePalette(brand.dark) : null,
});

/** A paleta de um tema: a do escuro, se ele tem valores próprios; senão, a do claro. */
export const paletteFor = (brand: Brand, theme: Theme): Palette =>
  theme === 'dark' && brand.dark ? brand.dark : brand;

export const isValidFont = (font?: Partial<BrandFont>) => FONT_NAME.test(font?.family?.trim() ?? '');
export const isValidScale = (scale: ScaleId, colors: Scale) =>
  scaleDef(scale).steps.every(([step]) => HEX.test(colors?.[step] ?? ''));
const isValidPalette = (palette: Palette) => SCALES.every(({ id }) => isValidScale(id, palette[id]));
export const isValidBrand = (brand: Brand | undefined): brand is Brand =>
  Boolean(brand) &&
  isValidPalette(brand!) &&
  (!brand!.dark || isValidPalette(brand!.dark)) &&
  isValidFont(brand!.font ?? GIRO_FONT);

export const isDefaultFont = (font: BrandFont) => font.family.trim() === GIRO_FONT.family;
export const fontStack = (font: BrandFont) => `"${font.family.trim()}", sans-serif`;
export const googleFontsUrl = (font: BrandFont) =>
  `https://fonts.googleapis.com/css2?family=${font.family.trim().replace(/ /g, '+')}:wght@${FONT_WEIGHTS}&display=swap`;

export const sameScale = (scale: ScaleId, a: Scale, b: Scale) =>
  scaleDef(scale).steps.every(([step]) => (a[step] ?? '').toUpperCase() === (b[step] ?? '').toUpperCase());
const samePalette = (a: Palette, b: Palette) => SCALES.every(({ id }) => sameScale(id, a[id], b[id]));

export const isDefaultBrand = (brand: Brand) =>
  samePalette(brand, GIRO_PALETTE) && !brand.dark && isDefaultFont(brand.font);

/**
 * Até o contrato 4, o sucesso ia até o 900. O 800 virou 600, o 900 virou 700 e o 700 antigo
 * saiu. O script do Layout faz o mesmo com a marca salva no navegador.
 */
function renumberSuccess(colors: Scale): Scale {
  if (!colors['800'] && !colors['900']) return colors;
  const { 700: _old, 800: text, 900: subtle, ...rest } = colors;
  return { ...rest, ...(text ? { 600: text } : {}), ...(subtle ? { 700: subtle } : {}) };
}

/**
 * Marca salva (contrato 1 a 5) completada com o que faltar: 600, feedback, escuro e os
 * passos calculados.
 * Um passo calculado que a marca não trouxe sai das cores dela, não do Giro; no escuro, vale
 * o do claro, a não ser que o escuro tenha mudado as cores de onde ele sai.
 */
export function normalizeBrand(raw: Partial<Brand> & Record<string, unknown>): Brand {
  const fill = (source: Partial<Palette> | undefined | null, base: Palette): Palette =>
    Object.fromEntries(
      SCALES.map(({ id }) => {
        const saved = (source?.[id] ?? {}) as Scale;
        const own = id === 'success' ? renumberSuccess(saved) : saved;
        const merged = { ...base[id], ...own };
        for (const [step, mix] of MIXES[id]) {
          const changed = mix.slice(0, 2).some((from) => HEX.test(own[from] ?? ''));
          if (!HEX.test(own[step] ?? '') && changed) merged[step] = mixOf(merged, mix) ?? merged[step];
        }
        return [id, merged];
      }),
    ) as Palette;
  const light = fill(raw, GIRO_PALETTE);
  return upgradeBrand({
    ...light,
    font: { ...GIRO_FONT, ...(raw.font ?? {}) },
    dark: raw.dark ? fill(raw.dark, light) : null,
  });
}

/** Marca salva no navegador (ou a do Giro). */
export function readBrand(): Brand {
  try {
    const stored = JSON.parse(localStorage.getItem(BRAND_KEY) ?? 'null');
    if (stored?.primary && stored?.secondary) return normalizeBrand(stored);
  } catch {
    /* sem storage ou valor inválido */
  }
  return cloneBrand(GIRO_BRAND);
}

/* ---------- CSS da marca ---------- */

const declarations = (palette: Palette, keep: (scale: ScaleId, step: StepId) => boolean) =>
  SCALES.flatMap(({ id, steps }) =>
    steps.filter(([step]) => keep(id, step)).map(([step]) => `  ${cssVar(id, step)}: ${palette[id][step]};`),
  );

/**
 * Os blocos da marca: o claro (valem nos dois temas) e, se houver, o do escuro, só com o
 * que muda. A escala da marca vai inteira; feedback só quando difere do Giro.
 */
export function brandBlocks(brand: Brand, selectors = { root: ':root', dark: '[data-theme="dark"]' }) {
  const isBrandScale = (scale: ScaleId) => scaleDef(scale).kind === 'brand';
  const light = declarations(
    brand,
    (scale, step) => isBrandScale(scale) || brand[scale][step].toUpperCase() !== GIRO_PALETTE[scale][step],
  );
  if (!isDefaultFont(brand.font)) light.push(`  --font-family-primary: ${fontStack(brand.font)};`);
  const dark = brand.dark
    ? declarations(brand.dark, (scale, step) => brand.dark![scale][step].toUpperCase() !== brand[scale][step].toUpperCase())
    : [];
  return [
    `${selectors.root} {\n${light.join('\n')}\n}\n`,
    ...(dark.length ? [`\n${selectors.dark} {\n${dark.join('\n')}\n}\n`] : []),
  ].join('');
}

const dartColor = (hex: string) => `Color(0xFF${hex.slice(1).toUpperCase()})`;

/**
 * O GiroBrand do Flutter, com a mesma regra do CSS: a escala da marca vai inteira, feedback
 * só quando difere do Giro, e o escuro (GiroBrandDark) só com o que muda.
 */
export function brandDartConst(brand: Brand, name = 'appBrand') {
  const isBrandScale = (scale: ScaleId) => scaleDef(scale).kind === 'brand';
  const fields = (palette: Palette, keep: (scale: ScaleId, step: StepId) => boolean, indent: string) =>
    SCALES.flatMap(({ id, steps }) =>
      steps.filter(([step]) => keep(id, step)).map(([step]) => `${indent}${dartField(id, step)}: ${dartColor(palette[id][step])},`),
    );
  const lines = fields(
    brand,
    (scale, step) => isBrandScale(scale) || brand[scale][step].toUpperCase() !== GIRO_PALETTE[scale][step],
    '  ',
  );
  if (!isDefaultFont(brand.font)) lines.push(`  fontFamily: '${brand.font.family.trim()}',`);
  const dark = brand.dark
    ? fields(brand.dark, (scale, step) => brand.dark![scale][step].toUpperCase() !== brand[scale][step].toUpperCase(), '    ')
    : [];
  if (dark.length) lines.push('  dark: GiroBrandDark(', ...dark, '  ),');
  return `const ${name} = GiroBrand(\n${lines.join('\n')}\n);\n`;
}

/** Cada tema num pedaço da página (amostra lado a lado): a paleta inteira de cada um. */
export const scopedPaletteCss = (brand: Brand, selectors: Record<Theme, string>) =>
  (['light', 'dark'] as Theme[])
    .map((theme) => `${selectors[theme]} {\n${declarations(paletteFor(brand, theme), () => true).join('\n')}\n}`)
    .join('\n');

/* ---------- Aplicar no Hub ---------- */

/** Carrega a fonte do Google Fonts (o produto faz isso pelo brand.css). Não repete o pedido. */
function loadFont(font: BrandFont, onError?: () => void) {
  const id = 'brand-font';
  const current = document.getElementById(id) as HTMLLinkElement | null;
  const href = !isDefaultFont(font) && font.googleFonts ? googleFontsUrl(font) : null;
  if (current && current.getAttribute('href') === href) return;
  current?.remove();
  if (!href) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = href;
  if (onError) link.onerror = onError;
  document.head.appendChild(link);
}

/** Seletores do Hub: um pouco mais fortes que o :root do Giro, para não depender da ordem. */
const HUB_SELECTORS = { root: 'html:root', dark: 'html[data-theme="dark"]' };
const STYLE_ID = 'giro-brand';
const LEGACY_INLINE_VARS = [
  ...BRAND_SCALES.flatMap(({ id, steps }) => steps.map(([step]) => cssVar(id, step))),
  '--font-family-primary',
];

/**
 * Aplica no Hub (um <style> com o bloco do claro e o do escuro), salva no navegador e avisa
 * o resto do Hub (BRAND_EVENT).
 */
export function applyBrand(brand: Brand, onFontError?: () => void) {
  const root = document.documentElement;
  // Versões anteriores aplicavam como estilo inline no <html>, que vale nos dois temas.
  LEGACY_INLINE_VARS.forEach((name) => root.style.removeProperty(name));
  const isDefault = isDefaultBrand(brand);
  const css = isDefault ? '' : brandBlocks(brand, HUB_SELECTORS);
  let style = document.getElementById(STYLE_ID);
  if (isDefault) style?.remove();
  else {
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    style.textContent = css;
  }
  loadFont(brand.font, onFontError);
  try {
    if (isDefault) {
      localStorage.removeItem(BRAND_KEY);
      localStorage.removeItem(BRAND_CSS_KEY);
    } else {
      localStorage.setItem(BRAND_KEY, JSON.stringify(brand));
      localStorage.setItem(BRAND_CSS_KEY, css);
    }
  } catch {
    /* sem storage: a marca só não persiste no F5 */
  }
  window.dispatchEvent(new CustomEvent(BRAND_EVENT, { detail: brand }));
}

/** Volta para a marca do Giro. */
export const resetBrand = () => applyBrand(cloneBrand(GIRO_BRAND));

/* ---------- Cor: contraste WCAG 2.x ---------- */

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

export const formatRatio = (ratio: number) => `${ratio.toFixed(2).replace('.', ',')}:1`;

export interface ContrastCheck {
  label: string;
  fg: string;
  bg: string;
  ratio: number;
  theme: Theme;
}

/** Um lado do par: um passo da escala ("500") ou um papel semântico fixo, com a cor de cada tema. */
type CheckSide = string | Record<Theme, string>;
interface CheckDef {
  label: string;
  theme: Theme | 'both';
  fg: CheckSide;
  bg: CheckSide;
}

/** Pares que cada escala precisa sustentar (mínimo 4,5:1, texto normal), por tema. */
const CHECKS = Object.fromEntries(contract.scales.map((scale) => [scale.id, scale.checks])) as Record<
  ScaleId,
  CheckDef[]
>;

const sideColor = (side: CheckSide, colors: Scale, theme: Theme) =>
  typeof side === 'string' ? colors[side] : side[theme];

export const THEME_LABEL: Record<Theme, string> = { light: 'claro', dark: 'escuro' };

/**
 * Os pares de uma escala. Com o escuro separado, os pares dos dois temas aparecem duas
 * vezes, cada um com os valores do seu tema.
 */
export function contrastChecks(brand: Brand, scale: ScaleId): ContrastCheck[] {
  return CHECKS[scale].flatMap(({ label, theme, fg, bg }) => {
    const themes: Theme[] = theme === 'both' ? (brand.dark ? ['light', 'dark'] : ['light']) : [theme];
    return themes.map((t) => {
      const colors = paletteFor(brand, t)[scale];
      const [fgColor, bgColor] = [sideColor(fg, colors, t), sideColor(bg, colors, t)];
      // Um par que vale igual nos dois temas não leva o nome do tema.
      const bothThemes = theme === 'both' && !brand.dark;
      return {
        label: bothThemes ? label : `${label} · ${THEME_LABEL[t]}`,
        fg: fgColor,
        bg: bgColor,
        ratio: contrast(fgColor, bgColor),
        theme: t,
      };
    });
  });
}

/** Todos os pares reprovados da marca, com o nome da escala. */
export const failedChecks = (brand: Brand) =>
  SCALES.flatMap(({ id, title }) =>
    contrastChecks(brand, id)
      .filter(({ ratio }) => ratio < MIN_CONTRAST)
      .map((check) => ({ ...check, scaleTitle: title })),
  );

/**
 * O escuro pede valores próprios: há pares do escuro reprovados, ou o botão da marca some
 * no fundo escuro (marca preta ou quase).
 */
export const darkNeedsOwnValues = (brand: Brand) =>
  !brand.dark &&
  (failedChecks(brand).some(({ theme }) => theme === 'dark') ||
    contrast(brand.primary[500], PAGE_BACKGROUND.dark) < 1.5);

/* ---------- Cor: geração das escalas em OKLCH ---------- */

interface Oklch {
  L: number;
  C: number;
  H: number;
}

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function hexToOklch(hex: string): Oklch {
  const [r, g, b] = [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, C: Math.hypot(A, B), H: Math.atan2(B, A) };
}

/** OKLCH → sRGB linear; devolve null se cair fora do gamut. */
function oklchToRgb({ L, C, H }: Oklch) {
  const A = C * Math.cos(H);
  const B = C * Math.sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return rgb.every((c) => c >= -0.0001 && c <= 1.0001) ? rgb : null;
}

/** Reduz o croma até a cor caber no sRGB. */
function oklchToHex(color: Oklch) {
  let { C } = color;
  let rgb = oklchToRgb({ ...color, C });
  while (!rgb && C > 0) {
    C = Math.max(0, C - 0.005);
    rgb = oklchToRgb({ ...color, C });
  }
  return `#${(rgb ?? [0, 0, 0])
    .map((c) => Math.round(Math.min(1, Math.max(0, toGamma(Math.min(1, Math.max(0, c))))) * 255))
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('')}`.toUpperCase();
}

/** "on" com o maior contraste sobre o 500 (a cor do botão). */
const pickOn = (base: string) =>
  ON_CANDIDATES.reduce((best, on) => (contrast(on, base) > contrast(best, base) ? on : best));

/** Hover: um pouco mais escuro que o 500, para o "on" manter o contraste. */
function hoverTone(base: string) {
  const { L, C, H } = hexToOklch(base);
  return oklchToHex({ L: Math.min(Math.max(L - 0.06, 0.24), L * 0.95), C: C * 0.95, H });
}

/** Marca: gera 100/300/600/700 e o "on" a partir do 500, mantendo matiz e croma. */
function generateBrandScale(base: string): Scale {
  const { L, C, H } = hexToOklch(base);
  const colors = {
    100: oklchToHex({ L: 0.94, C: Math.min(C * 0.35, 0.06), H }),
    300: oklchToHex({ L: Math.min(L + 0.12, 0.92), C: C * 0.95, H }),
    500: base.toUpperCase(),
    600: hoverTone(base),
    // Marcas muito escuras: o piso de claridade não pode deixar o 700 mais claro que o 500.
    700: oklchToHex({ L: Math.min(Math.max(L - 0.22, 0.24), L * 0.85), C: C * 0.85, H }),
  };
  return { ...colors, on: pickOn(colors[500]) };
}

/**
 * Feedback: segue a forma da escala do Giro. A claridade de cada tom acompanha a do Giro
 * em proporção ao novo 500 (a ordem do mais claro ao mais escuro se mantém), com a matiz
 * do novo 500 e o croma na mesma proporção. Os passos calculados ficam para o withDerived.
 */
function generateFeedbackScale(scale: ScaleId, base: string): Scale {
  const ref = GIRO_PALETTE[scale];
  const refBase = hexToOklch(ref[500]);
  const next = hexToOklch(base);
  const derived = MIXES[scale].map(([step]) => step);
  return Object.fromEntries(
    scaleDef(scale).steps.filter(([step]) => !derived.includes(step)).map(([step]) => {
      if (step === '500') return [step, base.toUpperCase()];
      const tone = hexToOklch(ref[step]);
      const L =
        tone.L >= refBase.L
          ? next.L + (tone.L - refBase.L) * ((1 - next.L) / (1 - refBase.L))
          : next.L * (tone.L / refBase.L);
      const C = next.C * (refBase.C > 0 ? tone.C / refBase.C : 1);
      return [step, oklchToHex({ L, C, H: next.H })];
    }),
  );
}

/** Gera a escala inteira a partir do 500 (com os passos calculados, como o 200 e o 400). */
export const generateScale = (scale: ScaleId, base: string): Scale =>
  withDerived(scale, scaleDef(scale).kind === 'brand' ? generateBrandScale(base) : generateFeedbackScale(scale, base));

/**
 * Marca de um contrato antigo: gera o hover (600, contrato 2) a partir do 500 e os passos
 * calculados (contratos 4 e 5) a partir das cores da própria marca.
 */
export function upgradeBrand(brand: Brand): Brand {
  const next = cloneBrand(brand);
  [next, next.dark].forEach((palette) =>
    palette &&
    SCALES.forEach(({ id, kind }) => {
      if (kind === 'brand' && !HEX.test(palette[id][600] ?? '') && HEX.test(palette[id][500] ?? ''))
        palette[id][600] = hoverTone(palette[id][500]);
      palette[id] = withDerived(id, palette[id]);
    }),
  );
  return next;
}

/* ---------- Cores prontas ---------- */

const BRAND_PRESETS: Record<string, Scale> = {
  Giro: GIRO_PALETTE.primary,
  Laranja: { 100: '#FFE3CC', 300: '#FF8A3D', 500: '#F25C05', 600: '#D94C00', 700: '#A63B00', on: '#FFFFFF' },
  Verde: { 100: '#D1FAE5', 300: '#34D399', 500: '#059669', 600: '#008359', 700: '#065F46', on: '#FFFFFF' },
  Roxo: { 100: '#EDE9FE', 300: '#A78BFA', 500: '#7C3AED', 600: '#6B28D2', 700: '#4C1D95', on: '#FFFFFF' },
  Amarelo: { 100: '#FFF6CC', 300: '#FFD84D', 500: '#F2C200', 600: '#DCAF00', 700: '#996F00', on: '#111119' },
};

const FEEDBACK_BASES: Record<'success' | 'alert', [string, string][]> = {
  success: [
    ['Esmeralda', '#10B981'],
    ['Petróleo', '#0D9488'],
    ['Lima', '#65A30D'],
  ],
  alert: [
    ['Vermelho', '#DC2626'],
    ['Laranja', '#EA580C'],
    ['Magenta', '#DB2777'],
  ],
};

/** Escalas prontas de cada escala. Na secundária, "Giro" é o verde-limão do Giro. */
export function presetsFor(scale: ScaleId): [string, Scale][] {
  if (scale === 'primary' || scale === 'secondary')
    return Object.entries(BRAND_PRESETS).map(([name, colors]) => [
      name,
      scale === 'secondary' && name === 'Giro' ? GIRO_PALETTE.secondary : withDerived(scale, colors),
    ]);
  return [
    ['Giro', GIRO_PALETTE[scale]],
    ...FEEDBACK_BASES[scale].map(([name, base]): [string, Scale] => [name, generateScale(scale, base)]),
  ];
}

/* ---------- Marca x feedback ---------- */

/**
 * Feedback parecido com a marca confunde (botão da marca verde x mensagem de sucesso). Avisa
 * quando a matiz do 500 está a menos de 25° da primária ou da secundária, com as duas cores
 * saturadas.
 */
export function feedbackClashes(palette: Palette): { scale: ScaleId; with: string }[] {
  const near = (a: string, b: string) => {
    const [x, y] = [hexToOklch(a), hexToOklch(b)];
    if (x.C < 0.06 || y.C < 0.06) return false;
    const diff = Math.abs(((x.H - y.H + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
    return (diff * 180) / Math.PI < 25;
  };
  return FEEDBACK_SCALES.flatMap(({ id }) =>
    BRAND_SCALES.filter((brand) => near(palette[id][500], palette[brand.id][500])).map((brand) => ({
      scale: id,
      with: brand.title,
    })),
  );
}

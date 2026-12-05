/**
 * Marca do produto (whitelabel) no Hub. O produto sobrescreve só tokens core: a escala da
 * marca (primária e secundária), as escalas de feedback (sucesso e alerta) e a família
 * tipográfica. Por padrão os mesmos valores valem nos dois temas; opcionalmente, o tema
 * escuro tem valores próprios. Editada no Playground de temas (/temas), salva no navegador
 * e aplicada no Hub inteiro (script inline do Layout + BrandFab).
 */

// Mesma chave do antigo apps/theme-playground: quem já gerou uma marca não a perde.
export const BRAND_KEY = 'giro-playground-brand';
/** O CSS pronto da marca, lido pelo script inline do Layout antes da primeira pintura. */
export const BRAND_CSS_KEY = 'giro-playground-brand-css';

/** Disparado no window quando a marca muda nesta aba (detail: a marca aplicada). */
export const BRAND_EVENT = 'giro-brand-change';

/**
 * Versão do contrato de marca (README do @giro-ds/tokens). Mudou a lista de tokens → nova
 * versão. A 3 incluiu as escalas de feedback e o bloco opcional do tema escuro.
 */
export const BRAND_CONTRACT_VERSION = 3;

export type ScaleId = 'primary' | 'secondary' | 'success' | 'alert';
export type StepId = '100' | '300' | '500' | '600' | '700' | '800' | '900' | 'on';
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

const BRAND_STEPS: [StepId, string][] = [
  ['100', 'Fundo suave'],
  ['300', 'Texto, ícone e borda no escuro'],
  ['500', 'Principal'],
  ['600', 'Hover'],
  ['700', 'Pressionado; fundo suave no escuro'],
  ['on', 'Texto e ícone sobre a cor'],
];

export const SCALES: ScaleDef[] = [
  { id: 'primary', title: 'Primária', kind: 'brand', steps: BRAND_STEPS },
  { id: 'secondary', title: 'Secundária', kind: 'brand', steps: BRAND_STEPS },
  {
    id: 'success',
    title: 'Sucesso',
    kind: 'feedback',
    steps: [
      ['100', 'Fundo suave'],
      ['300', 'Texto e ícone no escuro'],
      ['500', 'Fundo de destaque'],
      ['700', 'Tom escuro'],
      ['800', 'Texto e ícone no claro'],
      ['900', 'Fundo suave no escuro'],
    ],
  },
  {
    id: 'alert',
    title: 'Alerta',
    kind: 'feedback',
    steps: [
      ['100', 'Fundo suave'],
      ['300', 'Texto, ícone e ação no escuro'],
      ['500', 'Ação no claro'],
      ['700', 'Texto e ícone no claro; fundo de destaque'],
    ],
  },
];
export const BRAND_SCALES = SCALES.filter((def) => def.kind === 'brand');
export const FEEDBACK_SCALES = SCALES.filter((def) => def.kind === 'feedback');
export const scaleDef = (id: ScaleId) => SCALES.find((def) => def.id === id)!;

/** Família padrão do Giro (já carregada pelo giro-tokens.css). */
export const GIRO_FONT: BrandFont = { family: 'Figtree', googleFonts: true };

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
const FONT_WEIGHTS = '400;500;700';
const FONT_NAME = /^[A-Za-z0-9][A-Za-z0-9 -]*$/;

/** Valores do Giro (iguais aos tokens core do @giro-ds/tokens). */
export const GIRO_PALETTE: Palette = {
  primary: { 100: '#CADAFF', 300: '#4F83FB', 500: '#3B45F2', 600: '#3032D6', 700: '#0D1874', on: '#FFFFFF' },
  secondary: { 100: '#EEFFD8', 300: '#D3FF9A', 500: '#8CD92A', 600: '#7FC721', 700: '#549500', on: '#111119' },
  success: { 100: '#C1FAE6', 300: '#6CF4C3', 500: '#0AED9B', 700: '#0AB16B', 800: '#0C784B', 900: '#0A4D33' },
  alert: { 100: '#FFC7D8', 300: '#FF7495', 500: '#E81E42', 700: '#B4052F' },
};

export const GIRO_BRAND: Brand = { ...GIRO_PALETTE, font: GIRO_FONT, dark: null };

/** Fundos de página dos dois temas (background.default) e cores fixas sobre feedback. */
export const PAGE_BACKGROUND: Record<Theme, string> = { light: '#FFFFFF', dark: '#111119' };
const ON_CANDIDATES = ['#FFFFFF', '#111119'];
/** text.onSuccess e text.onAlert: semânticos fixos, fora do contrato. */
const ON_SUCCESS = '#111119';
const ON_ALERT = '#FFFFFF';
/** text.primary nos dois temas: o texto de chip e callout sobre os fundos suaves. */
const TEXT_PRIMARY: Record<Theme, string> = { light: '#111119', dark: '#FFFFFF' };
export const MIN_CONTRAST = 4.5;

export const HEX = /^#[0-9a-f]{6}$/i;

export const cssVar = (scale: ScaleId, step: StepId | string) =>
  scaleDef(scale).kind === 'brand' ? `--color-brand-${scale}-${step}` : `--color-feedback-${scale}-${step}`;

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

/** Marca salva (contrato 1, 2 ou 3) completada com o que faltar: 600, feedback e escuro. */
export function normalizeBrand(raw: Partial<Brand> & Record<string, unknown>): Brand {
  const fill = (source: Partial<Palette> | undefined | null, base: Palette): Palette =>
    Object.fromEntries(SCALES.map(({ id }) => [id, { ...base[id], ...(source?.[id] ?? {}) }])) as Palette;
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

type CheckDef = [label: string, theme: Theme | 'both', fg: (s: Scale) => string, bg: (s: Scale) => string];

/** Pares que cada escala precisa sustentar (mínimo 4,5:1, texto normal), por tema. */
const CHECKS: Record<ScaleId, CheckDef[]> = {
  primary: [
    ['Botão (on sobre 500)', 'both', (s) => s.on, (s) => s[500]],
    ['Hover (on sobre 600)', 'both', (s) => s.on, (s) => s[600]],
    ['Pressionado (on sobre 700)', 'both', (s) => s.on, (s) => s[700]],
    ['Texto de marca (500 sobre o fundo)', 'light', (s) => s[500], () => PAGE_BACKGROUND.light],
    ['Texto de marca (300 sobre o fundo)', 'dark', (s) => s[300], () => PAGE_BACKGROUND.dark],
    ['Chip e aviso (texto sobre o 100)', 'light', () => TEXT_PRIMARY.light, (s) => s[100]],
    ['Chip e aviso (texto sobre o 700)', 'dark', () => TEXT_PRIMARY.dark, (s) => s[700]],
  ],
  secondary: [
    ['Botão (on sobre 500)', 'both', (s) => s.on, (s) => s[500]],
    ['Hover (on sobre 600)', 'both', (s) => s.on, (s) => s[600]],
    ['Pressionado (on sobre 700)', 'both', (s) => s.on, (s) => s[700]],
  ],
  success: [
    ['Texto sobre sucesso (escuro sobre 500)', 'both', () => ON_SUCCESS, (s) => s[500]],
    ['Texto de sucesso (800 sobre o fundo)', 'light', (s) => s[800], () => PAGE_BACKGROUND.light],
    ['Texto de sucesso (300 sobre o fundo)', 'dark', (s) => s[300], () => PAGE_BACKGROUND.dark],
    ['Chip e aviso (texto sobre o 100)', 'light', () => TEXT_PRIMARY.light, (s) => s[100]],
    ['Chip e aviso (texto sobre o 900)', 'dark', () => TEXT_PRIMARY.dark, (s) => s[900]],
  ],
  alert: [
    ['Texto sobre alerta (branco sobre 700)', 'both', () => ON_ALERT, (s) => s[700]],
    ['Texto de alerta (700 sobre o fundo)', 'light', (s) => s[700], () => PAGE_BACKGROUND.light],
    ['Texto de alerta (300 sobre o fundo)', 'dark', (s) => s[300], () => PAGE_BACKGROUND.dark],
    ['Chip e aviso (texto sobre o 100)', 'light', () => TEXT_PRIMARY.light, (s) => s[100]],
    ['Chip e aviso (texto sobre o 700)', 'dark', () => TEXT_PRIMARY.dark, (s) => s[700]],
  ],
};

export const THEME_LABEL: Record<Theme, string> = { light: 'claro', dark: 'escuro' };

/**
 * Os pares de uma escala. Com o escuro separado, os pares dos dois temas aparecem duas
 * vezes, cada um com os valores do seu tema.
 */
export function contrastChecks(brand: Brand, scale: ScaleId): ContrastCheck[] {
  return CHECKS[scale].flatMap(([label, theme, fg, bg]) => {
    const themes: Theme[] = theme === 'both' ? (brand.dark ? ['light', 'dark'] : ['light']) : [theme];
    return themes.map((t) => {
      const colors = paletteFor(brand, t)[scale];
      // Um par que vale igual nos dois temas não leva o nome do tema.
      const bothThemes = theme === 'both' && !brand.dark;
      return {
        label: bothThemes ? label : `${label} · ${THEME_LABEL[t]}`,
        fg: fg(colors),
        bg: bg(colors),
        ratio: contrast(fg(colors), bg(colors)),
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
 * do novo 500 e o croma na mesma proporção.
 */
function generateFeedbackScale(scale: ScaleId, base: string): Scale {
  const ref = GIRO_PALETTE[scale];
  const refBase = hexToOklch(ref[500]);
  const next = hexToOklch(base);
  return Object.fromEntries(
    scaleDef(scale).steps.map(([step]) => {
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

/** Gera a escala inteira a partir do 500. */
export const generateScale = (scale: ScaleId, base: string): Scale =>
  scaleDef(scale).kind === 'brand' ? generateBrandScale(base) : generateFeedbackScale(scale, base);

/** Marca do contrato 1 (sem o 600): gera o hover a partir do 500 da própria marca. */
export function upgradeBrand(brand: Brand): Brand {
  const next = cloneBrand(brand);
  [next, next.dark].forEach((palette) =>
    palette &&
    BRAND_SCALES.forEach(({ id }) => {
      if (!HEX.test(palette[id][600] ?? '') && HEX.test(palette[id][500] ?? ''))
        palette[id][600] = hoverTone(palette[id][500]);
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
      scale === 'secondary' && name === 'Giro' ? GIRO_PALETTE.secondary : colors,
    ]);
  return [
    ['Giro', GIRO_PALETTE[scale]],
    ...FEEDBACK_BASES[scale].map(([name, base]): [string, Scale] => [name, generateFeedbackScale(scale, base)]),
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

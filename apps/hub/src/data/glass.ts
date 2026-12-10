/**
 * O vidro do Giro: a superfície translúcida do que flutua sobre o conteúdo. O vidro do header
 * é o padrão; cada variação muda o que a situação pede. Fonte da página Fundamentos › Vidro
 * (tabela, amostras e código).
 *
 * Ainda não há tokens de vidro: o desfoque está em px, o véu e a borda são tokens de cor
 * misturados com transparente, e o brilho e o grão são valores soltos. Padrão, leitura e tela
 * inteira são os que o Hub usa hoje, escritos à mão no CSS dele (o padrão em .hub-glass, no
 * global.css; leitura em ai-fab.css; tela inteira em feedback.css): ao mudar um valor aqui, mude
 * lá também, até os tokens chegarem. Sobre imagem não tem uso no Hub desde que o destaque do blog
 * perdeu o vidro.
 *
 * O padrão foi redesenhado em 09/12/2026 (laboratório /rascunho/vidro). As variações ainda têm
 * os valores de antes (desfoque, borda a 12%, sem brilho nem grão), até serem decididas também.
 */
import { cssVar } from '../lib/tokens';

/** O véu: um token de cor do tema misturado com transparente, em porcentagem. */
export interface GlassVeil {
  token: string;
  light: number;
  /** No tema escuro, quando muda. */
  dark: number;
  /** Espaço da mistura. `oklab` mistura sem acinzentar sobre fotos. */
  space: 'srgb' | 'oklab';
}

export interface Glass {
  id: string;
  name: string;
  /** O que muda em relação ao padrão, e por quê. */
  change: string;
  /** Onde usar, com exemplos. */
  use: string;
  /** Desfoque, em px (`backdrop-filter: blur`; no Flutter, o sigma). */
  blur: number;
  /** Sem véu: o fundo é transparente e só o desfoque separa o vidro da página. */
  veil?: GlassVeil;
  /**
   * A borda: o texto principal, na espessura padrão, misturado com transparente (em %, por
   * tema). Vem com a sombra. O vidro que cobre a tela não tem nenhuma das duas.
   */
  border?: { light: number; dark: number };
  /** O brilho: uma linha branca de 1px por dentro, na beira de cima (opacidade, em %). */
  highlight?: number;
  /** O grão: ruído fractal por cima do véu (opacidade, em %). */
  grain?: number;
}

/** A cor e a espessura da borda. Escura no tema claro, clara no escuro. */
export const GLASS_BORDER = { token: 'color.text.primary', width: 'border.width.default' };

/** A sombra do padrão. As variações seguem a elevação do elemento (Forma e elevação). */
export const GLASS_SHADOW = 'shadow.raised';

export const GLASS: Glass[] = [
  {
    id: 'padrao',
    name: 'Padrão',
    change: 'Desfoque, um véu leve da superfície, borda fina, brilho na beira, grão e sombra leve. A página continua aparecendo por trás.',
    use: 'Barras e botões fixos sobre a página, com texto curto: o header, o botão flutuante, um aviso fixo no canto.',
    blur: 8,
    veil: { token: 'color.surface.default', light: 8, dark: 8, space: 'srgb' },
    border: { light: 8, dark: 4 },
    highlight: 5,
    grain: 4,
  },
  {
    id: 'leitura',
    name: 'Leitura',
    change: 'Ganha o véu da superfície, quase opaco: o texto corrido fica legível sobre qualquer conteúdo.',
    use: 'Painéis e balões com frases ou listas: um console flutuante, um balão de fala, um menu sobre a página.',
    blur: 10,
    veil: { token: 'color.surface.default', light: 92, dark: 92, space: 'srgb' },
    border: { light: 12, dark: 12 },
  },
  {
    id: 'imagem',
    name: 'Sobre imagem',
    change: 'Desfoque mais forte e um véu que depende do tema: uma foto tem mais contraste que uma página.',
    use: 'Texto sobre foto ou capa, como o título de um destaque.',
    blur: 20,
    veil: { token: 'color.surface.default', light: 50, dark: 72, space: 'oklab' },
    border: { light: 12, dark: 12 },
  },
  {
    id: 'tela',
    name: 'Tela inteira',
    change: 'Cobre a página com o véu do fundo e perde o contorno: deixa de ser um objeto e vira uma camada.',
    use: 'Atrás de um conteúdo que ocupa a tela, como um formulário de feedback que se abre sobre a página.',
    blur: 16,
    veil: { token: 'color.background.default', light: 72, dark: 72, space: 'srgb' },
  },
];

export const GLASS_DEFAULT = GLASS[0];

const mix = (token: string, amount: number, space: GlassVeil['space'] = 'srgb') =>
  `color-mix(in ${space}, var(${cssVar(token)}) ${amount}%, transparent)`;

/** O véu em CSS, num tema. */
export const glassVeilCss = (glass: Glass, theme: 'light' | 'dark') =>
  glass.veil ? mix(glass.veil.token, glass.veil[theme], glass.veil.space) : 'transparent';

/** A borda em CSS, num tema. */
export const glassBorderCss = (glass: Glass, theme: 'light' | 'dark') =>
  glass.border ? `var(${cssVar(GLASS_BORDER.width)}) solid ${mix(GLASS_BORDER.token, glass.border[theme])}` : 'none';

/** O brilho em CSS: uma sombra interna de 1px, branca. */
export const glassHighlightCss = (glass: Glass) =>
  glass.highlight ? `inset 0 1px 0 color-mix(in srgb, white ${glass.highlight}%, transparent)` : '';

/** O ruído do grão: SVG com feTurbulence. O Hub guarda o mesmo em --hub-glass-noise (global.css). */
export const GLASS_NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 1.2 -0.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * Variáveis da amostra viva: o CSS da página (glass.css) lê estas. `shadow` troca a sombra
 * pela da elevação do elemento (um painel que se abre usa `shadow.overlay`).
 */
export const glassSampleStyle = (glass: Glass, shadow = GLASS_SHADOW) =>
  [
    `--glass-blur: ${glass.blur}px`,
    `--glass-veil: ${glassVeilCss(glass, 'light')}`,
    `--glass-veil-dark: ${glassVeilCss(glass, 'dark')}`,
    `--glass-border: ${glassBorderCss(glass, 'light')}`,
    `--glass-border-dark: ${glassBorderCss(glass, 'dark')}`,
    `--glass-shadow: ${[glass.border ? `var(${cssVar(shadow)})` : '', glassHighlightCss(glass)].filter(Boolean).join(', ') || 'none'}`,
    `--glass-grain: ${(glass.grain ?? 0) / 100}`,
  ].join('; ');

const D = GLASS_DEFAULT;

/** O padrão em CSS, para copiar. */
export const GLASS_CSS = `.vidro {
  position: relative;
  background: ${glassVeilCss(D, 'light')};
  backdrop-filter: blur(${D.blur}px);
  -webkit-backdrop-filter: blur(${D.blur}px);
  border: ${glassBorderCss(D, 'light')};
  border-radius: var(--radius-sm);
  box-shadow: var(${cssVar(GLASS_SHADOW)}), ${glassHighlightCss(D)};
}

[data-theme='dark'] .vidro {
  border-color: ${mix(GLASS_BORDER.token, D.border!.dark)};
}

/* O grão, por cima do véu e por baixo do conteúdo. */
.vidro::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background-image: ${GLASS_NOISE};
  opacity: ${D.grain! / 100};
  mix-blend-mode: overlay;
  pointer-events: none;
}`;

/**
 * O padrão no Flutter, no essencial: recorte, desfoque, véu, borda e brilho. A sombra vai num
 * DecoratedBox por fora do recorte, com BlurStyle.outer, e o grão é uma imagem de ruído
 * repetida; a página explica os dois em texto.
 */
export const GLASS_DART = `import 'dart:ui' show ImageFilter;

final colors = GiroColorScheme.of(context);
final dark = Theme.of(context).brightness == Brightness.dark;
final radius = BorderRadius.circular(GiroTokens.radiusSm);

ClipRRect(
  borderRadius: radius,
  child: BackdropFilter(
    filter: ImageFilter.blur(sigmaX: ${D.blur}, sigmaY: ${D.blur}),
    child: DecoratedBox(
      decoration: BoxDecoration(
        color: colors.surfaceDefault.withValues(alpha: ${D.veil!.light / 100}),
        borderRadius: radius,
        border: Border.all(
          color: colors.textPrimary.withValues(alpha: dark ? ${D.border!.dark / 100} : ${D.border!.light / 100}),
          width: GiroTokens.borderWidthDefault,
        ),
      ),
      child: Stack(children: [
        // O brilho: 1px branco na beira de cima.
        Positioned(top: 0, left: 0, right: 0, height: 1,
          child: ColoredBox(color: Colors.white.withValues(alpha: ${D.highlight! / 100}))),
        child,
      ]),
    ),
  ),
)`;

/**
 * O vidro do Giro: a superfície translúcida do que flutua sobre o conteúdo. O vidro do header
 * é o padrão; cada variação muda só a propriedade que a situação pede. Fonte da página
 * Fundamentos › Vidro (tabela, amostras e código).
 *
 * Ainda não há tokens de vidro: o desfoque está em px e o véu é um token de cor misturado com
 * transparente. Os valores são os que o Hub usa hoje, escritos à mão no CSS dele (header.css,
 * brand-fab.css, ai-fab.css, blog.css e feedback.css). Ao mudar um valor aqui, mude lá também,
 * até os tokens chegarem.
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
  /** Contorno: a borda fina e a sombra. O vidro que cobre a tela não tem. */
  edge: boolean;
}

/** A borda do vidro: o texto principal a 12%, na espessura padrão. Clara no escuro, escura no claro. */
export const GLASS_BORDER = { token: 'color.text.primary', amount: 12, width: 'border.width.default' };

/** A sombra do padrão. As variações seguem a elevação do elemento (Forma e elevação). */
export const GLASS_SHADOW = 'shadow.raised';

export const GLASS: Glass[] = [
  {
    id: 'padrao',
    name: 'Padrão',
    change: 'Sem véu: só desfoque, borda fina e sombra leve. A página continua aparecendo por trás.',
    use: 'Barras e botões fixos sobre a página, com texto curto: o header, o botão flutuante, um aviso fixo no canto.',
    blur: 10,
    edge: true,
  },
  {
    id: 'leitura',
    name: 'Leitura',
    change: 'Ganha o véu da superfície, quase opaco: o texto corrido fica legível sobre qualquer conteúdo.',
    use: 'Painéis e balões com frases ou listas: um console flutuante, um balão de fala, um menu sobre a página.',
    blur: 10,
    veil: { token: 'color.surface.default', light: 92, dark: 92, space: 'srgb' },
    edge: true,
  },
  {
    id: 'imagem',
    name: 'Sobre imagem',
    change: 'Desfoque mais forte e um véu que depende do tema: uma foto tem mais contraste que uma página.',
    use: 'Texto sobre foto ou capa, como o título de um destaque.',
    blur: 20,
    veil: { token: 'color.surface.default', light: 50, dark: 72, space: 'oklab' },
    edge: true,
  },
  {
    id: 'tela',
    name: 'Tela inteira',
    change: 'Cobre a página com o véu do fundo e perde o contorno: deixa de ser um objeto e vira uma camada.',
    use: 'Atrás de um conteúdo que ocupa a tela, como um formulário de feedback que se abre sobre a página.',
    blur: 16,
    veil: { token: 'color.background.default', light: 72, dark: 72, space: 'srgb' },
    edge: false,
  },
];

export const GLASS_DEFAULT = GLASS[0];

const mix = (token: string, amount: number, space: GlassVeil['space'] = 'srgb') =>
  `color-mix(in ${space}, var(${cssVar(token)}) ${amount}%, transparent)`;

/** O véu em CSS, num tema. */
export const glassVeilCss = (glass: Glass, theme: 'light' | 'dark') =>
  glass.veil ? mix(glass.veil.token, glass.veil[theme], glass.veil.space) : 'transparent';

export const glassBorderCss = () =>
  `var(${cssVar(GLASS_BORDER.width)}) solid ${mix(GLASS_BORDER.token, GLASS_BORDER.amount)}`;

/**
 * Variáveis da amostra viva: o CSS da página (glass.css) lê estas. `shadow` troca a sombra
 * pela da elevação do elemento (um painel que se abre usa `shadow.overlay`).
 */
export const glassSampleStyle = (glass: Glass, shadow = GLASS_SHADOW) =>
  [
    `--glass-blur: ${glass.blur}px`,
    `--glass-veil: ${glassVeilCss(glass, 'light')}`,
    `--glass-veil-dark: ${glassVeilCss(glass, 'dark')}`,
    `--glass-border: ${glass.edge ? glassBorderCss() : 'none'}`,
    `--glass-shadow: ${glass.edge ? `var(${cssVar(shadow)})` : 'none'}`,
  ].join('; ');

/** O padrão em CSS, para copiar. */
export const GLASS_CSS = `.header {
  background: transparent;
  backdrop-filter: blur(${GLASS_DEFAULT.blur}px);
  -webkit-backdrop-filter: blur(${GLASS_DEFAULT.blur}px);
  border: ${glassBorderCss()};
  border-radius: var(--radius-sm);
  box-shadow: var(${cssVar(GLASS_SHADOW)});
}`;

/** O padrão no Flutter: a sombra fica fora do recorte, como no CSS. */
export const GLASS_DART = `import 'dart:ui' show ImageFilter;

import 'package:flutter_giro/flutter_giro.dart';

final colors = GiroColorScheme.of(context);
final radius = BorderRadius.circular(GiroTokens.radiusSm);

DecoratedBox(
  decoration: BoxDecoration(
    borderRadius: radius,
    boxShadow: [
      for (final shadow in GiroTokens.shadowRaised)
        BoxShadow(
          color: shadow.color,
          offset: shadow.offset,
          blurRadius: shadow.blurRadius,
          blurStyle: BlurStyle.outer,
        ),
    ],
  ),
  child: ClipRRect(
    borderRadius: radius,
    child: BackdropFilter(
      filter: ImageFilter.blur(sigmaX: ${GLASS_DEFAULT.blur}, sigmaY: ${GLASS_DEFAULT.blur}),
      child: DecoratedBox(
        decoration: BoxDecoration(
          border: Border.all(
            color: colors.textPrimary.withValues(alpha: ${GLASS_BORDER.amount / 100}),
            width: GiroTokens.borderWidthDefault,
          ),
          borderRadius: radius,
        ),
        child: child,
      ),
    ),
  ),
)`;

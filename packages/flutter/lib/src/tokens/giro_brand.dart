// Gerado por packages/tokens/scripts/build-dart.mjs, a partir de packages/tokens/src.
// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.

import 'package:flutter/material.dart';

import 'giro_tokens.dart';

/// Marca do produto, pelo contrato de marca do Giro (versão 5): os tokens core que o
/// produto pode trocar e a família tipográfica. `GiroBrand()` é a marca Giro.
///
/// O Playground de temas do Hub exporta um `giro_brand.dart` pronto, com o contraste conferido.
/// A fonte da marca precisa estar no app (`fonts:` no pubspec.yaml).
@immutable
class GiroBrand {
  const GiroBrand({
    this.brandPrimary100 = const Color(0xFFCADAFF),
    this.brandPrimary200,
    this.brandPrimary300 = const Color(0xFF4F83FB),
    this.brandPrimary400,
    this.brandPrimary500 = const Color(0xFF3B45F2),
    this.brandPrimary600 = const Color(0xFF3032D6),
    this.brandPrimary700 = const Color(0xFF0D1874),
    this.brandPrimaryOn = const Color(0xFFFFFFFF),
    this.brandSecondary100 = const Color(0xFFEEFFD8),
    this.brandSecondary200,
    this.brandSecondary300 = const Color(0xFFD3FF9A),
    this.brandSecondary400,
    this.brandSecondary500 = const Color(0xFF8CD92A),
    this.brandSecondary600 = const Color(0xFF7FC721),
    this.brandSecondary700 = const Color(0xFF549500),
    this.brandSecondaryOn = const Color(0xFF111119),
    this.feedbackSuccess100 = const Color(0xFFC1FAE6),
    this.feedbackSuccess200,
    this.feedbackSuccess300 = const Color(0xFF6CF4C3),
    this.feedbackSuccess400,
    this.feedbackSuccess500 = const Color(0xFF0AED9B),
    this.feedbackSuccess600,
    this.feedbackSuccess700 = const Color(0xFF0C784B),
    this.feedbackAlert100 = const Color(0xFFFFC7D8),
    this.feedbackAlert200,
    this.feedbackAlert300 = const Color(0xFFFF7495),
    this.feedbackAlert400,
    this.feedbackAlert500 = const Color(0xFFE81E42),
    this.feedbackAlert600,
    this.feedbackAlert700 = const Color(0xFFB4052F),
    this.fontFamily = 'Figtree',
    this.dark,
  });

  /// A marca Giro.
  static const giro = GiroBrand();

  /// Versão do contrato de marca que esta classe segue.
  static const contractVersion = 5;

  /// `--color-brand-primary-100`: Primária, fundo suave.
  final Color brandPrimary100;

  /// `--color-brand-primary-200`: Primária, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 100 com 50% do 300 da própria marca.
  final Color? brandPrimary200;

  /// `--color-brand-primary-300`: Primária, texto, ícone e borda no escuro.
  final Color brandPrimary300;

  /// `--color-brand-primary-400`: Primária, ação no escuro.
  /// Se ficar de fora, é calculado: 60% do 500 com 40% do 300 da própria marca.
  final Color? brandPrimary400;

  /// `--color-brand-primary-500`: Primária, principal; hover no escuro.
  final Color brandPrimary500;

  /// `--color-brand-primary-600`: Primária, hover; pressionado no escuro.
  final Color brandPrimary600;

  /// `--color-brand-primary-700`: Primária, pressionado; fundo suave no escuro.
  final Color brandPrimary700;

  /// `--color-brand-primary-on`: Primária, texto e ícone sobre a cor.
  final Color brandPrimaryOn;

  /// `--color-brand-secondary-100`: Secundária, fundo suave.
  final Color brandSecondary100;

  /// `--color-brand-secondary-200`: Secundária, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 100 com 50% do 300 da própria marca.
  final Color? brandSecondary200;

  /// `--color-brand-secondary-300`: Secundária, texto, ícone e borda no escuro.
  final Color brandSecondary300;

  /// `--color-brand-secondary-400`: Secundária, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 300 com 50% do 500 da própria marca.
  final Color? brandSecondary400;

  /// `--color-brand-secondary-500`: Secundária, principal.
  final Color brandSecondary500;

  /// `--color-brand-secondary-600`: Secundária, hover.
  final Color brandSecondary600;

  /// `--color-brand-secondary-700`: Secundária, pressionado; fundo suave no escuro.
  final Color brandSecondary700;

  /// `--color-brand-secondary-on`: Secundária, texto e ícone sobre a cor.
  final Color brandSecondaryOn;

  /// `--color-feedback-success-100`: Sucesso, fundo suave.
  final Color feedbackSuccess100;

  /// `--color-feedback-success-200`: Sucesso, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 100 com 50% do 300 da própria marca.
  final Color? feedbackSuccess200;

  /// `--color-feedback-success-300`: Sucesso, texto e ícone no escuro.
  final Color feedbackSuccess300;

  /// `--color-feedback-success-400`: Sucesso, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 300 com 50% do 500 da própria marca.
  final Color? feedbackSuccess400;

  /// `--color-feedback-success-500`: Sucesso, fundo de destaque.
  final Color feedbackSuccess500;

  /// `--color-feedback-success-600`: Sucesso, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 500 com 50% do 700 da própria marca.
  final Color? feedbackSuccess600;

  /// `--color-feedback-success-700`: Sucesso, texto e ícone no claro; fundo suave no escuro.
  final Color feedbackSuccess700;

  /// `--color-feedback-alert-100`: Alerta, fundo suave.
  final Color feedbackAlert100;

  /// `--color-feedback-alert-200`: Alerta, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 100 com 50% do 300 da própria marca.
  final Color? feedbackAlert200;

  /// `--color-feedback-alert-300`: Alerta, texto, ícone e ação no escuro.
  final Color feedbackAlert300;

  /// `--color-feedback-alert-400`: Alerta, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 300 com 50% do 500 da própria marca.
  final Color? feedbackAlert400;

  /// `--color-feedback-alert-500`: Alerta, ação no claro.
  final Color feedbackAlert500;

  /// `--color-feedback-alert-600`: Alerta, tom intermediário.
  /// Se ficar de fora, é calculado: 50% do 500 com 50% do 700 da própria marca.
  final Color? feedbackAlert600;

  /// `--color-feedback-alert-700`: Alerta, texto e ícone no claro; fundo de destaque.
  final Color feedbackAlert700;

  /// Família tipográfica (`--font-family-primary`). Precisa dos pesos 400, 500, 700 e de estar no app.
  final String fontFamily;

  /// Valores próprios do tema escuro, só o que muda. Sem ele, o escuro usa os mesmos do claro.
  final GiroBrandDark? dark;

  /// A paleta do tema: a do Giro com os tokens da marca (no escuro, com os valores próprios dele).
  GiroPalette palette(Brightness brightness) {
    final d = brightness == Brightness.dark ? dark : null;
    final brandPrimary100 = d?.brandPrimary100 ?? this.brandPrimary100;
    final brandPrimary300 = d?.brandPrimary300 ?? this.brandPrimary300;
    final brandPrimary500 = d?.brandPrimary500 ?? this.brandPrimary500;
    final brandPrimary600 = d?.brandPrimary600 ?? this.brandPrimary600;
    final brandPrimary700 = d?.brandPrimary700 ?? this.brandPrimary700;
    final brandPrimaryOn = d?.brandPrimaryOn ?? this.brandPrimaryOn;
    final brandSecondary100 = d?.brandSecondary100 ?? this.brandSecondary100;
    final brandSecondary300 = d?.brandSecondary300 ?? this.brandSecondary300;
    final brandSecondary500 = d?.brandSecondary500 ?? this.brandSecondary500;
    final brandSecondary600 = d?.brandSecondary600 ?? this.brandSecondary600;
    final brandSecondary700 = d?.brandSecondary700 ?? this.brandSecondary700;
    final brandSecondaryOn = d?.brandSecondaryOn ?? this.brandSecondaryOn;
    final feedbackSuccess100 = d?.feedbackSuccess100 ?? this.feedbackSuccess100;
    final feedbackSuccess300 = d?.feedbackSuccess300 ?? this.feedbackSuccess300;
    final feedbackSuccess500 = d?.feedbackSuccess500 ?? this.feedbackSuccess500;
    final feedbackSuccess700 = d?.feedbackSuccess700 ?? this.feedbackSuccess700;
    final feedbackAlert100 = d?.feedbackAlert100 ?? this.feedbackAlert100;
    final feedbackAlert300 = d?.feedbackAlert300 ?? this.feedbackAlert300;
    final feedbackAlert500 = d?.feedbackAlert500 ?? this.feedbackAlert500;
    final feedbackAlert700 = d?.feedbackAlert700 ?? this.feedbackAlert700;
    return GiroPalette(
      brandPrimary100: brandPrimary100,
      brandPrimary200: d?.brandPrimary200 ?? (d?.brandPrimary100 == null && d?.brandPrimary300 == null ? brandPrimary200 : null) ?? _mix(brandPrimary100, brandPrimary300, 0.5),
      brandPrimary300: brandPrimary300,
      brandPrimary400: d?.brandPrimary400 ?? (d?.brandPrimary500 == null && d?.brandPrimary300 == null ? brandPrimary400 : null) ?? _mix(brandPrimary500, brandPrimary300, 0.4),
      brandPrimary500: brandPrimary500,
      brandPrimary600: brandPrimary600,
      brandPrimary700: brandPrimary700,
      brandPrimaryOn: brandPrimaryOn,
      brandSecondary100: brandSecondary100,
      brandSecondary200: d?.brandSecondary200 ?? (d?.brandSecondary100 == null && d?.brandSecondary300 == null ? brandSecondary200 : null) ?? _mix(brandSecondary100, brandSecondary300, 0.5),
      brandSecondary300: brandSecondary300,
      brandSecondary400: d?.brandSecondary400 ?? (d?.brandSecondary300 == null && d?.brandSecondary500 == null ? brandSecondary400 : null) ?? _mix(brandSecondary300, brandSecondary500, 0.5),
      brandSecondary500: brandSecondary500,
      brandSecondary600: brandSecondary600,
      brandSecondary700: brandSecondary700,
      brandSecondaryOn: brandSecondaryOn,
      feedbackSuccess100: feedbackSuccess100,
      feedbackSuccess200: d?.feedbackSuccess200 ?? (d?.feedbackSuccess100 == null && d?.feedbackSuccess300 == null ? feedbackSuccess200 : null) ?? _mix(feedbackSuccess100, feedbackSuccess300, 0.5),
      feedbackSuccess300: feedbackSuccess300,
      feedbackSuccess400: d?.feedbackSuccess400 ?? (d?.feedbackSuccess300 == null && d?.feedbackSuccess500 == null ? feedbackSuccess400 : null) ?? _mix(feedbackSuccess300, feedbackSuccess500, 0.5),
      feedbackSuccess500: feedbackSuccess500,
      feedbackSuccess600: d?.feedbackSuccess600 ?? (d?.feedbackSuccess500 == null && d?.feedbackSuccess700 == null ? feedbackSuccess600 : null) ?? _mix(feedbackSuccess500, feedbackSuccess700, 0.5),
      feedbackSuccess700: feedbackSuccess700,
      feedbackAlert100: feedbackAlert100,
      feedbackAlert200: d?.feedbackAlert200 ?? (d?.feedbackAlert100 == null && d?.feedbackAlert300 == null ? feedbackAlert200 : null) ?? _mix(feedbackAlert100, feedbackAlert300, 0.5),
      feedbackAlert300: feedbackAlert300,
      feedbackAlert400: d?.feedbackAlert400 ?? (d?.feedbackAlert300 == null && d?.feedbackAlert500 == null ? feedbackAlert400 : null) ?? _mix(feedbackAlert300, feedbackAlert500, 0.5),
      feedbackAlert500: feedbackAlert500,
      feedbackAlert600: d?.feedbackAlert600 ?? (d?.feedbackAlert500 == null && d?.feedbackAlert700 == null ? feedbackAlert600 : null) ?? _mix(feedbackAlert500, feedbackAlert700, 0.5),
      feedbackAlert700: feedbackAlert700,
    );
  }
}

/// Mistura em sRGB com 8 bits por canal, igual à do contrato (`mixHex`) e à do Hub:
/// o resultado é o mesmo hex nas três plataformas.
Color _mix(Color a, Color b, double t) {
  // Parte dos canais inteiros: numa mistura meio a meio, o arredondamento da fração muda o hex.
  int channel(double x, double y) {
    final (from, to) = ((x * 255).round(), (y * 255).round());
    return (from + (to - from) * t).round();
  }
  return Color.fromARGB(255, channel(a.r, b.r), channel(a.g, b.g), channel(a.b, b.b));
}

/// Valores da marca só para o tema escuro (bloco `[data-theme="dark"]` do contrato).
/// O que ficar de fora usa o valor do claro.
@immutable
class GiroBrandDark {
  const GiroBrandDark({
    this.brandPrimary100,
    this.brandPrimary200,
    this.brandPrimary300,
    this.brandPrimary400,
    this.brandPrimary500,
    this.brandPrimary600,
    this.brandPrimary700,
    this.brandPrimaryOn,
    this.brandSecondary100,
    this.brandSecondary200,
    this.brandSecondary300,
    this.brandSecondary400,
    this.brandSecondary500,
    this.brandSecondary600,
    this.brandSecondary700,
    this.brandSecondaryOn,
    this.feedbackSuccess100,
    this.feedbackSuccess200,
    this.feedbackSuccess300,
    this.feedbackSuccess400,
    this.feedbackSuccess500,
    this.feedbackSuccess600,
    this.feedbackSuccess700,
    this.feedbackAlert100,
    this.feedbackAlert200,
    this.feedbackAlert300,
    this.feedbackAlert400,
    this.feedbackAlert500,
    this.feedbackAlert600,
    this.feedbackAlert700,
  });

  /// `--color-brand-primary-100` no escuro.
  final Color? brandPrimary100;

  /// `--color-brand-primary-200` no escuro.
  final Color? brandPrimary200;

  /// `--color-brand-primary-300` no escuro.
  final Color? brandPrimary300;

  /// `--color-brand-primary-400` no escuro.
  final Color? brandPrimary400;

  /// `--color-brand-primary-500` no escuro.
  final Color? brandPrimary500;

  /// `--color-brand-primary-600` no escuro.
  final Color? brandPrimary600;

  /// `--color-brand-primary-700` no escuro.
  final Color? brandPrimary700;

  /// `--color-brand-primary-on` no escuro.
  final Color? brandPrimaryOn;

  /// `--color-brand-secondary-100` no escuro.
  final Color? brandSecondary100;

  /// `--color-brand-secondary-200` no escuro.
  final Color? brandSecondary200;

  /// `--color-brand-secondary-300` no escuro.
  final Color? brandSecondary300;

  /// `--color-brand-secondary-400` no escuro.
  final Color? brandSecondary400;

  /// `--color-brand-secondary-500` no escuro.
  final Color? brandSecondary500;

  /// `--color-brand-secondary-600` no escuro.
  final Color? brandSecondary600;

  /// `--color-brand-secondary-700` no escuro.
  final Color? brandSecondary700;

  /// `--color-brand-secondary-on` no escuro.
  final Color? brandSecondaryOn;

  /// `--color-feedback-success-100` no escuro.
  final Color? feedbackSuccess100;

  /// `--color-feedback-success-200` no escuro.
  final Color? feedbackSuccess200;

  /// `--color-feedback-success-300` no escuro.
  final Color? feedbackSuccess300;

  /// `--color-feedback-success-400` no escuro.
  final Color? feedbackSuccess400;

  /// `--color-feedback-success-500` no escuro.
  final Color? feedbackSuccess500;

  /// `--color-feedback-success-600` no escuro.
  final Color? feedbackSuccess600;

  /// `--color-feedback-success-700` no escuro.
  final Color? feedbackSuccess700;

  /// `--color-feedback-alert-100` no escuro.
  final Color? feedbackAlert100;

  /// `--color-feedback-alert-200` no escuro.
  final Color? feedbackAlert200;

  /// `--color-feedback-alert-300` no escuro.
  final Color? feedbackAlert300;

  /// `--color-feedback-alert-400` no escuro.
  final Color? feedbackAlert400;

  /// `--color-feedback-alert-500` no escuro.
  final Color? feedbackAlert500;

  /// `--color-feedback-alert-600` no escuro.
  final Color? feedbackAlert600;

  /// `--color-feedback-alert-700` no escuro.
  final Color? feedbackAlert700;
}

/// Contraste mínimo de cada par do contrato de marca.
const giroBrandMinContrast = 4.5;

/// Um par de cores que a marca precisa sustentar. [theme] é `light` ou `dark` (o par só vale
/// nesse tema) ou `both` (nos dois; no escuro, só se a marca tiver valores próprios). [p] é a
/// paleta do tema e [c] o esquema de cores dele.
typedef GiroBrandCheck = ({
  String scale,
  String label,
  String theme,
  Color Function(GiroPalette p, GiroColorScheme c) foreground,
  Color Function(GiroPalette p, GiroColorScheme c) background,
});

/// Os pares do contrato de marca.
final List<GiroBrandCheck> giroBrandChecks = [
  (scale: 'Primária', label: 'Botão (on sobre 500)', theme: 'both', foreground: (p, c) => p.brandPrimaryOn, background: (p, c) => p.brandPrimary500),
  (scale: 'Primária', label: 'Botão no escuro (on sobre 400)', theme: 'dark', foreground: (p, c) => p.brandPrimaryOn, background: (p, c) => p.brandPrimary400),
  (scale: 'Primária', label: 'Hover (on sobre 600)', theme: 'both', foreground: (p, c) => p.brandPrimaryOn, background: (p, c) => p.brandPrimary600),
  (scale: 'Primária', label: 'Pressionado (on sobre 700)', theme: 'both', foreground: (p, c) => p.brandPrimaryOn, background: (p, c) => p.brandPrimary700),
  (scale: 'Primária', label: 'Texto de marca (500 sobre o fundo)', theme: 'light', foreground: (p, c) => p.brandPrimary500, background: (p, c) => c.backgroundDefault),
  (scale: 'Primária', label: 'Texto de marca (300 sobre o fundo)', theme: 'dark', foreground: (p, c) => p.brandPrimary300, background: (p, c) => c.backgroundDefault),
  (scale: 'Primária', label: 'Chip e aviso (texto sobre o 100)', theme: 'light', foreground: (p, c) => c.textPrimary, background: (p, c) => p.brandPrimary100),
  (scale: 'Primária', label: 'Chip e aviso (texto sobre o 700)', theme: 'dark', foreground: (p, c) => c.textPrimary, background: (p, c) => p.brandPrimary700),
  (scale: 'Secundária', label: 'Botão (on sobre 500)', theme: 'both', foreground: (p, c) => p.brandSecondaryOn, background: (p, c) => p.brandSecondary500),
  (scale: 'Secundária', label: 'Hover (on sobre 600)', theme: 'both', foreground: (p, c) => p.brandSecondaryOn, background: (p, c) => p.brandSecondary600),
  (scale: 'Secundária', label: 'Pressionado (on sobre 700)', theme: 'both', foreground: (p, c) => p.brandSecondaryOn, background: (p, c) => p.brandSecondary700),
  (scale: 'Sucesso', label: 'Texto sobre sucesso (escuro sobre 500)', theme: 'both', foreground: (p, c) => c.textOnSuccess, background: (p, c) => p.feedbackSuccess500),
  (scale: 'Sucesso', label: 'Texto de sucesso (700 sobre o fundo)', theme: 'light', foreground: (p, c) => p.feedbackSuccess700, background: (p, c) => c.backgroundDefault),
  (scale: 'Sucesso', label: 'Texto de sucesso (300 sobre o fundo)', theme: 'dark', foreground: (p, c) => p.feedbackSuccess300, background: (p, c) => c.backgroundDefault),
  (scale: 'Sucesso', label: 'Chip e aviso (texto sobre o 100)', theme: 'light', foreground: (p, c) => c.textPrimary, background: (p, c) => p.feedbackSuccess100),
  (scale: 'Sucesso', label: 'Chip e aviso (texto sobre o 700)', theme: 'dark', foreground: (p, c) => c.textPrimary, background: (p, c) => p.feedbackSuccess700),
  (scale: 'Alerta', label: 'Texto sobre alerta (branco sobre 700)', theme: 'both', foreground: (p, c) => c.textOnAlert, background: (p, c) => p.feedbackAlert700),
  (scale: 'Alerta', label: 'Texto de alerta (700 sobre o fundo)', theme: 'light', foreground: (p, c) => p.feedbackAlert700, background: (p, c) => c.backgroundDefault),
  (scale: 'Alerta', label: 'Texto de alerta (300 sobre o fundo)', theme: 'dark', foreground: (p, c) => p.feedbackAlert300, background: (p, c) => c.backgroundDefault),
  (scale: 'Alerta', label: 'Chip e aviso (texto sobre o 100)', theme: 'light', foreground: (p, c) => c.textPrimary, background: (p, c) => p.feedbackAlert100),
  (scale: 'Alerta', label: 'Chip e aviso (texto sobre o 700)', theme: 'dark', foreground: (p, c) => c.textPrimary, background: (p, c) => p.feedbackAlert700),
];

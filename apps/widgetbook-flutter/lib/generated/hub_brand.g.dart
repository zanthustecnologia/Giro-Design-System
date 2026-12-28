// GERADO por scripts/generate-docs.mjs. Não edite: mude a fonte e rode `pnpm --filter widgetbook-flutter generate-docs`.
// Fontes: packages/tokens/build/brand/contract.json e BRAND_KEY em apps/hub/src/themes/brand.ts.

import 'package:flutter_giro/flutter_giro.dart';

/// Chave em que o Playground do Hub guarda a marca no navegador.
const hubBrandKey = 'giro-playground-brand';

Color? _color(Map<String, dynamic>? palette, String scale, String step) {
  final value = (palette?[scale] as Map<String, dynamic>?)?[step];
  if (value is! String || !RegExp(r'^#[0-9a-fA-F]{6}$').hasMatch(value)) return null;
  return Color(int.parse('FF${value.substring(1)}', radix: 16));
}

/// A marca do Playground (o JSON que ele guarda) como GiroBrand. O que faltar fica com o Giro;
/// o escuro, quando a marca tem cores próprias, vai inteiro no GiroBrandDark.
GiroBrand brandFromHub(Map<String, dynamic> json) {
  final dark = json['dark'] as Map<String, dynamic>?;
  return GiroBrand(
    brandPrimary100: _color(json, 'primary', '100') ?? GiroBrand.giro.brandPrimary100,
    brandPrimary200: _color(json, 'primary', '200'),
    brandPrimary300: _color(json, 'primary', '300') ?? GiroBrand.giro.brandPrimary300,
    brandPrimary400: _color(json, 'primary', '400'),
    brandPrimary500: _color(json, 'primary', '500') ?? GiroBrand.giro.brandPrimary500,
    brandPrimary600: _color(json, 'primary', '600') ?? GiroBrand.giro.brandPrimary600,
    brandPrimary700: _color(json, 'primary', '700') ?? GiroBrand.giro.brandPrimary700,
    brandPrimaryOn: _color(json, 'primary', 'on') ?? GiroBrand.giro.brandPrimaryOn,
    brandSecondary100: _color(json, 'secondary', '100') ?? GiroBrand.giro.brandSecondary100,
    brandSecondary200: _color(json, 'secondary', '200'),
    brandSecondary300: _color(json, 'secondary', '300') ?? GiroBrand.giro.brandSecondary300,
    brandSecondary400: _color(json, 'secondary', '400'),
    brandSecondary500: _color(json, 'secondary', '500') ?? GiroBrand.giro.brandSecondary500,
    brandSecondary600: _color(json, 'secondary', '600') ?? GiroBrand.giro.brandSecondary600,
    brandSecondary700: _color(json, 'secondary', '700') ?? GiroBrand.giro.brandSecondary700,
    brandSecondaryOn: _color(json, 'secondary', 'on') ?? GiroBrand.giro.brandSecondaryOn,
    feedbackSuccess100: _color(json, 'success', '100') ?? GiroBrand.giro.feedbackSuccess100,
    feedbackSuccess200: _color(json, 'success', '200'),
    feedbackSuccess300: _color(json, 'success', '300') ?? GiroBrand.giro.feedbackSuccess300,
    feedbackSuccess400: _color(json, 'success', '400'),
    feedbackSuccess500: _color(json, 'success', '500') ?? GiroBrand.giro.feedbackSuccess500,
    feedbackSuccess600: _color(json, 'success', '600') ?? GiroBrand.giro.feedbackSuccess600,
    feedbackSuccess700: _color(json, 'success', '700') ?? GiroBrand.giro.feedbackSuccess700,
    feedbackAlert100: _color(json, 'alert', '100') ?? GiroBrand.giro.feedbackAlert100,
    feedbackAlert200: _color(json, 'alert', '200'),
    feedbackAlert300: _color(json, 'alert', '300') ?? GiroBrand.giro.feedbackAlert300,
    feedbackAlert400: _color(json, 'alert', '400'),
    feedbackAlert500: _color(json, 'alert', '500') ?? GiroBrand.giro.feedbackAlert500,
    feedbackAlert600: _color(json, 'alert', '600'),
    feedbackAlert700: _color(json, 'alert', '700') ?? GiroBrand.giro.feedbackAlert700,
    dark: dark == null
        ? null
        : GiroBrandDark(
          brandPrimary100: _color(dark, 'primary', '100'),
          brandPrimary200: _color(dark, 'primary', '200'),
          brandPrimary300: _color(dark, 'primary', '300'),
          brandPrimary400: _color(dark, 'primary', '400'),
          brandPrimary500: _color(dark, 'primary', '500'),
          brandPrimary600: _color(dark, 'primary', '600'),
          brandPrimary700: _color(dark, 'primary', '700'),
          brandPrimaryOn: _color(dark, 'primary', 'on'),
          brandSecondary100: _color(dark, 'secondary', '100'),
          brandSecondary200: _color(dark, 'secondary', '200'),
          brandSecondary300: _color(dark, 'secondary', '300'),
          brandSecondary400: _color(dark, 'secondary', '400'),
          brandSecondary500: _color(dark, 'secondary', '500'),
          brandSecondary600: _color(dark, 'secondary', '600'),
          brandSecondary700: _color(dark, 'secondary', '700'),
          brandSecondaryOn: _color(dark, 'secondary', 'on'),
          feedbackSuccess100: _color(dark, 'success', '100'),
          feedbackSuccess200: _color(dark, 'success', '200'),
          feedbackSuccess300: _color(dark, 'success', '300'),
          feedbackSuccess400: _color(dark, 'success', '400'),
          feedbackSuccess500: _color(dark, 'success', '500'),
          feedbackSuccess600: _color(dark, 'success', '600'),
          feedbackSuccess700: _color(dark, 'success', '700'),
          feedbackAlert100: _color(dark, 'alert', '100'),
          feedbackAlert200: _color(dark, 'alert', '200'),
          feedbackAlert300: _color(dark, 'alert', '300'),
          feedbackAlert400: _color(dark, 'alert', '400'),
          feedbackAlert500: _color(dark, 'alert', '500'),
          feedbackAlert600: _color(dark, 'alert', '600'),
          feedbackAlert700: _color(dark, 'alert', '700'),
          ),
  );
}

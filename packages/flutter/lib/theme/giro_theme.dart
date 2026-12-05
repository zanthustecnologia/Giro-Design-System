import 'package:flutter/material.dart';

import '../components/buttons/button_theme.dart';
import '../components/checkbox/checkbox_theme.dart';
import '../components/chips/chips_theme.dart';
import '../components/dialogs/dialog_theme.dart';
import '../components/radio/radio_theme.dart';
import '../components/switch/switch_theme.dart';
import '../src/giro_field.dart';
import '../tokens/giro_brand.dart';
import '../tokens/giro_specs.dart';
import '../tokens/giro_tokens.dart';
import 'giro_brand_contrast.dart';

/// Aplica o Giro no tema do app:
///
/// ```dart
/// MaterialApp(
///   theme: applyGiroTheme(ThemeData.light(), brand: minhaMarca),
///   darkTheme: applyGiroTheme(ThemeData.dark(), brand: minhaMarca),
/// )
/// ```
///
/// [brand] é a marca do produto (o Playground de temas do Hub exporta um `giro_brand.dart`);
/// sem ela, a marca Giro. O tema (claro ou escuro) segue o brilho de [base].
///
/// O tema recebe o [GiroColorScheme] (os papéis de cor do Giro, em
/// `GiroColorScheme.of(context)`), o `colorScheme` do Material tirado desses papéis, a
/// tipografia do Giro na fonte da marca e os temas dos componentes. Com [keepColorScheme], o
/// `colorScheme` e o fundo do Scaffold ficam os de [base]: o resto segue o Giro.
///
/// Em debug, avisa no console os pares de cor da marca abaixo do contraste mínimo.
ThemeData applyGiroTheme(
  ThemeData base, {
  GiroBrand brand = GiroBrand.giro,
  bool keepColorScheme = false,
}) {
  final brightness = base.brightness;
  final palette = brand.palette(brightness);
  final colors = brightness == Brightness.dark ? GiroColorScheme.dark(palette) : GiroColorScheme.light(palette);
  assert(() {
    debugReportGiroBrandContrast(brand, brightness);
    return true;
  }());
  final textTheme = base.textTheme.merge(_textTheme(brand.fontFamily, colors.textPrimary));
  final font = TextStyle(
    fontFamily: textTheme.bodyMedium!.fontFamily,
    fontFamilyFallback: textTheme.bodyMedium!.fontFamilyFallback,
  );

  return base.copyWith(
    colorScheme: keepColorScheme ? null : _colorScheme(colors, brightness),
    scaffoldBackgroundColor: keepColorScheme ? null : colors.backgroundDefault,
    textTheme: textTheme,
    extensions: [
      ...base.extensions.values.where((e) => e is! GiroColorScheme),
      colors,
    ],

    // Temas dos componentes, a partir dos Specs: seguem o tema (claro ou escuro) e a marca.
    filledButtonTheme: FilledButtonThemeData(style: giroFilledButtonStyle(GiroButtonSpec(colors), font)),
    outlinedButtonTheme: OutlinedButtonThemeData(style: giroOutlinedButtonStyle(GiroButtonSpec(colors), font)),
    textButtonTheme: TextButtonThemeData(style: giroTextButtonStyle(GiroButtonSpec(colors), font)),
    inputDecorationTheme: giroInputDecorationTheme(giroTextFieldStyle(GiroTextFieldSpec(colors)), font),
    dialogTheme: giroDialogTheme(GiroDialogSpec(colors), font),
    bottomSheetTheme: BottomSheetThemeData(
      backgroundColor: colors.surfaceDefault,
      surfaceTintColor: Colors.transparent,
      modalBarrierColor: giroDialogBarrier(GiroDialogSpec(colors)),
      dragHandleColor: colors.borderStrong,
    ),
    checkboxTheme: giroCheckboxTheme(GiroCheckboxSpec(colors)),
    radioTheme: giroRadioTheme(GiroRadioSpec(colors)),
    switchTheme: giroSwitchTheme(GiroSwitchSpec(colors)),
    chipTheme: giroChipsTheme(GiroChipsSpec(colors), font),
  );
}

/// Papéis do Giro → esquema do Material. `error` é a cor de texto e borda de erro (o Material
/// a usa assim nos campos) e `onError` o texto sobre ela: `text.inverse` contrasta nos dois temas.
ColorScheme _colorScheme(GiroColorScheme c, Brightness brightness) => ColorScheme(
      brightness: brightness,
      primary: c.interactivePrimaryDefault,
      onPrimary: c.textOnBrand,
      primaryContainer: c.surfaceBrandSubtle,
      onPrimaryContainer: c.textPrimary,
      inversePrimary: c.iconOnInverseBrand,
      secondary: c.interactiveSecondaryDefault,
      onSecondary: c.textOnSecondary,
      secondaryContainer: c.surfaceSubtle,
      onSecondaryContainer: c.textPrimary,
      error: c.textAlert,
      onError: c.textInverse,
      errorContainer: c.surfaceAlertSubtle,
      onErrorContainer: c.textPrimary,
      surface: c.surfaceDefault,
      onSurface: c.textPrimary,
      onSurfaceVariant: c.textSecondary,
      surfaceContainerLowest: c.surfaceDefault,
      surfaceContainerLow: c.surfaceDefault,
      surfaceContainer: c.surfaceSubtle,
      surfaceContainerHigh: c.surfaceSubtle,
      surfaceContainerHighest: c.surfaceSunken,
      outline: c.borderDefault,
      outlineVariant: c.borderSubtle,
      inverseSurface: c.surfaceInverse,
      onInverseSurface: c.textInverse,
      scrim: c.scrim,
      // A cor das sombras do Giro, sem a transparência (o Material a aplica pela elevação).
      shadow: GiroTokens.shadowRaised.first.color.withValues(alpha: 1),
      surfaceTint: Colors.transparent,
    );

/// A tipografia do Giro na fonte da marca. A Figtree vem no pacote; outra fonte, no app.
/// O título não tem espaçamento próprio: usa o do corpo.
TextTheme _textTheme(String fontFamily, Color color) {
  final font = TextStyle(
    fontFamily: fontFamily,
    package: fontFamily == GiroBrand.giro.fontFamily ? 'flutter_giro' : null,
    color: color,
  );
  TextStyle style(double size, double lineHeight, FontWeight weight, double letterSpacing) => font.copyWith(
        fontSize: size,
        height: lineHeight / size,
        fontWeight: weight,
        letterSpacing: letterSpacing * size,
      );

  return TextTheme(
    displayLarge: style(GiroTokens.fontSizeDisplayLg, GiroTokens.fontLineHeightDisplayLg, GiroTokens.fontWeightDisplay, GiroTokens.fontLetterSpacingDisplay),
    displayMedium: style(GiroTokens.fontSizeDisplayMd, GiroTokens.fontLineHeightDisplayMd, GiroTokens.fontWeightDisplay, GiroTokens.fontLetterSpacingDisplay),
    displaySmall: style(GiroTokens.fontSizeDisplaySm, GiroTokens.fontLineHeightDisplaySm, GiroTokens.fontWeightDisplay, GiroTokens.fontLetterSpacingDisplay),
    headlineLarge: style(GiroTokens.fontSizeHeadingLg, GiroTokens.fontLineHeightHeadingLg, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading),
    headlineMedium: style(GiroTokens.fontSizeHeadingMd, GiroTokens.fontLineHeightHeadingMd, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading),
    headlineSmall: style(GiroTokens.fontSizeHeadingSm, GiroTokens.fontLineHeightHeadingSm, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading),
    titleLarge: style(GiroTokens.fontSizeTitleLg, GiroTokens.fontLineHeightTitleLg, GiroTokens.fontWeightTitle, GiroTokens.fontLetterSpacingBody),
    titleMedium: style(GiroTokens.fontSizeTitleMd, GiroTokens.fontLineHeightTitleMd, GiroTokens.fontWeightTitle, GiroTokens.fontLetterSpacingBody),
    titleSmall: style(GiroTokens.fontSizeTitleSm, GiroTokens.fontLineHeightTitleSm, GiroTokens.fontWeightTitle, GiroTokens.fontLetterSpacingBody),
    bodyLarge: style(GiroTokens.fontSizeBodyLg, GiroTokens.fontLineHeightBodyLg, GiroTokens.fontWeightBody, GiroTokens.fontLetterSpacingBody),
    bodyMedium: style(GiroTokens.fontSizeBodyMd, GiroTokens.fontLineHeightBodyMd, GiroTokens.fontWeightBody, GiroTokens.fontLetterSpacingBody),
    bodySmall: style(GiroTokens.fontSizeBodySm, GiroTokens.fontLineHeightBodySm, GiroTokens.fontWeightBody, GiroTokens.fontLetterSpacingBody),
    labelLarge: style(GiroTokens.fontSizeLabelLg, GiroTokens.fontLineHeightLabelLg, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel),
    labelMedium: style(GiroTokens.fontSizeLabelMd, GiroTokens.fontLineHeightLabelMd, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel),
    labelSmall: style(GiroTokens.fontSizeLabelSm, GiroTokens.fontLineHeightLabelSm, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel),
  );
}

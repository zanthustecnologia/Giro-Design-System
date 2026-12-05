import 'package:flutter/material.dart';

import '../src/legacy_tokens.dart';
import '../tokens/giro_brand.dart';
import '../tokens/giro_tokens.dart';
import 'giro_brand_contrast.dart';
import '../components/buttons/button_tokens.dart';
import '../components/checkbox/checkbox_tokens.dart';
import '../components/chips/chip_tokens.dart';
import '../components/dialogs/dialog_tokens.dart';
import '../components/radio/radio_tokens.dart';
import '../components/switch/switch_tokens.dart';
import '../components/text_field/text_field_tokens.dart';

ButtonStyle _baseStyle({
  required TextStyle font,
  required Color fg,
  required Color bg,
  required Color hoverBg,
  required Color pressedBg,
  required Color disabledFg,
  required Color disabledBg,
  BorderSide? side,
}) {
  return ButtonStyle(
    textStyle: WidgetStateProperty.all(
      font.copyWith(
        fontSize: GiroButtonTokens.fontSize,
        fontWeight: GiroButtonTokens.fontWeightMedium,
        height: 1.0, // Important for vertical alignment
      ),
    ),

    shape: WidgetStateProperty.all(
      RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(GiroButtonTokens.radius),
      ),
    ),

    foregroundColor: WidgetStateProperty.resolveWith((states) {
      if (states.contains(WidgetState.disabled)) return disabledFg;
      return fg;
    }),

    backgroundColor: WidgetStateProperty.resolveWith((states) {
      if (states.contains(WidgetState.disabled)) return disabledBg;
      if (states.contains(WidgetState.pressed)) return pressedBg;
      if (states.contains(WidgetState.hovered)) return hoverBg;
      return bg;
    }),

    overlayColor: WidgetStateProperty.resolveWith((states) {
      if (states.contains(WidgetState.hovered)) {
        return hoverBg.withValues(alpha: 0.12);
      }
      if (states.contains(WidgetState.pressed)) {
        return pressedBg.withValues(alpha: 0.16);
      }
      return null;
    }),

    side: side == null ? null : WidgetStateProperty.all(side),

    tapTargetSize: MaterialTapTargetSize.shrinkWrap,
    elevation: WidgetStateProperty.all(0), // Flat buttons

    // Default to Large size for native buttons
    minimumSize: WidgetStateProperty.all(
      const Size(GiroButtonTokens.minWidthLg, GiroButtonTokens.heightLg),
    ),
    maximumSize: WidgetStateProperty.all(
      const Size(double.infinity, GiroButtonTokens.heightLg),
    ),
    padding: WidgetStateProperty.all(
      const EdgeInsets.symmetric(horizontal: GiroButtonTokens.paddingXLg),
    ),
  );
}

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

    // Temas dos componentes: ainda com os valores antigos, só no claro (etapa 4 do ROADMAP).
    filledButtonTheme: FilledButtonThemeData(
      style: _baseStyle(
        font: font,
        fg: GiroLegacyTokens.colorNeutralHighLight,
        bg: GiroLegacyTokens.colorBrandPrimaryDefault,
        hoverBg: GiroLegacyTokens.colorBrandPrimaryMedium,
        pressedBg: GiroLegacyTokens.colorBrandPrimaryDark,
        disabledBg: GiroLegacyTokens.colorNeutralHighLight,
        disabledFg: GiroLegacyTokens.colorNeutralLowLight,
      ),
    ),

    outlinedButtonTheme: OutlinedButtonThemeData(
      style: _baseStyle(
        font: font,
        fg: GiroLegacyTokens.colorBrandPrimaryDefault,
        bg: GiroLegacyTokens.colorNeutralHighDefault,
        hoverBg: GiroLegacyTokens.colorNeutralHighMedium,
        pressedBg: GiroLegacyTokens.colorNeutralHighDark,
        disabledBg: GiroLegacyTokens.colorNeutralHighDefault,
        disabledFg: GiroLegacyTokens.colorNeutralHighDark,
        side: GiroButtonTokens.outlinedBorder,
      ),
    ),

    textButtonTheme: TextButtonThemeData(
      style: _baseStyle(
        font: font,
        fg: GiroLegacyTokens.colorBrandPrimaryDefault,
        bg: Colors.transparent,
        hoverBg: GiroLegacyTokens.colorNeutralHighMedium,
        pressedBg: GiroLegacyTokens.colorNeutralHighDark,
        disabledBg: Colors.transparent,
        disabledFg: GiroLegacyTokens.colorNeutralHighDark,
      ).copyWith(
        backgroundColor: WidgetStateProperty.all(Colors.transparent),
      ),
    ),

    // Configuração Global de Inputs
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: GiroTextFieldTokens.backgroundColor,
      contentPadding: const EdgeInsets.symmetric(
        horizontal: GiroTextFieldTokens.paddingHorizontal,
      ),
      // Borda Padrão
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(GiroTextFieldTokens.borderRadius),
        borderSide: const BorderSide(
          color: GiroTextFieldTokens.borderColorDefault,
          width: GiroTextFieldTokens.borderWidth,
        ),
      ),
      // Borda Focada
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(GiroTextFieldTokens.borderRadius),
        borderSide: const BorderSide(
          color: GiroTextFieldTokens.borderColorFocus,
          width: GiroTextFieldTokens.borderWidth,
        ),
      ),
      // Borda de Erro
      errorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(GiroTextFieldTokens.borderRadius),
        borderSide: const BorderSide(
          color: GiroTextFieldTokens.borderColorError,
          width: GiroTextFieldTokens.borderWidth,
        ),
      ),
      focusedErrorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(GiroTextFieldTokens.borderRadius),
        borderSide: const BorderSide(
          color: GiroTextFieldTokens.borderColorError,
          width: GiroTextFieldTokens.borderWidth,
        ),
      ),
      hintStyle: font.copyWith(
        color: GiroTextFieldTokens.placeholderColor,
        fontSize: GiroTextFieldTokens.inputFontSize,
      ),
    ),

    bottomSheetTheme: const BottomSheetThemeData(
      backgroundColor: GiroLegacyTokens.colorNeutralHighDefault,
    ),

    dialogTheme: DialogThemeData(
      backgroundColor: GiroDialogTokens.backgroundColor,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(GiroDialogTokens.borderRadius),
        side: const BorderSide(
          color: GiroDialogTokens.borderColor,
          width: GiroDialogTokens.borderWidth,
        ),
      ),
    ),

    checkboxTheme: CheckboxThemeData(
      fillColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) {
          return states.contains(WidgetState.selected)
              ? GiroCheckboxTokens.disabledCheckedFillColor
              : Colors.transparent;
        }
        if (states.contains(WidgetState.selected)) {
          return GiroCheckboxTokens.checkedFillColor;
        }
        return Colors.transparent;
      }),
      checkColor: WidgetStateProperty.all(GiroCheckboxTokens.checkColor),
      side: WidgetStateBorderSide.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) {
          return const BorderSide(
            color: GiroCheckboxTokens.disabledBorderColor,
            width: GiroCheckboxTokens.borderWidth,
          );
        }
        if (states.contains(WidgetState.selected)) {
          return const BorderSide(
            color: GiroCheckboxTokens.checkedBorderColor,
            width: GiroCheckboxTokens.borderWidth,
          );
        }
        return const BorderSide(
          color: GiroCheckboxTokens.boxBorderColor,
          width: GiroCheckboxTokens.borderWidth,
        );
      }),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(GiroCheckboxTokens.borderRadius),
      ),
      overlayColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) return Colors.transparent;
        if (states.contains(WidgetState.pressed)) {
          return GiroCheckboxTokens.overlayPressColor;
        }
        if (states.contains(WidgetState.focused)) {
          return GiroCheckboxTokens.overlayFocusColor;
        }
        if (states.contains(WidgetState.hovered)) {
          return GiroCheckboxTokens.overlayHoverColor;
        }
        return Colors.transparent;
      }),
      splashRadius: GiroCheckboxTokens.splashRadius,
      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
      visualDensity: VisualDensity.compact,
    ),

    radioTheme: RadioThemeData(
      fillColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) {
          return GiroRadioTokens.disabledFillColor;
        }
        if (states.contains(WidgetState.selected)) {
          return GiroRadioTokens.fillColor;
        }
        return GiroRadioTokens.borderColor;
      }),
      overlayColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) return Colors.transparent;
        if (states.contains(WidgetState.pressed)) {
          return GiroRadioTokens.overlayPressColor;
        }
        if (states.contains(WidgetState.focused)) {
          return GiroRadioTokens.overlayFocusColor;
        }
        if (states.contains(WidgetState.hovered)) {
          return GiroRadioTokens.overlayHoverColor;
        }
        return Colors.transparent;
      }),
      splashRadius: GiroRadioTokens.splashRadius,
      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
      visualDensity: VisualDensity.compact,
    ),

    switchTheme: SwitchThemeData(
      trackColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) {
          if (states.contains(WidgetState.selected)) {
            return GiroSwitchTokens.trackCheckedDisabledColor;
          }
          return GiroSwitchTokens.trackDisabledColor;
        }
        if (states.contains(WidgetState.selected)) {
          if (states.contains(WidgetState.hovered)) {
            return GiroSwitchTokens.trackCheckedHoverColor;
          }
          return GiroSwitchTokens.trackCheckedColor;
        }
        if (states.contains(WidgetState.hovered)) {
          return GiroSwitchTokens.trackHoverColor;
        }
        return GiroSwitchTokens.trackColor;
      }),
      thumbColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.selected)) {
          return GiroSwitchTokens.thumbCheckedColor;
        }
        return GiroSwitchTokens.thumbColor;
      }),
      trackOutlineColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.selected)) return Colors.transparent;
        if (states.contains(WidgetState.disabled)) return Colors.transparent;
        return GiroSwitchTokens.trackBorderColor;
      }),
      trackOutlineWidth:
          WidgetStateProperty.all(GiroSwitchTokens.trackBorderWidth),
      overlayColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) return Colors.transparent;
        if (states.contains(WidgetState.pressed)) {
          return GiroSwitchTokens.focusColor.withValues(alpha: 0.2);
        }
        if (states.contains(WidgetState.focused)) {
          return GiroSwitchTokens.focusColor.withValues(alpha: 0.2);
        }
        return Colors.transparent;
      }),
      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
    ),

    chipTheme: ChipThemeData(
      backgroundColor: GiroChipTokens.backgroundColor,
      selectedColor: GiroChipTokens.selectedColor,
      disabledColor: GiroChipTokens.disabledColor,
      checkmarkColor: GiroChipTokens.checkmarkColor,
      deleteIconColor: GiroChipTokens.deleteIconColor,
      labelStyle: font.copyWith(
        fontSize: GiroChipTokens.fontSize,
        fontWeight: GiroChipTokens.fontWeight,
        color: GiroChipTokens.labelColor,
      ),
      secondaryLabelStyle: font.copyWith(
        fontSize: GiroChipTokens.fontSize,
        fontWeight: GiroChipTokens.fontWeight,
        color: GiroChipTokens.selectedLabelColor,
      ),
      // padding: horizontal=8 + labelPadding: horizontal=8 = 16px total each side (no icon)
      // With avatar/deleteIcon: chip(8) + icon + labelPad(8) = 8px gap icon→text ✓
      padding: const EdgeInsets.symmetric(
        horizontal: GiroChipTokens.iconGap,
        vertical: GiroChipTokens.paddingY,
      ),
      labelPadding: const EdgeInsets.symmetric(
        horizontal: GiroChipTokens.iconGap,
      ),
      shape: const StadiumBorder(),
      side: BorderSide.none,
      iconTheme: const IconThemeData(
        size: GiroChipTokens.iconSize,
        color: GiroChipTokens.iconColor,
      ),
      elevation: GiroChipTokens.elevation,
      pressElevation: GiroChipTokens.pressElevation,
      showCheckmark: true,
    ),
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
      shadow: const Color(0xFF000000),
      surfaceTint: const Color(0x00000000),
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

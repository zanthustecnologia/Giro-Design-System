import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../components/app_bar/app_bar_theme.dart';
import '../components/badge/badge_theme.dart';
import '../components/bottom_sheet/bottom_sheet_theme.dart';
import '../components/buttons/button_theme.dart';
import '../components/card/card_theme.dart';
import '../components/checkbox/checkbox_theme.dart';
import '../components/date_picker/date_picker_theme.dart';
import '../components/chips/chips_theme.dart';
import '../components/dialogs/dialog_theme.dart';
import '../components/divider/divider_theme.dart';
import '../components/drawer/drawer_theme.dart';
import '../components/list_item/list_item_theme.dart';
import '../components/menu/menu_theme.dart';
import '../components/navigation_bar/navigation_bar_theme.dart';
import '../components/navigation_drawer/navigation_drawer_theme.dart';
import '../components/navigation_rail/navigation_rail_theme.dart';
import '../components/progress_indicator/progress_indicator_theme.dart';
import '../components/radio/radio_theme.dart';
import '../components/search/search_theme.dart';
import '../components/slider/slider_theme.dart';
import '../components/switch/switch_theme.dart';
import '../components/tab_bar/tab_bar_theme.dart';
import '../components/table/table_theme.dart';
import '../components/toast/toast_theme.dart';
import '../components/toggle_button/toggle_button_theme.dart';
import '../components/tooltip/tooltip_theme.dart';
import '../giro_field.dart';
import '../giro_font.dart';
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
  final font = giroFontOf(textTheme);

  return base.copyWith(
    colorScheme: keepColorScheme ? null : _colorScheme(colors, brightness),
    scaffoldBackgroundColor: keepColorScheme ? null : colors.backgroundDefault,
    // Cores que o ThemeData tira do esquema só no construtor: o copyWith manteria as de [base].
    canvasColor: keepColorScheme ? null : colors.surfaceDefault,
    cardColor: keepColorScheme ? null : colors.surfaceDefault,
    dividerColor: keepColorScheme ? null : GiroDividerSpec(colors).color,
    textTheme: textTheme,
    // O Giro não tem densidade: tem o tamanho dos tokens em qualquer plataforma. Sem
    // isto, no desktop e na web o Material encolhe chips, listas e botões de ícone.
    visualDensity: VisualDensity.standard,
    extensions: [
      ...base.extensions.values.where((e) => e is! GiroColorScheme),
      colors,
    ],

    // Temas dos componentes, a partir dos Specs: seguem o tema (claro ou escuro) e a marca.
    filledButtonTheme: FilledButtonThemeData(style: giroFilledButtonStyle(GiroButtonSpec(colors), font)),
    outlinedButtonTheme: OutlinedButtonThemeData(style: giroOutlinedButtonStyle(GiroButtonSpec(colors), font)),
    // O Giro não tem botão elevado: o ElevatedButton fica com o estilo do secundário.
    elevatedButtonTheme: ElevatedButtonThemeData(style: giroOutlinedButtonStyle(GiroButtonSpec(colors), font)),
    textButtonTheme: TextButtonThemeData(style: giroTextButtonStyle(GiroButtonSpec(colors), font)),
    iconButtonTheme: IconButtonThemeData(style: giroIconButtonStyle(GiroButtonSpec(colors))),
    inputDecorationTheme: giroInputDecorationTheme(giroTextFieldStyle(GiroTextFieldSpec(colors)), font),
    dialogTheme: giroDialogTheme(GiroDialogSpec(colors), font),
    datePickerTheme: giroDatePickerTheme(GiroCalendarSpec(colors), GiroDialogSpec(colors), font),
    timePickerTheme: giroTimePickerTheme(GiroCalendarSpec(colors), GiroDialogSpec(colors), font),
    menuTheme: MenuThemeData(
      style: giroMenuStyle(GiroMenuSpec(colors)),
      submenuIcon: const WidgetStatePropertyAll(Icon(FluentIcons.chevron_right_16_regular)),
    ),
    menuBarTheme: MenuBarThemeData(style: giroMenuStyle(GiroMenuSpec(colors))),
    menuButtonTheme: MenuButtonThemeData(style: giroMenuItemStyle(GiroMenuSpec(colors), font)),
    dropdownMenuTheme: DropdownMenuThemeData(menuStyle: giroMenuStyle(GiroMenuSpec(colors))),
    popupMenuTheme: giroPopupMenuTheme(GiroMenuSpec(colors), font),
    // Os ícones do Giro são os Fluent. Estes são os únicos ícones padrão do Material que o
    // tema troca; os outros são parâmetro do widget (lib/src/theme/README.md).
    actionIconTheme: ActionIconThemeData(
      backButtonIconBuilder: (_) => const Icon(FluentIcons.arrow_left_24_regular),
      closeButtonIconBuilder: (_) => const Icon(FluentIcons.dismiss_24_regular),
      drawerButtonIconBuilder: (_) => const Icon(FluentIcons.navigation_24_regular),
      endDrawerButtonIconBuilder: (_) => const Icon(FluentIcons.navigation_24_regular),
    ),
    segmentedButtonTheme: giroSegmentedButtonTheme(GiroToggleButtonSpec(colors), font),
    bottomSheetTheme: giroBottomSheetTheme(GiroBottomSheetSpec(colors)),
    appBarTheme: giroAppBarTheme(GiroAppBarSpec(colors), font),
    navigationBarTheme: giroNavigationBarTheme(GiroNavigationBarSpec(colors), font),
    tabBarTheme: giroTabBarTheme(GiroTabBarSpec(colors), font),
    navigationRailTheme: giroNavigationRailTheme(GiroNavigationRailSpec(colors), font),
    navigationDrawerTheme: giroNavigationDrawerTheme(GiroNavigationDrawerSpec(colors), GiroDrawerSpec(colors), font),
    checkboxTheme: giroCheckboxTheme(GiroCheckboxSpec(colors)),
    radioTheme: giroRadioTheme(GiroRadioSpec(colors)),
    switchTheme: giroSwitchTheme(GiroSwitchSpec(colors)),
    sliderTheme: giroSliderTheme(GiroSliderSpec(colors), font),
    chipTheme: giroChipsTheme(GiroChipsSpec(colors), font),
    cardTheme: giroCardTheme(GiroCardSpec(colors)),
    tooltipTheme: giroTooltipTheme(GiroTooltipSpec(colors), font),
    snackBarTheme: giroSnackBarTheme(GiroToastSpec(colors), font),
    badgeTheme: giroBadgeTheme(GiroBadgeSpec(colors), font),
    progressIndicatorTheme: giroProgressIndicatorTheme(GiroProgressIndicatorSpec(colors)),
    dividerTheme: giroDividerTheme(GiroDividerSpec(colors)),
    drawerTheme: giroDrawerTheme(GiroDrawerSpec(colors)),
    listTileTheme: giroListTileTheme(GiroListItemSpec(colors), font),
    expansionTileTheme: giroExpansionTileTheme(GiroListItemSpec(colors)),
    searchBarTheme: giroSearchBarTheme(GiroSearchSpec(colors), font),
    dataTableTheme: giroDataTableTheme(GiroTableSpec(colors), font),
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
      // O Giro não tem terciária: a marca (sem isso o Material repetiria a secundária).
      tertiary: c.interactivePrimaryDefault,
      onTertiary: c.textOnBrand,
      tertiaryContainer: c.surfaceBrandSubtle,
      onTertiaryContainer: c.textPrimary,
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
      // O Material usa este nos diálogos e seletores: no Giro, a superfície do diálogo.
      surfaceContainerHigh: c.surfaceDefault,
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
///
/// Os componentes do Material escolhem o papel pelo tamanho que o Material 3 dá a ele (o título
/// do AppBar é `titleLarge`, 22; o cabeçalho do seletor de data, `headlineLarge`, 32). Por
/// isso cada papel recebe o passo do Giro de tamanho mais próximo, e não o de mesmo nome: com o
/// nome, o Giro (que vai até 96) deixaria tudo um passo maior. A tabela está em lib/src/theme/README.md.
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

  final displaySm = style(GiroTokens.fontSizeDisplaySm, GiroTokens.fontLineHeightDisplaySm, GiroTokens.fontWeightDisplay, GiroTokens.fontLetterSpacingDisplay);
  final headingLg = style(GiroTokens.fontSizeHeadingLg, GiroTokens.fontLineHeightHeadingLg, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading);
  final headingMd = style(GiroTokens.fontSizeHeadingMd, GiroTokens.fontLineHeightHeadingMd, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading);
  final headingSm = style(GiroTokens.fontSizeHeadingSm, GiroTokens.fontLineHeightHeadingSm, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading);
  // O título não tem espaçamento próprio: usa o do corpo.
  final titleLg = style(GiroTokens.fontSizeTitleLg, GiroTokens.fontLineHeightTitleLg, GiroTokens.fontWeightTitle, GiroTokens.fontLetterSpacingBody);
  final titleMd = style(GiroTokens.fontSizeTitleMd, GiroTokens.fontLineHeightTitleMd, GiroTokens.fontWeightTitle, GiroTokens.fontLetterSpacingBody);
  final bodyMd = style(GiroTokens.fontSizeBodyMd, GiroTokens.fontLineHeightBodyMd, GiroTokens.fontWeightBody, GiroTokens.fontLetterSpacingBody);
  final bodySm = style(GiroTokens.fontSizeBodySm, GiroTokens.fontLineHeightBodySm, GiroTokens.fontWeightBody, GiroTokens.fontLetterSpacingBody);
  final labelLg = style(GiroTokens.fontSizeLabelLg, GiroTokens.fontLineHeightLabelLg, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel);
  final labelMd = style(GiroTokens.fontSizeLabelMd, GiroTokens.fontLineHeightLabelMd, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel);
  final labelSm = style(GiroTokens.fontSizeLabelSm, GiroTokens.fontLineHeightLabelSm, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel);

  return TextTheme(
    displayLarge: displaySm,
    displayMedium: headingLg,
    displaySmall: headingMd,
    headlineLarge: headingMd,
    headlineMedium: headingSm,
    headlineSmall: titleLg,
    titleLarge: titleMd,
    titleMedium: labelLg,
    titleSmall: labelMd,
    bodyLarge: bodyMd,
    bodyMedium: bodySm,
    // O Giro não tem corpo de 12: o tamanho do rótulo pequeno, no peso do corpo.
    bodySmall: labelSm.copyWith(fontWeight: GiroTokens.fontWeightBody, letterSpacing: GiroTokens.fontLetterSpacingBody * GiroTokens.fontSizeLabelSm),
    labelLarge: labelMd,
    labelMedium: labelSm,
    labelSmall: labelSm,
  );
}

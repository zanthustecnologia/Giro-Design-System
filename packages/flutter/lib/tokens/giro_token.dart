// Gerado por packages/tokens/scripts/build-dart.mjs, a partir de packages/tokens/src.
// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.

import 'package:flutter/material.dart';

/// Tokens semânticos do Giro que não mudam com o tema nem com a marca: espaço,
/// tamanho, raio, borda, tipografia, movimento, opacidade e sombra.
///
/// O nome é o do CSS em camelCase: `--space-inset-sm` → `GiroToken.spaceInsetSm`.
/// Medidas em pixels lógicos; `fontLetterSpacing*` em em (multiplique pelo tamanho
/// da fonte); `fontLineHeight*` em pixels (divida pelo tamanho da fonte para o
/// `TextStyle.height`).
abstract final class GiroToken {
  /// `--border-width-default`
  static const double borderWidthDefault = 1.0;

  /// `--border-width-medium`
  static const double borderWidthMedium = 2.0;

  /// `--border-width-strong`
  static const double borderWidthStrong = 4.0;

  /// `--border-width-focus`
  static const double borderWidthFocus = 2.0;

  /// `--motion-duration-interact`
  static const Duration motionDurationInteract = Duration(milliseconds: 120);

  /// `--motion-duration-appear`
  static const Duration motionDurationAppear = Duration(milliseconds: 180);

  /// `--motion-duration-disappear`
  static const Duration motionDurationDisappear = Duration(milliseconds: 120);

  /// `--motion-duration-expand`
  static const Duration motionDurationExpand = Duration(milliseconds: 240);

  /// `--motion-duration-collapse`
  static const Duration motionDurationCollapse = Duration(milliseconds: 180);

  /// `--motion-duration-page`
  static const Duration motionDurationPage = Duration(milliseconds: 320);

  /// `--motion-easing-enter`
  static const Cubic motionEasingEnter = Cubic(0.0, 0.0, 0.0, 1.0);

  /// `--motion-easing-exit`
  static const Cubic motionEasingExit = Cubic(0.3, 0.0, 1.0, 1.0);

  /// `--opacity-hover`
  static const double opacityHover = 0.08;

  /// `--opacity-pressed`
  static const double opacityPressed = 0.12;

  /// `--opacity-overlay`
  static const double opacityOverlay = 0.24;

  /// `--opacity-disabled`
  static const double opacityDisabled = 0.32;

  /// `--opacity-scrim`
  static const double opacityScrim = 0.48;

  /// `--radius-xs`
  static const double radiusXs = 4.0;

  /// `--radius-sm`
  static const double radiusSm = 8.0;

  /// `--radius-md`
  static const double radiusMd = 12.0;

  /// `--radius-lg`
  static const double radiusLg = 16.0;

  /// `--radius-xl`
  static const double radiusXl = 24.0;

  /// `--radius-full`
  static const double radiusFull = 500.0;

  /// `--radius-round`
  static const double radiusRound = 9999.0;

  /// `--shadow-raised`
  static const List<BoxShadow> shadowRaised = [BoxShadow(color: Color(0x14000000), offset: Offset(0.0, 1.0), blurRadius: 2.0, spreadRadius: 0.0)];

  /// `--shadow-overlay`
  static const List<BoxShadow> shadowOverlay = [BoxShadow(color: Color(0x1F000000), offset: Offset(0.0, 4.0), blurRadius: 12.0, spreadRadius: 0.0)];

  /// `--shadow-dialog`
  static const List<BoxShadow> shadowDialog = [BoxShadow(color: Color(0x24000000), offset: Offset(0.0, 8.0), blurRadius: 24.0, spreadRadius: 0.0)];

  /// `--size-component-xs`
  static const double sizeComponentXs = 24.0;

  /// `--size-component-sm`
  static const double sizeComponentSm = 32.0;

  /// `--size-component-md`
  static const double sizeComponentMd = 36.0;

  /// `--size-component-lg`
  static const double sizeComponentLg = 44.0;

  /// `--size-component-xl`
  static const double sizeComponentXl = 48.0;

  /// `--size-component-2xl`
  static const double sizeComponent2xl = 56.0;

  /// `--size-icon-xs`
  static const double sizeIconXs = 12.0;

  /// `--size-icon-sm`
  static const double sizeIconSm = 16.0;

  /// `--size-icon-md`
  static const double sizeIconMd = 20.0;

  /// `--size-icon-lg`
  static const double sizeIconLg = 24.0;

  /// `--space-container-sm`
  static const double spaceContainerSm = 16.0;

  /// `--space-container-md`
  static const double spaceContainerMd = 24.0;

  /// `--space-container-lg`
  static const double spaceContainerLg = 32.0;

  /// `--space-container-xl`
  static const double spaceContainerXl = 40.0;

  /// `--space-container-2xl`
  static const double spaceContainer2xl = 48.0;

  /// `--space-gap-2xs`
  static const double spaceGap2xs = 4.0;

  /// `--space-gap-xs`
  static const double spaceGapXs = 8.0;

  /// `--space-gap-sm`
  static const double spaceGapSm = 12.0;

  /// `--space-gap-md`
  static const double spaceGapMd = 16.0;

  /// `--space-gap-lg`
  static const double spaceGapLg = 24.0;

  /// `--space-gap-xl`
  static const double spaceGapXl = 32.0;

  /// `--space-inset-2xs`
  static const double spaceInset2xs = 4.0;

  /// `--space-inset-xs`
  static const double spaceInsetXs = 8.0;

  /// `--space-inset-sm`
  static const double spaceInsetSm = 12.0;

  /// `--space-inset-md`
  static const double spaceInsetMd = 16.0;

  /// `--space-inset-lg`
  static const double spaceInsetLg = 24.0;

  /// `--space-inset-xl`
  static const double spaceInsetXl = 32.0;

  /// `--space-stack-2xs`
  static const double spaceStack2xs = 4.0;

  /// `--space-stack-xs`
  static const double spaceStackXs = 8.0;

  /// `--space-stack-sm`
  static const double spaceStackSm = 12.0;

  /// `--space-stack-md`
  static const double spaceStackMd = 16.0;

  /// `--space-stack-lg`
  static const double spaceStackLg = 24.0;

  /// `--space-stack-xl`
  static const double spaceStackXl = 32.0;

  /// `--space-stack-2xl`
  static const double spaceStack2xl = 40.0;

  /// `--font-family-body`
  static const String fontFamilyBody = 'Figtree';

  /// `--font-family-heading`
  static const String fontFamilyHeading = 'Figtree';

  /// `--font-letter-spacing-label`
  static const double fontLetterSpacingLabel = 0.02;

  /// `--font-letter-spacing-body`
  static const double fontLetterSpacingBody = 0.0;

  /// `--font-letter-spacing-heading`
  static const double fontLetterSpacingHeading = -0.02;

  /// `--font-letter-spacing-display`
  static const double fontLetterSpacingDisplay = -0.02;

  /// `--font-line-height-label-sm`
  static const double fontLineHeightLabelSm = 12.0;

  /// `--font-line-height-label-md`
  static const double fontLineHeightLabelMd = 16.0;

  /// `--font-line-height-label-lg`
  static const double fontLineHeightLabelLg = 20.0;

  /// `--font-line-height-body-sm`
  static const double fontLineHeightBodySm = 20.0;

  /// `--font-line-height-body-md`
  static const double fontLineHeightBodyMd = 24.0;

  /// `--font-line-height-body-lg`
  static const double fontLineHeightBodyLg = 28.0;

  /// `--font-line-height-title-sm`
  static const double fontLineHeightTitleSm = 24.0;

  /// `--font-line-height-title-md`
  static const double fontLineHeightTitleMd = 28.0;

  /// `--font-line-height-title-lg`
  static const double fontLineHeightTitleLg = 32.0;

  /// `--font-line-height-heading-sm`
  static const double fontLineHeightHeadingSm = 32.0;

  /// `--font-line-height-heading-md`
  static const double fontLineHeightHeadingMd = 40.0;

  /// `--font-line-height-heading-lg`
  static const double fontLineHeightHeadingLg = 48.0;

  /// `--font-line-height-display-sm`
  static const double fontLineHeightDisplaySm = 56.0;

  /// `--font-line-height-display-md`
  static const double fontLineHeightDisplayMd = 64.0;

  /// `--font-line-height-display-lg`
  static const double fontLineHeightDisplayLg = 96.0;

  /// `--font-size-label-sm`
  static const double fontSizeLabelSm = 12.0;

  /// `--font-size-label-md`
  static const double fontSizeLabelMd = 14.0;

  /// `--font-size-label-lg`
  static const double fontSizeLabelLg = 16.0;

  /// `--font-size-body-sm`
  static const double fontSizeBodySm = 14.0;

  /// `--font-size-body-md`
  static const double fontSizeBodyMd = 16.0;

  /// `--font-size-body-lg`
  static const double fontSizeBodyLg = 18.0;

  /// `--font-size-title-sm`
  static const double fontSizeTitleSm = 18.0;

  /// `--font-size-title-md`
  static const double fontSizeTitleMd = 20.0;

  /// `--font-size-title-lg`
  static const double fontSizeTitleLg = 24.0;

  /// `--font-size-heading-sm`
  static const double fontSizeHeadingSm = 28.0;

  /// `--font-size-heading-md`
  static const double fontSizeHeadingMd = 32.0;

  /// `--font-size-heading-lg`
  static const double fontSizeHeadingLg = 40.0;

  /// `--font-size-display-sm`
  static const double fontSizeDisplaySm = 48.0;

  /// `--font-size-display-md`
  static const double fontSizeDisplayMd = 64.0;

  /// `--font-size-display-lg`
  static const double fontSizeDisplayLg = 96.0;

  /// `--font-weight-label`
  static const FontWeight fontWeightLabel = FontWeight.w500;

  /// `--font-weight-label-strong`
  static const FontWeight fontWeightLabelStrong = FontWeight.w700;

  /// `--font-weight-body`
  static const FontWeight fontWeightBody = FontWeight.w400;

  /// `--font-weight-title`
  static const FontWeight fontWeightTitle = FontWeight.w500;

  /// `--font-weight-title-strong`
  static const FontWeight fontWeightTitleStrong = FontWeight.w700;

  /// `--font-weight-heading`
  static const FontWeight fontWeightHeading = FontWeight.w700;

  /// `--font-weight-display`
  static const FontWeight fontWeightDisplay = FontWeight.w700;
}

/// Cores core do Giro. A marca do produto troca estas cores (contrato de marca do
/// `@giro-ds/tokens`), e os papéis do [GiroColorScheme] acompanham.
///
/// `GiroPalette()` é a marca Giro.
@immutable
class GiroPalette {
  const GiroPalette({
    this.brandPrimary100 = const Color(0xFFCADAFF),
    this.brandPrimary300 = const Color(0xFF4F83FB),
    this.brandPrimary500 = const Color(0xFF3B45F2),
    this.brandPrimary600 = const Color(0xFF3032D6),
    this.brandPrimary700 = const Color(0xFF0D1874),
    this.brandPrimaryOn = const Color(0xFFFFFFFF),
    this.brandSecondary100 = const Color(0xFFEEFFD8),
    this.brandSecondary300 = const Color(0xFFD3FF9A),
    this.brandSecondary500 = const Color(0xFF8CD92A),
    this.brandSecondary600 = const Color(0xFF7FC721),
    this.brandSecondary700 = const Color(0xFF549500),
    this.brandSecondaryOn = const Color(0xFF111119),
    this.feedbackAlert100 = const Color(0xFFFFC7D8),
    this.feedbackAlert300 = const Color(0xFFFF7495),
    this.feedbackAlert500 = const Color(0xFFE81E42),
    this.feedbackAlert700 = const Color(0xFFB4052F),
    this.feedbackSuccess100 = const Color(0xFFC1FAE6),
    this.feedbackSuccess300 = const Color(0xFF6CF4C3),
    this.feedbackSuccess500 = const Color(0xFF0AED9B),
    this.feedbackSuccess700 = const Color(0xFF0AB16B),
    this.feedbackSuccess800 = const Color(0xFF0C784B),
    this.feedbackSuccess900 = const Color(0xFF0A4D33),
    this.neutral0 = const Color(0xFFFFFFFF),
    this.neutral100 = const Color(0xFFF5F5FA),
    this.neutral200 = const Color(0xFFE8E8EE),
    this.neutral300 = const Color(0xFFCFD0DA),
    this.neutral600 = const Color(0xFFB8B9BE),
    this.neutral700 = const Color(0xFF88898C),
    this.neutral800 = const Color(0xFF505255),
    this.neutral825 = const Color(0xFF30303B),
    this.neutral850 = const Color(0xFF24242E),
    this.neutral875 = const Color(0xFF1A1A23),
    this.neutral900 = const Color(0xFF111119),
  });

  /// `--color-brand-primary-100`
  final Color brandPrimary100;

  /// `--color-brand-primary-300`
  final Color brandPrimary300;

  /// `--color-brand-primary-500`
  final Color brandPrimary500;

  /// `--color-brand-primary-600`
  ///
  /// Hover da ação primária. Mais escuro que o 500, para manter o contraste do on.
  final Color brandPrimary600;

  /// `--color-brand-primary-700`
  final Color brandPrimary700;

  /// `--color-brand-primary-on`
  ///
  /// Conteúdo (texto e ícone) sobre a cor primária. Produtos whitelabel sobrescrevem junto com a escala.
  final Color brandPrimaryOn;

  /// `--color-brand-secondary-100`
  final Color brandSecondary100;

  /// `--color-brand-secondary-300`
  final Color brandSecondary300;

  /// `--color-brand-secondary-500`
  final Color brandSecondary500;

  /// `--color-brand-secondary-600`
  ///
  /// Hover da ação secundária. Mais escuro que o 500, para manter o contraste do on.
  final Color brandSecondary600;

  /// `--color-brand-secondary-700`
  final Color brandSecondary700;

  /// `--color-brand-secondary-on`
  ///
  /// Conteúdo (texto e ícone) sobre a cor secundária. Produtos whitelabel sobrescrevem junto com a escala.
  final Color brandSecondaryOn;

  /// `--color-feedback-alert-100`
  final Color feedbackAlert100;

  /// `--color-feedback-alert-300`
  final Color feedbackAlert300;

  /// `--color-feedback-alert-500`
  final Color feedbackAlert500;

  /// `--color-feedback-alert-700`
  final Color feedbackAlert700;

  /// `--color-feedback-success-100`
  final Color feedbackSuccess100;

  /// `--color-feedback-success-300`
  final Color feedbackSuccess300;

  /// `--color-feedback-success-500`
  final Color feedbackSuccess500;

  /// `--color-feedback-success-700`
  final Color feedbackSuccess700;

  /// `--color-feedback-success-800`
  final Color feedbackSuccess800;

  /// `--color-feedback-success-900`
  final Color feedbackSuccess900;

  /// `--color-neutral-0`
  final Color neutral0;

  /// `--color-neutral-100`
  final Color neutral100;

  /// `--color-neutral-200`
  final Color neutral200;

  /// `--color-neutral-300`
  final Color neutral300;

  /// `--color-neutral-600`
  final Color neutral600;

  /// `--color-neutral-700`
  final Color neutral700;

  /// `--color-neutral-800`
  final Color neutral800;

  /// `--color-neutral-825`
  final Color neutral825;

  /// `--color-neutral-850`
  final Color neutral850;

  /// `--color-neutral-875`
  final Color neutral875;

  /// `--color-neutral-900`
  final Color neutral900;

  GiroPalette copyWith({
    Color? brandPrimary100,
    Color? brandPrimary300,
    Color? brandPrimary500,
    Color? brandPrimary600,
    Color? brandPrimary700,
    Color? brandPrimaryOn,
    Color? brandSecondary100,
    Color? brandSecondary300,
    Color? brandSecondary500,
    Color? brandSecondary600,
    Color? brandSecondary700,
    Color? brandSecondaryOn,
    Color? feedbackAlert100,
    Color? feedbackAlert300,
    Color? feedbackAlert500,
    Color? feedbackAlert700,
    Color? feedbackSuccess100,
    Color? feedbackSuccess300,
    Color? feedbackSuccess500,
    Color? feedbackSuccess700,
    Color? feedbackSuccess800,
    Color? feedbackSuccess900,
    Color? neutral0,
    Color? neutral100,
    Color? neutral200,
    Color? neutral300,
    Color? neutral600,
    Color? neutral700,
    Color? neutral800,
    Color? neutral825,
    Color? neutral850,
    Color? neutral875,
    Color? neutral900,
  }) =>
      GiroPalette(
        brandPrimary100: brandPrimary100 ?? this.brandPrimary100,
        brandPrimary300: brandPrimary300 ?? this.brandPrimary300,
        brandPrimary500: brandPrimary500 ?? this.brandPrimary500,
        brandPrimary600: brandPrimary600 ?? this.brandPrimary600,
        brandPrimary700: brandPrimary700 ?? this.brandPrimary700,
        brandPrimaryOn: brandPrimaryOn ?? this.brandPrimaryOn,
        brandSecondary100: brandSecondary100 ?? this.brandSecondary100,
        brandSecondary300: brandSecondary300 ?? this.brandSecondary300,
        brandSecondary500: brandSecondary500 ?? this.brandSecondary500,
        brandSecondary600: brandSecondary600 ?? this.brandSecondary600,
        brandSecondary700: brandSecondary700 ?? this.brandSecondary700,
        brandSecondaryOn: brandSecondaryOn ?? this.brandSecondaryOn,
        feedbackAlert100: feedbackAlert100 ?? this.feedbackAlert100,
        feedbackAlert300: feedbackAlert300 ?? this.feedbackAlert300,
        feedbackAlert500: feedbackAlert500 ?? this.feedbackAlert500,
        feedbackAlert700: feedbackAlert700 ?? this.feedbackAlert700,
        feedbackSuccess100: feedbackSuccess100 ?? this.feedbackSuccess100,
        feedbackSuccess300: feedbackSuccess300 ?? this.feedbackSuccess300,
        feedbackSuccess500: feedbackSuccess500 ?? this.feedbackSuccess500,
        feedbackSuccess700: feedbackSuccess700 ?? this.feedbackSuccess700,
        feedbackSuccess800: feedbackSuccess800 ?? this.feedbackSuccess800,
        feedbackSuccess900: feedbackSuccess900 ?? this.feedbackSuccess900,
        neutral0: neutral0 ?? this.neutral0,
        neutral100: neutral100 ?? this.neutral100,
        neutral200: neutral200 ?? this.neutral200,
        neutral300: neutral300 ?? this.neutral300,
        neutral600: neutral600 ?? this.neutral600,
        neutral700: neutral700 ?? this.neutral700,
        neutral800: neutral800 ?? this.neutral800,
        neutral825: neutral825 ?? this.neutral825,
        neutral850: neutral850 ?? this.neutral850,
        neutral875: neutral875 ?? this.neutral875,
        neutral900: neutral900 ?? this.neutral900,
      );
}

/// Papéis de cor do Giro (`--color-*` semânticos), claros ou escuros, para a marca dada.
///
/// O `applyGiroTheme` registra o esquema no tema; leia com `GiroColorScheme.of(context)`.
@immutable
class GiroColorScheme extends ThemeExtension<GiroColorScheme> {
  const GiroColorScheme({
    required this.backgroundDefault,
    required this.backgroundSubtle,
    required this.backgroundInverse,
    required this.backgroundBrandSubtle,
    required this.backgroundSuccessSubtle,
    required this.backgroundAlertSubtle,
    required this.borderSubtle,
    required this.borderDefault,
    required this.borderStrong,
    required this.borderDisabled,
    required this.borderInverse,
    required this.borderBrand,
    required this.borderSuccess,
    required this.borderAlert,
    required this.focusRingDefault,
    required this.focusRingInverse,
    required this.iconPrimary,
    required this.iconSecondary,
    required this.iconDisabled,
    required this.iconInverse,
    required this.iconBrand,
    required this.iconOnBrand,
    required this.iconOnSecondary,
    required this.iconSuccess,
    required this.iconOnSuccess,
    required this.iconAlert,
    required this.iconOnAlert,
    required this.iconOnInverseBrand,
    required this.iconOnInverseSuccess,
    required this.iconOnInverseAlert,
    required this.interactivePrimaryDefault,
    required this.interactivePrimaryHover,
    required this.interactivePrimaryPressed,
    required this.interactivePrimaryDisabled,
    required this.interactiveSecondaryDefault,
    required this.interactiveSecondaryHover,
    required this.interactiveSecondaryPressed,
    required this.interactiveSecondaryDisabled,
    required this.interactiveAlertDefault,
    required this.interactiveAlertHover,
    required this.interactiveAlertPressed,
    required this.interactiveAlertDisabled,
    required this.scrim,
    required this.surfaceDefault,
    required this.surfaceSubtle,
    required this.surfaceSunken,
    required this.surfacePressed,
    required this.surfaceInverse,
    required this.surfaceInverseSubtle,
    required this.surfaceBrandDefault,
    required this.surfaceBrandSubtle,
    required this.surfaceSuccessDefault,
    required this.surfaceSuccessSubtle,
    required this.surfaceAlertDefault,
    required this.surfaceAlertSubtle,
    required this.textPrimary,
    required this.textSecondary,
    required this.textPlaceholder,
    required this.textDisabled,
    required this.textInverse,
    required this.textBrand,
    required this.textOnBrand,
    required this.textOnSecondary,
    required this.textSuccess,
    required this.textOnSuccess,
    required this.textAlert,
    required this.textOnAlert,
  });

  /// Tema claro. [p] é a paleta da marca.
  factory GiroColorScheme.light([GiroPalette p = const GiroPalette()]) => GiroColorScheme(
        backgroundDefault: p.neutral0,
        backgroundSubtle: p.neutral100,
        backgroundInverse: p.neutral900,
        backgroundBrandSubtle: p.brandPrimary100,
        backgroundSuccessSubtle: p.feedbackSuccess100,
        backgroundAlertSubtle: p.feedbackAlert100,
        borderSubtle: p.neutral200,
        borderDefault: p.neutral300,
        borderStrong: p.neutral700,
        borderDisabled: p.neutral200,
        borderInverse: p.neutral0,
        borderBrand: p.brandPrimary500,
        borderSuccess: p.feedbackSuccess500,
        borderAlert: p.feedbackAlert500,
        focusRingDefault: p.neutral700,
        focusRingInverse: p.neutral0,
        iconPrimary: p.neutral900,
        iconSecondary: p.neutral800,
        iconDisabled: p.neutral600,
        iconInverse: p.neutral0,
        iconBrand: p.brandPrimary500,
        iconOnBrand: p.brandPrimaryOn,
        iconOnSecondary: p.brandSecondaryOn,
        iconSuccess: p.feedbackSuccess800,
        iconOnSuccess: p.neutral900,
        iconAlert: p.feedbackAlert700,
        iconOnAlert: p.neutral0,
        iconOnInverseBrand: p.brandPrimary300,
        iconOnInverseSuccess: p.feedbackSuccess300,
        iconOnInverseAlert: p.feedbackAlert300,
        interactivePrimaryDefault: p.brandPrimary500,
        interactivePrimaryHover: p.brandPrimary600,
        interactivePrimaryPressed: p.brandPrimary700,
        interactivePrimaryDisabled: p.neutral300,
        interactiveSecondaryDefault: p.brandSecondary500,
        interactiveSecondaryHover: p.brandSecondary600,
        interactiveSecondaryPressed: p.brandSecondary700,
        interactiveSecondaryDisabled: p.neutral300,
        interactiveAlertDefault: p.feedbackAlert500,
        interactiveAlertHover: p.feedbackAlert300,
        interactiveAlertPressed: p.feedbackAlert700,
        interactiveAlertDisabled: p.neutral300,
        scrim: p.neutral900,
        surfaceDefault: p.neutral0,
        surfaceSubtle: p.neutral100,
        surfaceSunken: p.neutral200,
        surfacePressed: p.neutral300,
        surfaceInverse: p.neutral900,
        surfaceInverseSubtle: p.neutral800,
        surfaceBrandDefault: p.brandPrimary500,
        surfaceBrandSubtle: p.brandPrimary100,
        surfaceSuccessDefault: p.feedbackSuccess500,
        surfaceSuccessSubtle: p.feedbackSuccess100,
        surfaceAlertDefault: p.feedbackAlert700,
        surfaceAlertSubtle: p.feedbackAlert100,
        textPrimary: p.neutral900,
        textSecondary: p.neutral800,
        textPlaceholder: p.neutral800,
        textDisabled: p.neutral600,
        textInverse: p.neutral0,
        textBrand: p.brandPrimary500,
        textOnBrand: p.brandPrimaryOn,
        textOnSecondary: p.brandSecondaryOn,
        textSuccess: p.feedbackSuccess800,
        textOnSuccess: p.neutral900,
        textAlert: p.feedbackAlert700,
        textOnAlert: p.neutral0,
      );

  /// Tema escuro. [p] é a paleta da marca no escuro (a mesma do claro, se a marca não tiver cores próprias para o escuro).
  factory GiroColorScheme.dark([GiroPalette p = const GiroPalette()]) => GiroColorScheme(
        backgroundDefault: p.neutral900,
        backgroundSubtle: p.neutral875,
        backgroundInverse: p.neutral0,
        backgroundBrandSubtle: p.brandPrimary700,
        backgroundSuccessSubtle: p.feedbackSuccess900,
        backgroundAlertSubtle: p.feedbackAlert700,
        borderSubtle: p.neutral850,
        borderDefault: p.neutral825,
        borderStrong: p.neutral700,
        borderDisabled: p.neutral850,
        borderInverse: p.neutral900,
        borderBrand: p.brandPrimary300,
        borderSuccess: p.feedbackSuccess300,
        borderAlert: p.feedbackAlert300,
        focusRingDefault: p.brandPrimary300,
        focusRingInverse: p.neutral900,
        iconPrimary: p.neutral0,
        iconSecondary: p.neutral300,
        iconDisabled: p.neutral700,
        iconInverse: p.neutral900,
        iconBrand: p.brandPrimary300,
        iconOnBrand: p.brandPrimaryOn,
        iconOnSecondary: p.brandSecondaryOn,
        iconSuccess: p.feedbackSuccess300,
        iconOnSuccess: p.neutral900,
        iconAlert: p.feedbackAlert300,
        iconOnAlert: p.neutral0,
        iconOnInverseBrand: p.brandPrimary500,
        iconOnInverseSuccess: p.feedbackSuccess800,
        iconOnInverseAlert: p.feedbackAlert700,
        interactivePrimaryDefault: p.brandPrimary500,
        interactivePrimaryHover: p.brandPrimary600,
        interactivePrimaryPressed: p.brandPrimary700,
        interactivePrimaryDisabled: p.neutral700,
        interactiveSecondaryDefault: p.brandSecondary500,
        interactiveSecondaryHover: p.brandSecondary600,
        interactiveSecondaryPressed: p.brandSecondary700,
        interactiveSecondaryDisabled: p.neutral700,
        interactiveAlertDefault: p.feedbackAlert300,
        interactiveAlertHover: p.feedbackAlert100,
        interactiveAlertPressed: p.feedbackAlert500,
        interactiveAlertDisabled: p.neutral700,
        scrim: p.neutral900,
        surfaceDefault: p.neutral900,
        surfaceSubtle: p.neutral875,
        surfaceSunken: p.neutral850,
        surfacePressed: p.neutral825,
        surfaceInverse: p.neutral0,
        surfaceInverseSubtle: p.neutral100,
        surfaceBrandDefault: p.brandPrimary500,
        surfaceBrandSubtle: p.brandPrimary700,
        surfaceSuccessDefault: p.feedbackSuccess500,
        surfaceSuccessSubtle: p.feedbackSuccess900,
        surfaceAlertDefault: p.feedbackAlert700,
        surfaceAlertSubtle: p.feedbackAlert700,
        textPrimary: p.neutral0,
        textSecondary: p.neutral300,
        textPlaceholder: p.neutral600,
        textDisabled: p.neutral700,
        textInverse: p.neutral900,
        textBrand: p.brandPrimary300,
        textOnBrand: p.brandPrimaryOn,
        textOnSecondary: p.brandSecondaryOn,
        textSuccess: p.feedbackSuccess300,
        textOnSuccess: p.neutral900,
        textAlert: p.feedbackAlert300,
        textOnAlert: p.neutral0,
      );

  /// O esquema do tema atual. Sem `applyGiroTheme`, segue o brilho do tema com a marca Giro.
  static GiroColorScheme of(BuildContext context) {
    final theme = Theme.of(context);
    return theme.extension<GiroColorScheme>() ??
        (theme.brightness == Brightness.dark ? GiroColorScheme.dark() : GiroColorScheme.light());
  }

  /// `--color-background-default`
  final Color backgroundDefault;

  /// `--color-background-subtle`
  final Color backgroundSubtle;

  /// `--color-background-inverse`
  final Color backgroundInverse;

  /// `--color-background-brand-subtle`
  final Color backgroundBrandSubtle;

  /// `--color-background-success-subtle`
  final Color backgroundSuccessSubtle;

  /// `--color-background-alert-subtle`
  final Color backgroundAlertSubtle;

  /// `--color-border-subtle`
  final Color borderSubtle;

  /// `--color-border-default`
  final Color borderDefault;

  /// `--color-border-strong`
  final Color borderStrong;

  /// `--color-border-disabled`
  final Color borderDisabled;

  /// `--color-border-inverse`
  final Color borderInverse;

  /// `--color-border-brand`
  final Color borderBrand;

  /// `--color-border-success`
  final Color borderSuccess;

  /// `--color-border-alert`
  final Color borderAlert;

  /// `--color-focus-ring-default`
  final Color focusRingDefault;

  /// `--color-focus-ring-inverse`
  final Color focusRingInverse;

  /// `--color-icon-primary`
  final Color iconPrimary;

  /// `--color-icon-secondary`
  final Color iconSecondary;

  /// `--color-icon-disabled`
  final Color iconDisabled;

  /// `--color-icon-inverse`
  final Color iconInverse;

  /// `--color-icon-brand`
  final Color iconBrand;

  /// `--color-icon-on-brand`
  final Color iconOnBrand;

  /// `--color-icon-on-secondary`
  final Color iconOnSecondary;

  /// `--color-icon-success`
  final Color iconSuccess;

  /// `--color-icon-on-success`
  final Color iconOnSuccess;

  /// `--color-icon-alert`
  final Color iconAlert;

  /// `--color-icon-on-alert`
  final Color iconOnAlert;

  /// `--color-icon-on-inverse-brand`
  final Color iconOnInverseBrand;

  /// `--color-icon-on-inverse-success`
  final Color iconOnInverseSuccess;

  /// `--color-icon-on-inverse-alert`
  final Color iconOnInverseAlert;

  /// `--color-interactive-primary-default`
  final Color interactivePrimaryDefault;

  /// `--color-interactive-primary-hover`
  final Color interactivePrimaryHover;

  /// `--color-interactive-primary-pressed`
  final Color interactivePrimaryPressed;

  /// `--color-interactive-primary-disabled`
  final Color interactivePrimaryDisabled;

  /// `--color-interactive-secondary-default`
  final Color interactiveSecondaryDefault;

  /// `--color-interactive-secondary-hover`
  final Color interactiveSecondaryHover;

  /// `--color-interactive-secondary-pressed`
  final Color interactiveSecondaryPressed;

  /// `--color-interactive-secondary-disabled`
  final Color interactiveSecondaryDisabled;

  /// `--color-interactive-alert-default`
  final Color interactiveAlertDefault;

  /// `--color-interactive-alert-hover`
  final Color interactiveAlertHover;

  /// `--color-interactive-alert-pressed`
  final Color interactiveAlertPressed;

  /// `--color-interactive-alert-disabled`
  final Color interactiveAlertDisabled;

  /// `--color-scrim`
  final Color scrim;

  /// `--color-surface-default`
  final Color surfaceDefault;

  /// `--color-surface-subtle`
  final Color surfaceSubtle;

  /// `--color-surface-sunken`
  final Color surfaceSunken;

  /// `--color-surface-pressed`
  final Color surfacePressed;

  /// `--color-surface-inverse`
  final Color surfaceInverse;

  /// `--color-surface-inverse-subtle`
  final Color surfaceInverseSubtle;

  /// `--color-surface-brand-default`
  final Color surfaceBrandDefault;

  /// `--color-surface-brand-subtle`
  final Color surfaceBrandSubtle;

  /// `--color-surface-success-default`
  final Color surfaceSuccessDefault;

  /// `--color-surface-success-subtle`
  final Color surfaceSuccessSubtle;

  /// `--color-surface-alert-default`
  final Color surfaceAlertDefault;

  /// `--color-surface-alert-subtle`
  final Color surfaceAlertSubtle;

  /// `--color-text-primary`
  final Color textPrimary;

  /// `--color-text-secondary`
  final Color textSecondary;

  /// `--color-text-placeholder`
  final Color textPlaceholder;

  /// `--color-text-disabled`
  final Color textDisabled;

  /// `--color-text-inverse`
  final Color textInverse;

  /// `--color-text-brand`
  final Color textBrand;

  /// `--color-text-on-brand`
  final Color textOnBrand;

  /// `--color-text-on-secondary`
  final Color textOnSecondary;

  /// `--color-text-success`
  final Color textSuccess;

  /// `--color-text-on-success`
  final Color textOnSuccess;

  /// `--color-text-alert`
  final Color textAlert;

  /// `--color-text-on-alert`
  final Color textOnAlert;

  @override
  GiroColorScheme copyWith({
    Color? backgroundDefault,
    Color? backgroundSubtle,
    Color? backgroundInverse,
    Color? backgroundBrandSubtle,
    Color? backgroundSuccessSubtle,
    Color? backgroundAlertSubtle,
    Color? borderSubtle,
    Color? borderDefault,
    Color? borderStrong,
    Color? borderDisabled,
    Color? borderInverse,
    Color? borderBrand,
    Color? borderSuccess,
    Color? borderAlert,
    Color? focusRingDefault,
    Color? focusRingInverse,
    Color? iconPrimary,
    Color? iconSecondary,
    Color? iconDisabled,
    Color? iconInverse,
    Color? iconBrand,
    Color? iconOnBrand,
    Color? iconOnSecondary,
    Color? iconSuccess,
    Color? iconOnSuccess,
    Color? iconAlert,
    Color? iconOnAlert,
    Color? iconOnInverseBrand,
    Color? iconOnInverseSuccess,
    Color? iconOnInverseAlert,
    Color? interactivePrimaryDefault,
    Color? interactivePrimaryHover,
    Color? interactivePrimaryPressed,
    Color? interactivePrimaryDisabled,
    Color? interactiveSecondaryDefault,
    Color? interactiveSecondaryHover,
    Color? interactiveSecondaryPressed,
    Color? interactiveSecondaryDisabled,
    Color? interactiveAlertDefault,
    Color? interactiveAlertHover,
    Color? interactiveAlertPressed,
    Color? interactiveAlertDisabled,
    Color? scrim,
    Color? surfaceDefault,
    Color? surfaceSubtle,
    Color? surfaceSunken,
    Color? surfacePressed,
    Color? surfaceInverse,
    Color? surfaceInverseSubtle,
    Color? surfaceBrandDefault,
    Color? surfaceBrandSubtle,
    Color? surfaceSuccessDefault,
    Color? surfaceSuccessSubtle,
    Color? surfaceAlertDefault,
    Color? surfaceAlertSubtle,
    Color? textPrimary,
    Color? textSecondary,
    Color? textPlaceholder,
    Color? textDisabled,
    Color? textInverse,
    Color? textBrand,
    Color? textOnBrand,
    Color? textOnSecondary,
    Color? textSuccess,
    Color? textOnSuccess,
    Color? textAlert,
    Color? textOnAlert,
  }) =>
      GiroColorScheme(
        backgroundDefault: backgroundDefault ?? this.backgroundDefault,
        backgroundSubtle: backgroundSubtle ?? this.backgroundSubtle,
        backgroundInverse: backgroundInverse ?? this.backgroundInverse,
        backgroundBrandSubtle: backgroundBrandSubtle ?? this.backgroundBrandSubtle,
        backgroundSuccessSubtle: backgroundSuccessSubtle ?? this.backgroundSuccessSubtle,
        backgroundAlertSubtle: backgroundAlertSubtle ?? this.backgroundAlertSubtle,
        borderSubtle: borderSubtle ?? this.borderSubtle,
        borderDefault: borderDefault ?? this.borderDefault,
        borderStrong: borderStrong ?? this.borderStrong,
        borderDisabled: borderDisabled ?? this.borderDisabled,
        borderInverse: borderInverse ?? this.borderInverse,
        borderBrand: borderBrand ?? this.borderBrand,
        borderSuccess: borderSuccess ?? this.borderSuccess,
        borderAlert: borderAlert ?? this.borderAlert,
        focusRingDefault: focusRingDefault ?? this.focusRingDefault,
        focusRingInverse: focusRingInverse ?? this.focusRingInverse,
        iconPrimary: iconPrimary ?? this.iconPrimary,
        iconSecondary: iconSecondary ?? this.iconSecondary,
        iconDisabled: iconDisabled ?? this.iconDisabled,
        iconInverse: iconInverse ?? this.iconInverse,
        iconBrand: iconBrand ?? this.iconBrand,
        iconOnBrand: iconOnBrand ?? this.iconOnBrand,
        iconOnSecondary: iconOnSecondary ?? this.iconOnSecondary,
        iconSuccess: iconSuccess ?? this.iconSuccess,
        iconOnSuccess: iconOnSuccess ?? this.iconOnSuccess,
        iconAlert: iconAlert ?? this.iconAlert,
        iconOnAlert: iconOnAlert ?? this.iconOnAlert,
        iconOnInverseBrand: iconOnInverseBrand ?? this.iconOnInverseBrand,
        iconOnInverseSuccess: iconOnInverseSuccess ?? this.iconOnInverseSuccess,
        iconOnInverseAlert: iconOnInverseAlert ?? this.iconOnInverseAlert,
        interactivePrimaryDefault: interactivePrimaryDefault ?? this.interactivePrimaryDefault,
        interactivePrimaryHover: interactivePrimaryHover ?? this.interactivePrimaryHover,
        interactivePrimaryPressed: interactivePrimaryPressed ?? this.interactivePrimaryPressed,
        interactivePrimaryDisabled: interactivePrimaryDisabled ?? this.interactivePrimaryDisabled,
        interactiveSecondaryDefault: interactiveSecondaryDefault ?? this.interactiveSecondaryDefault,
        interactiveSecondaryHover: interactiveSecondaryHover ?? this.interactiveSecondaryHover,
        interactiveSecondaryPressed: interactiveSecondaryPressed ?? this.interactiveSecondaryPressed,
        interactiveSecondaryDisabled: interactiveSecondaryDisabled ?? this.interactiveSecondaryDisabled,
        interactiveAlertDefault: interactiveAlertDefault ?? this.interactiveAlertDefault,
        interactiveAlertHover: interactiveAlertHover ?? this.interactiveAlertHover,
        interactiveAlertPressed: interactiveAlertPressed ?? this.interactiveAlertPressed,
        interactiveAlertDisabled: interactiveAlertDisabled ?? this.interactiveAlertDisabled,
        scrim: scrim ?? this.scrim,
        surfaceDefault: surfaceDefault ?? this.surfaceDefault,
        surfaceSubtle: surfaceSubtle ?? this.surfaceSubtle,
        surfaceSunken: surfaceSunken ?? this.surfaceSunken,
        surfacePressed: surfacePressed ?? this.surfacePressed,
        surfaceInverse: surfaceInverse ?? this.surfaceInverse,
        surfaceInverseSubtle: surfaceInverseSubtle ?? this.surfaceInverseSubtle,
        surfaceBrandDefault: surfaceBrandDefault ?? this.surfaceBrandDefault,
        surfaceBrandSubtle: surfaceBrandSubtle ?? this.surfaceBrandSubtle,
        surfaceSuccessDefault: surfaceSuccessDefault ?? this.surfaceSuccessDefault,
        surfaceSuccessSubtle: surfaceSuccessSubtle ?? this.surfaceSuccessSubtle,
        surfaceAlertDefault: surfaceAlertDefault ?? this.surfaceAlertDefault,
        surfaceAlertSubtle: surfaceAlertSubtle ?? this.surfaceAlertSubtle,
        textPrimary: textPrimary ?? this.textPrimary,
        textSecondary: textSecondary ?? this.textSecondary,
        textPlaceholder: textPlaceholder ?? this.textPlaceholder,
        textDisabled: textDisabled ?? this.textDisabled,
        textInverse: textInverse ?? this.textInverse,
        textBrand: textBrand ?? this.textBrand,
        textOnBrand: textOnBrand ?? this.textOnBrand,
        textOnSecondary: textOnSecondary ?? this.textOnSecondary,
        textSuccess: textSuccess ?? this.textSuccess,
        textOnSuccess: textOnSuccess ?? this.textOnSuccess,
        textAlert: textAlert ?? this.textAlert,
        textOnAlert: textOnAlert ?? this.textOnAlert,
      );

  @override
  GiroColorScheme lerp(covariant ThemeExtension<GiroColorScheme>? other, double t) {
    if (other is! GiroColorScheme) return this;
    return GiroColorScheme(
      backgroundDefault: Color.lerp(backgroundDefault, other.backgroundDefault, t)!,
      backgroundSubtle: Color.lerp(backgroundSubtle, other.backgroundSubtle, t)!,
      backgroundInverse: Color.lerp(backgroundInverse, other.backgroundInverse, t)!,
      backgroundBrandSubtle: Color.lerp(backgroundBrandSubtle, other.backgroundBrandSubtle, t)!,
      backgroundSuccessSubtle: Color.lerp(backgroundSuccessSubtle, other.backgroundSuccessSubtle, t)!,
      backgroundAlertSubtle: Color.lerp(backgroundAlertSubtle, other.backgroundAlertSubtle, t)!,
      borderSubtle: Color.lerp(borderSubtle, other.borderSubtle, t)!,
      borderDefault: Color.lerp(borderDefault, other.borderDefault, t)!,
      borderStrong: Color.lerp(borderStrong, other.borderStrong, t)!,
      borderDisabled: Color.lerp(borderDisabled, other.borderDisabled, t)!,
      borderInverse: Color.lerp(borderInverse, other.borderInverse, t)!,
      borderBrand: Color.lerp(borderBrand, other.borderBrand, t)!,
      borderSuccess: Color.lerp(borderSuccess, other.borderSuccess, t)!,
      borderAlert: Color.lerp(borderAlert, other.borderAlert, t)!,
      focusRingDefault: Color.lerp(focusRingDefault, other.focusRingDefault, t)!,
      focusRingInverse: Color.lerp(focusRingInverse, other.focusRingInverse, t)!,
      iconPrimary: Color.lerp(iconPrimary, other.iconPrimary, t)!,
      iconSecondary: Color.lerp(iconSecondary, other.iconSecondary, t)!,
      iconDisabled: Color.lerp(iconDisabled, other.iconDisabled, t)!,
      iconInverse: Color.lerp(iconInverse, other.iconInverse, t)!,
      iconBrand: Color.lerp(iconBrand, other.iconBrand, t)!,
      iconOnBrand: Color.lerp(iconOnBrand, other.iconOnBrand, t)!,
      iconOnSecondary: Color.lerp(iconOnSecondary, other.iconOnSecondary, t)!,
      iconSuccess: Color.lerp(iconSuccess, other.iconSuccess, t)!,
      iconOnSuccess: Color.lerp(iconOnSuccess, other.iconOnSuccess, t)!,
      iconAlert: Color.lerp(iconAlert, other.iconAlert, t)!,
      iconOnAlert: Color.lerp(iconOnAlert, other.iconOnAlert, t)!,
      iconOnInverseBrand: Color.lerp(iconOnInverseBrand, other.iconOnInverseBrand, t)!,
      iconOnInverseSuccess: Color.lerp(iconOnInverseSuccess, other.iconOnInverseSuccess, t)!,
      iconOnInverseAlert: Color.lerp(iconOnInverseAlert, other.iconOnInverseAlert, t)!,
      interactivePrimaryDefault: Color.lerp(interactivePrimaryDefault, other.interactivePrimaryDefault, t)!,
      interactivePrimaryHover: Color.lerp(interactivePrimaryHover, other.interactivePrimaryHover, t)!,
      interactivePrimaryPressed: Color.lerp(interactivePrimaryPressed, other.interactivePrimaryPressed, t)!,
      interactivePrimaryDisabled: Color.lerp(interactivePrimaryDisabled, other.interactivePrimaryDisabled, t)!,
      interactiveSecondaryDefault: Color.lerp(interactiveSecondaryDefault, other.interactiveSecondaryDefault, t)!,
      interactiveSecondaryHover: Color.lerp(interactiveSecondaryHover, other.interactiveSecondaryHover, t)!,
      interactiveSecondaryPressed: Color.lerp(interactiveSecondaryPressed, other.interactiveSecondaryPressed, t)!,
      interactiveSecondaryDisabled: Color.lerp(interactiveSecondaryDisabled, other.interactiveSecondaryDisabled, t)!,
      interactiveAlertDefault: Color.lerp(interactiveAlertDefault, other.interactiveAlertDefault, t)!,
      interactiveAlertHover: Color.lerp(interactiveAlertHover, other.interactiveAlertHover, t)!,
      interactiveAlertPressed: Color.lerp(interactiveAlertPressed, other.interactiveAlertPressed, t)!,
      interactiveAlertDisabled: Color.lerp(interactiveAlertDisabled, other.interactiveAlertDisabled, t)!,
      scrim: Color.lerp(scrim, other.scrim, t)!,
      surfaceDefault: Color.lerp(surfaceDefault, other.surfaceDefault, t)!,
      surfaceSubtle: Color.lerp(surfaceSubtle, other.surfaceSubtle, t)!,
      surfaceSunken: Color.lerp(surfaceSunken, other.surfaceSunken, t)!,
      surfacePressed: Color.lerp(surfacePressed, other.surfacePressed, t)!,
      surfaceInverse: Color.lerp(surfaceInverse, other.surfaceInverse, t)!,
      surfaceInverseSubtle: Color.lerp(surfaceInverseSubtle, other.surfaceInverseSubtle, t)!,
      surfaceBrandDefault: Color.lerp(surfaceBrandDefault, other.surfaceBrandDefault, t)!,
      surfaceBrandSubtle: Color.lerp(surfaceBrandSubtle, other.surfaceBrandSubtle, t)!,
      surfaceSuccessDefault: Color.lerp(surfaceSuccessDefault, other.surfaceSuccessDefault, t)!,
      surfaceSuccessSubtle: Color.lerp(surfaceSuccessSubtle, other.surfaceSuccessSubtle, t)!,
      surfaceAlertDefault: Color.lerp(surfaceAlertDefault, other.surfaceAlertDefault, t)!,
      surfaceAlertSubtle: Color.lerp(surfaceAlertSubtle, other.surfaceAlertSubtle, t)!,
      textPrimary: Color.lerp(textPrimary, other.textPrimary, t)!,
      textSecondary: Color.lerp(textSecondary, other.textSecondary, t)!,
      textPlaceholder: Color.lerp(textPlaceholder, other.textPlaceholder, t)!,
      textDisabled: Color.lerp(textDisabled, other.textDisabled, t)!,
      textInverse: Color.lerp(textInverse, other.textInverse, t)!,
      textBrand: Color.lerp(textBrand, other.textBrand, t)!,
      textOnBrand: Color.lerp(textOnBrand, other.textOnBrand, t)!,
      textOnSecondary: Color.lerp(textOnSecondary, other.textOnSecondary, t)!,
      textSuccess: Color.lerp(textSuccess, other.textSuccess, t)!,
      textOnSuccess: Color.lerp(textOnSuccess, other.textOnSuccess, t)!,
      textAlert: Color.lerp(textAlert, other.textAlert, t)!,
      textOnAlert: Color.lerp(textOnAlert, other.textOnAlert, t)!,
    );
  }
}

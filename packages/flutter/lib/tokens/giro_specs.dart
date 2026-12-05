// Gerado por packages/tokens/scripts/build-dart.mjs, a partir de packages/tokens/src.
// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.

import 'package:flutter/material.dart';

import 'giro_token.dart';

/// Tokens do componente (`--avatar-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroAvatarSpec {
  const GiroAvatarSpec(this.colors);

  factory GiroAvatarSpec.of(BuildContext context) => GiroAvatarSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--avatar-background`
  Color get background => colors.surfaceSunken;

  /// `--avatar-color`
  Color get color => colors.textPrimary;

  /// `--avatar-radius`
  static const double radius = GiroToken.radiusRound;

  /// `--avatar-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightLabel;

  /// `--avatar-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--avatar-sm-size`
  static const double smSize = GiroToken.sizeComponentSm;

  /// `--avatar-sm-font-size`
  static const double smFontSize = GiroToken.fontSizeLabelSm;

  /// `--avatar-sm-icon-size`
  static const double smIconSize = GiroToken.sizeIconSm;

  /// `--avatar-lg-size`
  static const double lgSize = GiroToken.sizeComponentLg;

  /// `--avatar-lg-font-size`
  static const double lgFontSize = GiroToken.fontSizeBodyLg;

  /// `--avatar-lg-icon-size`
  static const double lgIconSize = GiroToken.sizeIconLg;
}

/// Tokens do componente (`--badge-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroBadgeSpec {
  const GiroBadgeSpec(this.colors);

  factory GiroBadgeSpec.of(BuildContext context) => GiroBadgeSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--badge-background-default`
  Color get backgroundDefault => colors.surfaceAlertDefault;

  /// `--badge-background-brand`
  Color get backgroundBrand => colors.surfaceBrandDefault;

  /// `--badge-color-default`
  Color get colorDefault => colors.textOnAlert;

  /// `--badge-color-brand`
  Color get colorBrand => colors.textOnBrand;

  /// `--badge-border`
  Color get border => colors.surfaceDefault;

  /// `--badge-border-width`
  static const double borderWidth = GiroToken.borderWidthMedium;

  /// `--badge-radius`
  static const double radius = GiroToken.radiusFull;

  /// `--badge-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--badge-font-size`
  static const double fontSize = GiroToken.fontSizeLabelSm;

  /// `--badge-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightLabel;

  /// `--badge-padding-inline`
  static const double paddingInline = GiroToken.spaceInset2xs;

  /// `--badge-status-gap`
  static const double statusGap = GiroToken.spaceGapXs;
}

/// Tokens do componente (`--button-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroButtonSpec {
  const GiroButtonSpec(this.colors);

  factory GiroButtonSpec.of(BuildContext context) => GiroButtonSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--button-filled-background-default`
  Color get filledBackgroundDefault => colors.interactivePrimaryDefault;

  /// `--button-filled-background-hover`
  Color get filledBackgroundHover => colors.interactivePrimaryHover;

  /// `--button-filled-background-pressed`
  Color get filledBackgroundPressed => colors.interactivePrimaryPressed;

  /// `--button-filled-background-disabled`
  Color get filledBackgroundDisabled => colors.surfaceSubtle;

  /// `--button-filled-color-default`
  Color get filledColorDefault => colors.textOnBrand;

  /// `--button-filled-color-disabled`
  Color get filledColorDisabled => colors.textDisabled;

  /// `--button-outlined-background-default`
  Color get outlinedBackgroundDefault => colors.surfaceDefault;

  /// `--button-outlined-background-hover`
  Color get outlinedBackgroundHover => colors.surfaceSunken;

  /// `--button-outlined-background-pressed`
  Color get outlinedBackgroundPressed => colors.surfacePressed;

  /// `--button-outlined-background-disabled`
  Color get outlinedBackgroundDisabled => colors.surfaceDefault;

  /// `--button-outlined-color-default`
  Color get outlinedColorDefault => colors.textBrand;

  /// `--button-outlined-color-disabled`
  Color get outlinedColorDisabled => colors.textDisabled;

  /// `--button-outlined-border-default`
  Color get outlinedBorderDefault => colors.borderDefault;

  /// `--button-outlined-border-disabled`
  Color get outlinedBorderDisabled => colors.borderSubtle;

  /// `--button-ghost-background-hover`
  Color get ghostBackgroundHover => colors.surfaceSunken;

  /// `--button-ghost-background-pressed`
  Color get ghostBackgroundPressed => colors.surfacePressed;

  /// `--button-ghost-color-default`
  Color get ghostColorDefault => colors.textBrand;

  /// `--button-ghost-color-disabled`
  Color get ghostColorDisabled => colors.textDisabled;

  /// `--button-text-background-hover`
  Color get textBackgroundHover => colors.surfaceSunken;

  /// `--button-text-background-pressed`
  Color get textBackgroundPressed => colors.surfacePressed;

  /// `--button-text-color-default`
  Color get textColorDefault => colors.textBrand;

  /// `--button-text-color-disabled`
  Color get textColorDisabled => colors.textDisabled;

  /// `--button-focus-outline-color`
  Color get focusOutlineColor => colors.focusRingDefault;

  /// `--button-outlined-border-width`
  static const double outlinedBorderWidth = GiroToken.borderWidthDefault;

  /// `--button-ghost-lg-padding-inline`
  static const double ghostLgPaddingInline = GiroToken.spaceInsetSm;

  /// `--button-ghost-sm-padding-inline`
  static const double ghostSmPaddingInline = GiroToken.spaceInsetXs;

  /// `--button-ghost-sm-padding-inline-icon`
  static const double ghostSmPaddingInlineIcon = GiroToken.spaceInset2xs;

  /// `--button-text-lg-padding-inline`
  static const double textLgPaddingInline = GiroToken.spaceInset2xs;

  /// `--button-text-sm-padding-inline`
  static const double textSmPaddingInline = GiroToken.spaceInset2xs;

  /// `--button-text-sm-padding-inline-icon`
  static const double textSmPaddingInlineIcon = GiroToken.spaceInset2xs;

  /// `--button-focus-outline-width`
  static const double focusOutlineWidth = GiroToken.borderWidthStrong;

  /// `--button-focus-outline-offset`
  static const double focusOutlineOffset = GiroToken.borderWidthMedium;

  /// `--button-gap`
  static const double gap = GiroToken.spaceGapXs;

  /// `--button-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--button-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--button-font-size`
  static const double fontSize = GiroToken.fontSizeLabelMd;

  /// `--button-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightLabel;

  /// `--button-icon-size`
  static const double iconSize = GiroToken.sizeIconSm;

  /// `--button-lg-height`
  static const double lgHeight = GiroToken.sizeComponentLg;

  /// `--button-lg-padding-inline`
  static const double lgPaddingInline = GiroToken.spaceInsetLg;

  /// `--button-lg-min-width`
  static const double lgMinWidth = 92.0;

  /// `--button-lg-padding-inline-icon`
  static const double lgPaddingInlineIcon = GiroToken.spaceInsetMd;

  /// `--button-lg-icon-size`
  static const double lgIconSize = GiroToken.sizeComponentLg;

  /// `--button-sm-height`
  static const double smHeight = GiroToken.sizeComponentMd;

  /// `--button-sm-padding-inline`
  static const double smPaddingInline = GiroToken.spaceInsetMd;

  /// `--button-sm-min-width`
  static const double smMinWidth = 76.0;

  /// `--button-sm-padding-inline-icon`
  static const double smPaddingInlineIcon = GiroToken.spaceInsetXs;

  /// `--button-sm-icon-size`
  static const double smIconSize = GiroToken.sizeComponentMd;
}

/// Tokens do componente (`--calendar-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroCalendarSpec {
  const GiroCalendarSpec(this.colors);

  factory GiroCalendarSpec.of(BuildContext context) => GiroCalendarSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--calendar-background`
  Color get background => colors.surfaceDefault;

  /// `--calendar-color`
  Color get color => colors.textPrimary;

  /// `--calendar-selected-background`
  Color get selectedBackground => colors.interactivePrimaryDefault;

  /// `--calendar-selected-color`
  Color get selectedColor => colors.textOnBrand;

  /// `--calendar-selected-border`
  Color get selectedBorder => colors.borderBrand;

  /// `--calendar-range-background`
  Color get rangeBackground => colors.surfaceBrandSubtle;

  /// `--calendar-today-color`
  Color get todayColor => colors.textBrand;

  /// `--calendar-hover-background`
  Color get hoverBackground => colors.surfaceSunken;

  /// `--calendar-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--calendar-padding`
  static const double padding = GiroToken.spaceInsetLg;

  /// `--calendar-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--calendar-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightBody;

  /// `--calendar-weekday-font-weight`
  static const FontWeight weekdayFontWeight = GiroToken.fontWeightLabel;

  /// `--calendar-weekday-font-size`
  static const double weekdayFontSize = GiroToken.fontSizeLabelSm;

  /// `--calendar-day-size`
  static const double daySize = GiroToken.sizeComponentMd;

  /// `--calendar-day-radius`
  static const double dayRadius = GiroToken.radiusRound;

  /// `--calendar-day-border-width`
  static const double dayBorderWidth = GiroToken.borderWidthMedium;

  /// `--calendar-day-font-size`
  static const double dayFontSize = GiroToken.fontSizeLabelSm;

  /// `--calendar-caption-font-size`
  static const double captionFontSize = GiroToken.fontSizeLabelLg;

  /// `--calendar-nav-size`
  static const double navSize = GiroToken.sizeIconSm;

  /// `--calendar-cell-radius`
  static const double cellRadius = GiroToken.radiusFull;

  /// `--calendar-cell-font-size`
  static const double cellFontSize = GiroToken.fontSizeLabelMd;

  /// `--calendar-gap-xs`
  static const double gapXs = GiroToken.spaceGap2xs;

  /// `--calendar-gap-sm`
  static const double gapSm = GiroToken.spaceGapXs;

  /// `--calendar-gap-md`
  static const double gapMd = GiroToken.spaceGapMd;

  /// `--calendar-gap-lg`
  static const double gapLg = GiroToken.spaceGapLg;

  /// `--calendar-gap-xl`
  static const double gapXl = GiroToken.spaceGapXl;
}

/// Tokens do componente (`--callout-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroCalloutSpec {
  const GiroCalloutSpec(this.colors);

  factory GiroCalloutSpec.of(BuildContext context) => GiroCalloutSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--callout-background-default`
  Color get backgroundDefault => colors.surfaceSunken;

  /// `--callout-background-brand`
  Color get backgroundBrand => colors.surfaceBrandSubtle;

  /// `--callout-background-success`
  Color get backgroundSuccess => colors.surfaceSuccessSubtle;

  /// `--callout-background-alert`
  Color get backgroundAlert => colors.surfaceAlertSubtle;

  /// `--callout-color`
  Color get color => colors.textPrimary;

  /// `--callout-focus-outline-color`
  Color get focusOutlineColor => colors.focusRingDefault;

  /// `--callout-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--callout-min-height`
  static const double minHeight = GiroToken.sizeComponentXl;

  /// `--callout-padding`
  static const double padding = GiroToken.spaceInsetMd;

  /// `--callout-gap`
  static const double gap = GiroToken.spaceGapXs;

  /// `--callout-icon-size`
  static const double iconSize = GiroToken.sizeIconLg;

  /// `--callout-icon-gap`
  static const double iconGap = GiroToken.spaceGapMd;

  /// `--callout-title-font-family`
  static const String titleFontFamily = GiroToken.fontFamilyHeading;

  /// `--callout-title-font-size`
  static const double titleFontSize = GiroToken.fontSizeTitleSm;

  /// `--callout-title-font-weight`
  static const FontWeight titleFontWeight = GiroToken.fontWeightTitleStrong;

  /// `--callout-text-font-family`
  static const String textFontFamily = GiroToken.fontFamilyBody;

  /// `--callout-text-font-size`
  static const double textFontSize = GiroToken.fontSizeBodyMd;

  /// `--callout-text-font-weight`
  static const FontWeight textFontWeight = GiroToken.fontWeightBody;

  /// `--callout-dismiss-radius`
  static const double dismissRadius = GiroToken.radiusXs;

  /// `--callout-focus-outline-width`
  static const double focusOutlineWidth = GiroToken.borderWidthFocus;
}

/// Tokens do componente (`--card-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroCardSpec {
  const GiroCardSpec(this.colors);

  factory GiroCardSpec.of(BuildContext context) => GiroCardSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--card-border-default`
  Color get borderDefault => colors.borderDefault;

  /// `--card-border-hover`
  Color get borderHover => colors.borderBrand;

  /// `--card-padding`
  static const double padding = GiroToken.spaceContainerSm;

  /// `--card-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--card-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;
}

/// Tokens do componente (`--checkbox-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroCheckboxSpec {
  const GiroCheckboxSpec(this.colors);

  factory GiroCheckboxSpec.of(BuildContext context) => GiroCheckboxSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--checkbox-icon-color`
  Color get iconColor => colors.iconOnBrand;

  /// `--checkbox-border-default`
  Color get borderDefault => colors.borderStrong;

  /// `--checkbox-border-checked`
  Color get borderChecked => colors.borderBrand;

  /// `--checkbox-border-disabled`
  Color get borderDisabled => colors.interactivePrimaryDisabled;

  /// `--checkbox-background-checked`
  Color get backgroundChecked => colors.interactivePrimaryDefault;

  /// `--checkbox-background-disabled`
  Color get backgroundDisabled => colors.interactivePrimaryDisabled;

  /// `--checkbox-wrapper-background-hover`
  Color get wrapperBackgroundHover => colors.surfaceSunken;

  /// `--checkbox-wrapper-background-pressed`
  Color get wrapperBackgroundPressed => colors.surfacePressed;

  /// `--checkbox-label-color-default`
  Color get labelColorDefault => colors.textPrimary;

  /// `--checkbox-label-color-disabled`
  Color get labelColorDisabled => colors.textDisabled;

  /// `--checkbox-gap`
  static const double gap = GiroToken.spaceGapXs;

  /// `--checkbox-radius`
  static const double radius = GiroToken.radiusXs;

  /// `--checkbox-border-width`
  static const double borderWidth = GiroToken.borderWidthMedium;

  /// `--checkbox-icon-size`
  static const double iconSize = GiroToken.sizeIconXs;

  /// `--checkbox-wrapper-radius`
  static const double wrapperRadius = GiroToken.radiusRound;

  /// `--checkbox-label-font-family`
  static const String labelFontFamily = GiroToken.fontFamilyBody;

  /// `--checkbox-label-font-size`
  static const double labelFontSize = GiroToken.fontSizeBodyMd;

  /// `--checkbox-label-font-weight`
  static const FontWeight labelFontWeight = GiroToken.fontWeightBody;

  /// `--checkbox-label-line-height`
  static const double labelLineHeight = GiroToken.fontLineHeightBodyMd;
}

/// Tokens do componente (`--chips-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroChipsSpec {
  const GiroChipsSpec(this.colors);

  factory GiroChipsSpec.of(BuildContext context) => GiroChipsSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--chips-background-default`
  Color get backgroundDefault => colors.surfaceSunken;

  /// `--chips-background-brand`
  Color get backgroundBrand => colors.surfaceBrandSubtle;

  /// `--chips-background-success`
  Color get backgroundSuccess => colors.surfaceSuccessSubtle;

  /// `--chips-background-alert`
  Color get backgroundAlert => colors.surfaceAlertSubtle;

  /// `--chips-background-disabled`
  Color get backgroundDisabled => colors.surfaceSubtle;

  /// `--chips-color-default`
  Color get colorDefault => colors.textPrimary;

  /// `--chips-color-disabled`
  Color get colorDisabled => colors.textDisabled;

  /// `--chips-padding-block`
  static const double paddingBlock = GiroToken.spaceInsetXs;

  /// `--chips-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--chips-radius`
  static const double radius = GiroToken.radiusFull;

  /// `--chips-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--chips-font-size`
  static const double fontSize = GiroToken.fontSizeLabelMd;

  /// `--chips-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightLabel;

  /// `--chips-icon-size`
  static const double iconSize = GiroToken.sizeIconSm;

  /// `--chips-icon-padding-inline`
  static const double iconPaddingInline = GiroToken.spaceInsetXs;
}

/// Tokens do componente (`--container-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroContainerSpec {
  const GiroContainerSpec(this.colors);

  factory GiroContainerSpec.of(BuildContext context) => GiroContainerSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--container-padding-sm`
  static const double paddingSm = GiroToken.spaceContainerSm;

  /// `--container-padding-md`
  static const double paddingMd = GiroToken.spaceContainerLg;

  /// `--container-padding-lg`
  static const double paddingLg = GiroToken.spaceContainer2xl;
}

/// Tokens do componente (`--date-picker-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroDatePickerSpec {
  const GiroDatePickerSpec(this.colors);

  factory GiroDatePickerSpec.of(BuildContext context) => GiroDatePickerSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--date-picker-margin-bottom`
  static const double marginBottom = GiroToken.spaceStackXs;
}

/// Tokens do componente (`--dialog-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroDialogSpec {
  const GiroDialogSpec(this.colors);

  factory GiroDialogSpec.of(BuildContext context) => GiroDialogSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--dialog-overlay`
  Color get overlay => colors.scrim;

  /// `--dialog-background`
  Color get background => colors.surfaceDefault;

  /// `--dialog-border`
  Color get border => colors.borderDefault;

  /// `--dialog-title-color`
  Color get titleColor => colors.textPrimary;

  /// `--dialog-description-color`
  Color get descriptionColor => colors.textSecondary;

  /// `--dialog-padding`
  static const double padding = GiroToken.spaceContainerMd;

  /// `--dialog-radius`
  static const double radius = GiroToken.radiusLg;

  /// `--dialog-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--dialog-gap`
  static const double gap = GiroToken.spaceGapMd;

  /// `--dialog-title-margin-bottom`
  static const double titleMarginBottom = GiroToken.spaceStackMd;

  /// `--dialog-title-font-family`
  static const String titleFontFamily = GiroToken.fontFamilyHeading;

  /// `--dialog-title-font-size`
  static const double titleFontSize = GiroToken.fontSizeTitleMd;

  /// `--dialog-title-font-weight`
  static const FontWeight titleFontWeight = GiroToken.fontWeightTitleStrong;

  /// `--dialog-description-margin-bottom`
  static const double descriptionMarginBottom = GiroToken.spaceStackXl;

  /// `--dialog-description-font-family`
  static const String descriptionFontFamily = GiroToken.fontFamilyBody;

  /// `--dialog-description-font-size`
  static const double descriptionFontSize = GiroToken.fontSizeBodyMd;

  /// `--dialog-description-font-weight`
  static const FontWeight descriptionFontWeight = GiroToken.fontWeightBody;
}

/// Tokens do componente (`--drawer-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroDrawerSpec {
  const GiroDrawerSpec(this.colors);

  factory GiroDrawerSpec.of(BuildContext context) => GiroDrawerSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--drawer-scrollbar-thumb`
  Color get scrollbarThumb => colors.borderStrong;

  /// `--drawer-overlay`
  Color get overlay => colors.scrim;

  /// `--drawer-background`
  Color get background => colors.surfaceDefault;

  /// `--drawer-border`
  Color get border => colors.borderDefault;

  /// `--drawer-title-color`
  Color get titleColor => colors.textPrimary;

  /// `--drawer-content-color`
  Color get contentColor => colors.textPrimary;

  /// `--drawer-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--drawer-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--drawer-padding`
  static const double padding = GiroToken.spaceContainerMd;

  /// `--drawer-header-gap`
  static const double headerGap = GiroToken.spaceGapXs;

  /// `--drawer-title-font-size`
  static const double titleFontSize = GiroToken.fontSizeTitleLg;

  /// `--drawer-title-font-weight`
  static const FontWeight titleFontWeight = GiroToken.fontWeightTitleStrong;

  /// `--drawer-content-font-size`
  static const double contentFontSize = GiroToken.fontSizeBodyMd;

  /// `--drawer-content-font-weight`
  static const FontWeight contentFontWeight = GiroToken.fontWeightBody;
}

/// Tokens do componente (`--file-upload-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroFileUploadSpec {
  const GiroFileUploadSpec(this.colors);

  factory GiroFileUploadSpec.of(BuildContext context) => GiroFileUploadSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--file-upload-background`
  Color get background => colors.surfaceDefault;

  /// `--file-upload-border-default`
  Color get borderDefault => colors.borderDefault;

  /// `--file-upload-border-hover`
  Color get borderHover => colors.borderStrong;

  /// `--file-upload-border-active`
  Color get borderActive => colors.borderBrand;

  /// `--file-upload-border-error`
  Color get borderError => colors.borderAlert;

  /// `--file-upload-border-disabled`
  Color get borderDisabled => colors.borderDisabled;

  /// `--file-upload-dragging-tint`
  Color get draggingTint => colors.interactivePrimaryDefault;

  /// `--file-upload-focus-outline-color`
  Color get focusOutlineColor => colors.focusRingDefault;

  /// `--file-upload-icon-background`
  Color get iconBackground => colors.surfaceSunken;

  /// `--file-upload-icon-color`
  Color get iconColor => colors.iconSecondary;

  /// `--file-upload-text-color`
  Color get textColor => colors.textPlaceholder;

  /// `--file-upload-alert-icon-color`
  Color get alertIconColor => colors.iconAlert;

  /// `--file-upload-alert-icon-background`
  Color get alertIconBackground => colors.surfaceAlertSubtle;

  /// `--file-upload-alert-text-color`
  Color get alertTextColor => colors.textAlert;

  /// `--file-upload-thumb-background`
  Color get thumbBackground => colors.surfaceSunken;

  /// `--file-upload-thumb-icon-color`
  Color get thumbIconColor => colors.iconSecondary;

  /// `--file-upload-thumb-name-color`
  Color get thumbNameColor => colors.textSecondary;

  /// `--file-upload-remove-background`
  Color get removeBackground => colors.surfaceInverseSubtle;

  /// `--file-upload-remove-color`
  Color get removeColor => colors.iconInverse;

  /// `--file-upload-helper-color`
  Color get helperColor => colors.textPlaceholder;

  /// `--file-upload-helper-error-color`
  Color get helperErrorColor => colors.textAlert;

  /// `--file-upload-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--file-upload-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--file-upload-gap`
  static const double gap = GiroToken.spaceGapXs;

  /// `--file-upload-padding-block`
  static const double paddingBlock = GiroToken.spaceInsetLg;

  /// `--file-upload-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--file-upload-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--file-upload-focus-outline-width`
  static const double focusOutlineWidth = GiroToken.borderWidthFocus;

  /// `--file-upload-focus-outline-offset`
  static const double focusOutlineOffset = GiroToken.borderWidthMedium;

  /// `--file-upload-icon-padding`
  static const double iconPadding = GiroToken.spaceInsetSm;

  /// `--file-upload-icon-gap`
  static const double iconGap = GiroToken.spaceGapSm;

  /// `--file-upload-text-font-size`
  static const double textFontSize = GiroToken.fontSizeLabelMd;

  /// `--file-upload-text-font-weight`
  static const FontWeight textFontWeight = GiroToken.fontWeightLabel;

  /// `--file-upload-alert-icon-padding`
  static const double alertIconPadding = GiroToken.spaceInsetXs;

  /// `--file-upload-thumb-padding`
  static const double thumbPadding = GiroToken.spaceInsetXs;

  /// `--file-upload-thumb-name-font-size`
  static const double thumbNameFontSize = GiroToken.fontSizeLabelSm;

  /// `--file-upload-thumb-name-font-weight`
  static const FontWeight thumbNameFontWeight = GiroToken.fontWeightBody;

  /// `--file-upload-remove-offset`
  static const double removeOffset = GiroToken.spaceInsetXs;

  /// `--file-upload-remove-padding`
  static const double removePadding = GiroToken.spaceInset2xs;

  /// `--file-upload-helper-font-size`
  static const double helperFontSize = GiroToken.fontSizeLabelSm;

  /// `--file-upload-helper-font-weight`
  static const FontWeight helperFontWeight = GiroToken.fontWeightBody;

  /// `--file-upload-helper-padding-top`
  static const double helperPaddingTop = GiroToken.spaceStackXs;
}

/// Tokens do componente (`--filter-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroFilterSpec {
  const GiroFilterSpec(this.colors);

  factory GiroFilterSpec.of(BuildContext context) => GiroFilterSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--filter-background`
  Color get background => colors.surfaceDefault;

  /// `--filter-border`
  Color get border => colors.borderDefault;

  /// `--filter-scrollbar-thumb`
  Color get scrollbarThumb => colors.borderStrong;

  /// `--filter-item-color`
  Color get itemColor => colors.textPrimary;

  /// `--filter-item-color-selected`
  Color get itemColorSelected => colors.textBrand;

  /// `--filter-item-icon-color`
  Color get itemIconColor => colors.iconPrimary;

  /// `--filter-item-background-hover`
  Color get itemBackgroundHover => colors.surfaceSunken;

  /// `--filter-focus-outline-color`
  Color get focusOutlineColor => colors.focusRingDefault;

  /// `--filter-feedback-color`
  Color get feedbackColor => colors.textPlaceholder;

  /// `--filter-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--filter-padding`
  static const double padding = GiroToken.spaceInsetMd;

  /// `--filter-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--filter-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--filter-search-padding`
  static const double searchPadding = GiroToken.spaceInsetXs;

  /// `--filter-search-padding-top`
  static const double searchPaddingTop = GiroToken.spaceInsetMd;

  /// `--filter-list-gap`
  static const double listGap = GiroToken.spaceGapXs;

  /// `--filter-item-gap`
  static const double itemGap = GiroToken.spaceGapXs;

  /// `--filter-item-padding-inline`
  static const double itemPaddingInline = GiroToken.spaceInsetXs;

  /// `--filter-item-font-size`
  static const double itemFontSize = GiroToken.fontSizeBodyMd;

  /// `--filter-item-font-weight`
  static const FontWeight itemFontWeight = GiroToken.fontWeightBody;

  /// `--filter-focus-outline-width`
  static const double focusOutlineWidth = GiroToken.borderWidthFocus;

  /// `--filter-feedback-font-size`
  static const double feedbackFontSize = GiroToken.fontSizeBodySm;

  /// `--filter-feedback-padding-block`
  static const double feedbackPaddingBlock = GiroToken.spaceInsetSm;

  /// `--filter-body-gap`
  static const double bodyGap = GiroToken.spaceGapLg;

  /// `--filter-footer-gap`
  static const double footerGap = GiroToken.spaceGapMd;

  /// `--filter-footer-padding-block`
  static const double footerPaddingBlock = GiroToken.spaceInsetMd;

  /// `--filter-footer-padding-inline`
  static const double footerPaddingInline = GiroToken.spaceInsetLg;
}

/// Tokens do componente (`--label-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroLabelSpec {
  const GiroLabelSpec(this.colors);

  factory GiroLabelSpec.of(BuildContext context) => GiroLabelSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--label-color-default`
  Color get colorDefault => colors.textPrimary;

  /// `--label-color-required`
  Color get colorRequired => colors.textBrand;

  /// `--label-color-error`
  Color get colorError => colors.textAlert;

  /// `--label-color-disabled`
  Color get colorDisabled => colors.textDisabled;

  /// `--label-icon-info`
  Color get iconInfo => colors.iconBrand;

  /// `--label-icon-error`
  Color get iconError => colors.iconAlert;

  /// `--label-icon-disabled`
  Color get iconDisabled => colors.iconDisabled;

  /// `--label-gap`
  static const double gap = GiroToken.spaceGap2xs;

  /// `--label-margin-bottom`
  static const double marginBottom = GiroToken.spaceStack2xs;

  /// `--label-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--label-font-size`
  static const double fontSize = GiroToken.fontSizeBodySm;

  /// `--label-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightBody;
}

/// Tokens do componente (`--list-item-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroListItemSpec {
  const GiroListItemSpec(this.colors);

  factory GiroListItemSpec.of(BuildContext context) => GiroListItemSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--list-item-color`
  Color get color => colors.textPrimary;

  /// `--list-item-color-disabled`
  Color get colorDisabled => colors.textDisabled;

  /// `--list-item-background-hover`
  Color get backgroundHover => colors.surfaceSunken;

  /// `--list-item-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--list-item-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightBody;

  /// `--list-item-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--list-item-spacing`
  static const double spacing = GiroToken.spaceStackMd;

  /// `--list-item-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--list-item-checkbox-padding-start`
  static const double checkboxPaddingStart = GiroToken.spaceInsetXs;

  /// `--list-item-gap`
  static const double gap = GiroToken.spaceGapXs;

  /// `--list-item-text-gap`
  static const double textGap = GiroToken.spaceGap2xs;

  /// `--list-item-title-font-size`
  static const double titleFontSize = GiroToken.fontSizeBodyMd;

  /// `--list-item-subtext-font-size`
  static const double subtextFontSize = GiroToken.fontSizeBodySm;

  /// `--list-item-children-indent`
  static const double childrenIndent = GiroToken.spaceInsetMd;
}

/// Tokens do componente (`--menu-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroMenuSpec {
  const GiroMenuSpec(this.colors);

  factory GiroMenuSpec.of(BuildContext context) => GiroMenuSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--menu-background`
  Color get background => colors.surfaceDefault;

  /// `--menu-border`
  Color get border => colors.borderDefault;

  /// `--menu-scrollbar-thumb`
  Color get scrollbarThumb => colors.borderStrong;

  /// `--menu-item-color`
  Color get itemColor => colors.textPrimary;

  /// `--menu-item-color-disabled`
  Color get itemColorDisabled => colors.textDisabled;

  /// `--menu-item-icon-color`
  Color get itemIconColor => colors.iconPrimary;

  /// `--menu-item-icon-color-disabled`
  Color get itemIconColorDisabled => colors.iconDisabled;

  /// `--menu-item-background-hover`
  Color get itemBackgroundHover => colors.surfaceSunken;

  /// `--menu-subtext-color`
  Color get subtextColor => colors.textSecondary;

  /// `--menu-feedback-color`
  Color get feedbackColor => colors.textPlaceholder;

  /// `--menu-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--menu-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--menu-gap`
  static const double gap = GiroToken.spaceGapMd;

  /// `--menu-padding`
  static const double padding = GiroToken.spaceInsetMd;

  /// `--menu-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--menu-scrollbar-radius`
  static const double scrollbarRadius = GiroToken.radiusFull;

  /// `--menu-item-font-size`
  static const double itemFontSize = GiroToken.fontSizeBodyMd;

  /// `--menu-item-font-weight`
  static const FontWeight itemFontWeight = GiroToken.fontWeightBody;

  /// `--menu-item-gap`
  static const double itemGap = GiroToken.spaceGapXs;

  /// `--menu-item-text-gap`
  static const double itemTextGap = GiroToken.spaceGap2xs;

  /// `--menu-item-padding-inline`
  static const double itemPaddingInline = GiroToken.spaceInsetMd;

  /// `--menu-subtext-font-size`
  static const double subtextFontSize = GiroToken.fontSizeBodySm;

  /// `--menu-feedback-padding-block`
  static const double feedbackPaddingBlock = GiroToken.spaceInsetSm;

  /// `--menu-search-margin`
  static const double searchMargin = GiroToken.spaceStackXs;
}

/// Tokens do componente (`--modal-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroModalSpec {
  const GiroModalSpec(this.colors);

  factory GiroModalSpec.of(BuildContext context) => GiroModalSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--modal-scrollbar-thumb`
  Color get scrollbarThumb => colors.borderStrong;

  /// `--modal-overlay`
  Color get overlay => colors.scrim;

  /// `--modal-background`
  Color get background => colors.surfaceDefault;

  /// `--modal-border`
  Color get border => colors.borderDefault;

  /// `--modal-title-color`
  Color get titleColor => colors.textPrimary;

  /// `--modal-body-color`
  Color get bodyColor => colors.textSecondary;

  /// `--modal-radius`
  static const double radius = GiroToken.radiusLg;

  /// `--modal-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--modal-gutter`
  static const double gutter = GiroToken.spaceContainerLg;

  /// `--modal-padding`
  static const double padding = GiroToken.spaceContainerMd;

  /// `--modal-header-gap`
  static const double headerGap = GiroToken.spaceGapXs;

  /// `--modal-title-font-family`
  static const String titleFontFamily = GiroToken.fontFamilyHeading;

  /// `--modal-title-font-size`
  static const double titleFontSize = GiroToken.fontSizeTitleMd;

  /// `--modal-title-font-weight`
  static const FontWeight titleFontWeight = GiroToken.fontWeightTitleStrong;

  /// `--modal-body-padding-block`
  static const double bodyPaddingBlock = GiroToken.spaceContainerSm;

  /// `--modal-body-font-family`
  static const String bodyFontFamily = GiroToken.fontFamilyBody;

  /// `--modal-body-font-size`
  static const double bodyFontSize = GiroToken.fontSizeBodyMd;

  /// `--modal-body-font-weight`
  static const FontWeight bodyFontWeight = GiroToken.fontWeightBody;
}

/// Tokens do componente (`--popover-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroPopoverSpec {
  const GiroPopoverSpec(this.colors);

  factory GiroPopoverSpec.of(BuildContext context) => GiroPopoverSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--popover-background`
  Color get background => colors.surfaceDefault;

  /// `--popover-close-background`
  Color get closeBackground => colors.surfaceDefault;

  /// `--popover-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--popover-close-radius`
  static const double closeRadius = GiroToken.radiusRound;
}

/// Tokens do componente (`--quantity-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroQuantitySpec {
  const GiroQuantitySpec(this.colors);

  factory GiroQuantitySpec.of(BuildContext context) => GiroQuantitySpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--quantity-input-color-default`
  Color get inputColorDefault => colors.textPrimary;

  /// `--quantity-input-color-placeholder`
  Color get inputColorPlaceholder => colors.textPlaceholder;

  /// `--quantity-input-color-disabled`
  Color get inputColorDisabled => colors.textDisabled;

  /// `--quantity-focus-outline-color`
  Color get focusOutlineColor => colors.focusRingDefault;

  /// `--quantity-gap-sm`
  static const double gapSm = GiroToken.spaceGap2xs;

  /// `--quantity-gap-lg`
  static const double gapLg = GiroToken.spaceGapXs;

  /// `--quantity-input-font-family`
  static const String inputFontFamily = GiroToken.fontFamilyBody;

  /// `--quantity-input-font-weight`
  static const FontWeight inputFontWeight = GiroToken.fontWeightBody;

  /// `--quantity-input-padding-inline`
  static const double inputPaddingInline = GiroToken.spaceInsetXs;

  /// `--quantity-input-font-size-sm`
  static const double inputFontSizeSm = GiroToken.fontSizeBodySm;

  /// `--quantity-input-font-size-lg`
  static const double inputFontSizeLg = GiroToken.fontSizeBodyMd;

  /// `--quantity-focus-outline-width`
  static const double focusOutlineWidth = GiroToken.borderWidthFocus;

  /// `--quantity-focus-outline-offset`
  static const double focusOutlineOffset = GiroToken.spaceInset2xs;

  /// `--quantity-focus-radius`
  static const double focusRadius = GiroToken.radiusXs;
}

/// Tokens do componente (`--radio-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroRadioSpec {
  const GiroRadioSpec(this.colors);

  factory GiroRadioSpec.of(BuildContext context) => GiroRadioSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--radio-border-default`
  Color get borderDefault => colors.borderStrong;

  /// `--radio-border-checked`
  Color get borderChecked => colors.borderBrand;

  /// `--radio-border-disabled`
  Color get borderDisabled => colors.interactivePrimaryDisabled;

  /// `--radio-indicator-background-default`
  Color get indicatorBackgroundDefault => colors.interactivePrimaryDefault;

  /// `--radio-indicator-background-disabled`
  Color get indicatorBackgroundDisabled => colors.interactivePrimaryDisabled;

  /// `--radio-wrapper-background-hover`
  Color get wrapperBackgroundHover => colors.surfaceSunken;

  /// `--radio-wrapper-background-pressed`
  Color get wrapperBackgroundPressed => colors.surfacePressed;

  /// `--radio-label-color-default`
  Color get labelColorDefault => colors.textPrimary;

  /// `--radio-label-color-disabled`
  Color get labelColorDisabled => colors.textDisabled;

  /// `--radio-gap`
  static const double gap = GiroToken.spaceGapXs;

  /// `--radio-radius`
  static const double radius = GiroToken.radiusMd;

  /// `--radio-border-width`
  static const double borderWidth = GiroToken.borderWidthMedium;

  /// `--radio-padding`
  static const double padding = GiroToken.spaceInsetXs;

  /// `--radio-indicator-radius`
  static const double indicatorRadius = GiroToken.radiusRound;

  /// `--radio-wrapper-radius`
  static const double wrapperRadius = GiroToken.radiusRound;

  /// `--radio-focus-outline-offset`
  static const double focusOutlineOffset = GiroToken.borderWidthMedium;

  /// `--radio-label-gap`
  static const double labelGap = GiroToken.spaceGapXs;

  /// `--radio-label-font-family`
  static const String labelFontFamily = GiroToken.fontFamilyBody;

  /// `--radio-label-font-size`
  static const double labelFontSize = GiroToken.fontSizeBodyMd;

  /// `--radio-label-font-weight`
  static const FontWeight labelFontWeight = GiroToken.fontWeightBody;
}

/// Tokens do componente (`--search-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroSearchSpec {
  const GiroSearchSpec(this.colors);

  factory GiroSearchSpec.of(BuildContext context) => GiroSearchSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--search-background`
  Color get background => colors.surfaceDefault;

  /// `--search-border-default`
  Color get borderDefault => colors.borderDefault;

  /// `--search-border-hover`
  Color get borderHover => colors.borderStrong;

  /// `--search-border-focus`
  Color get borderFocus => colors.borderBrand;

  /// `--search-border-disabled`
  Color get borderDisabled => colors.borderDisabled;

  /// `--search-color-default`
  Color get colorDefault => colors.textPrimary;

  /// `--search-color-placeholder`
  Color get colorPlaceholder => colors.textPlaceholder;

  /// `--search-color-disabled`
  Color get colorDisabled => colors.textDisabled;

  /// `--search-icon-color-default`
  Color get iconColorDefault => colors.iconBrand;

  /// `--search-icon-color-disabled`
  Color get iconColorDisabled => colors.iconDisabled;

  /// `--search-clear-background-hover`
  Color get clearBackgroundHover => colors.surfaceSunken;

  /// `--search-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--search-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightBody;

  /// `--search-font-size`
  static const double fontSize = GiroToken.fontSizeBodyMd;

  /// `--search-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--search-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--search-gap`
  static const double gap = GiroToken.spaceGapMd;

  /// `--search-border-width-default`
  static const double borderWidthDefault = GiroToken.borderWidthDefault;

  /// `--search-border-width-focus`
  static const double borderWidthFocus = GiroToken.borderWidthMedium;

  /// `--search-icon-size`
  static const double iconSize = GiroToken.sizeIconSm;

  /// `--search-icon-offset`
  static const double iconOffset = GiroToken.spaceInsetMd;

  /// `--search-clear-input-padding`
  static const double clearInputPadding = GiroToken.spaceInsetXl;

  /// `--search-clear-radius`
  static const double clearRadius = GiroToken.radiusRound;
}

/// Tokens do componente (`--select-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroSelectSpec {
  const GiroSelectSpec(this.colors);

  factory GiroSelectSpec.of(BuildContext context) => GiroSelectSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--select-scrollbar-thumb`
  Color get scrollbarThumb => colors.borderStrong;

  /// `--select-background`
  Color get background => colors.surfaceDefault;

  /// `--select-border-default`
  Color get borderDefault => colors.borderDefault;

  /// `--select-border-hover`
  Color get borderHover => colors.borderStrong;

  /// `--select-border-focus`
  Color get borderFocus => colors.borderBrand;

  /// `--select-border-error`
  Color get borderError => colors.borderAlert;

  /// `--select-border-disabled`
  Color get borderDisabled => colors.borderDisabled;

  /// `--select-color-default`
  Color get colorDefault => colors.textPrimary;

  /// `--select-color-placeholder`
  Color get colorPlaceholder => colors.textPlaceholder;

  /// `--select-color-disabled`
  Color get colorDisabled => colors.textDisabled;

  /// `--select-icon-color`
  Color get iconColor => colors.iconPrimary;

  /// `--select-icon-color-error`
  Color get iconColorError => colors.iconAlert;

  /// `--select-icon-color-disabled`
  Color get iconColorDisabled => colors.iconDisabled;

  /// `--select-item-background-hover`
  Color get itemBackgroundHover => colors.surfaceSunken;

  /// `--select-subtitle-color`
  Color get subtitleColor => colors.textSecondary;

  /// `--select-helper-color`
  Color get helperColor => colors.textPlaceholder;

  /// `--select-error-color`
  Color get errorColor => colors.textAlert;

  /// `--select-feedback-color`
  Color get feedbackColor => colors.textPlaceholder;

  /// `--select-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--select-font-size`
  static const double fontSize = GiroToken.fontSizeBodyMd;

  /// `--select-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightBody;

  /// `--select-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--select-border-width-default`
  static const double borderWidthDefault = GiroToken.borderWidthDefault;

  /// `--select-border-width-focus`
  static const double borderWidthFocus = GiroToken.borderWidthMedium;

  /// `--select-trigger-padding`
  static const double triggerPadding = GiroToken.spaceInsetMd;

  /// `--select-icon-offset`
  static const double iconOffset = GiroToken.spaceInsetMd;

  /// `--select-icon-gap`
  static const double iconGap = GiroToken.spaceGapMd;

  /// `--select-content-padding`
  static const double contentPadding = GiroToken.spaceInsetMd;

  /// `--select-item-spacing`
  static const double itemSpacing = GiroToken.spaceStackMd;

  /// `--select-item-gap`
  static const double itemGap = GiroToken.spaceGap2xs;

  /// `--select-item-text-gap`
  static const double itemTextGap = GiroToken.spaceGap2xs;

  /// `--select-item-padding-inline`
  static const double itemPaddingInline = GiroToken.spaceInsetMd;

  /// `--select-subtitle-font-size`
  static const double subtitleFontSize = GiroToken.fontSizeBodySm;

  /// `--select-helper-font-size`
  static const double helperFontSize = GiroToken.fontSizeLabelSm;

  /// `--select-helper-padding-top`
  static const double helperPaddingTop = GiroToken.spaceStackXs;

  /// `--select-feedback-padding-block`
  static const double feedbackPaddingBlock = GiroToken.spaceInsetSm;

  /// `--select-chevron-gap`
  static const double chevronGap = GiroToken.spaceGapXs;
}

/// Tokens do componente (`--switch-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroSwitchSpec {
  const GiroSwitchSpec(this.colors);

  factory GiroSwitchSpec.of(BuildContext context) => GiroSwitchSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--switch-border`
  Color get border => colors.borderDefault;

  /// `--switch-background-default`
  Color get backgroundDefault => colors.surfaceSubtle;

  /// `--switch-background-hover`
  Color get backgroundHover => colors.surfaceSunken;

  /// `--switch-background-disabled`
  Color get backgroundDisabled => colors.surfacePressed;

  /// `--switch-background-checked`
  Color get backgroundChecked => colors.interactivePrimaryDefault;

  /// `--switch-background-checked-hover`
  Color get backgroundCheckedHover => colors.interactivePrimaryHover;

  /// `--switch-background-checked-disabled`
  Color get backgroundCheckedDisabled => colors.interactivePrimaryDisabled;

  /// `--switch-thumb-background-default`
  Color get thumbBackgroundDefault => colors.borderStrong;

  /// `--switch-thumb-background-checked`
  Color get thumbBackgroundChecked => colors.iconOnBrand;

  /// `--switch-focus-outline-color`
  Color get focusOutlineColor => colors.focusRingDefault;

  /// `--switch-radius`
  static const double radius = GiroToken.radiusFull;

  /// `--switch-padding`
  static const double padding = GiroToken.spaceInset2xs;

  /// `--switch-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--switch-thumb-radius`
  static const double thumbRadius = GiroToken.radiusRound;

  /// `--switch-focus-outline-width`
  static const double focusOutlineWidth = GiroToken.borderWidthFocus;
}

/// Tokens do componente (`--table-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroTableSpec {
  const GiroTableSpec(this.colors);

  factory GiroTableSpec.of(BuildContext context) => GiroTableSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--table-scrollbar-thumb`
  Color get scrollbarThumb => colors.borderStrong;

  /// `--table-color`
  Color get color => colors.textPrimary;

  /// `--table-background`
  Color get background => colors.surfaceDefault;

  /// `--table-border`
  Color get border => colors.borderDefault;

  /// `--table-head-background`
  Color get headBackground => colors.surfaceSubtle;

  /// `--table-row-background-hover`
  Color get rowBackgroundHover => colors.surfaceSubtle;

  /// `--table-skeleton-base`
  Color get skeletonBase => colors.surfaceSunken;

  /// `--table-skeleton-highlight`
  Color get skeletonHighlight => colors.surfaceSubtle;

  /// `--table-sort-color-hover`
  Color get sortColorHover => colors.textBrand;

  /// `--table-bulk-clear-color`
  Color get bulkClearColor => colors.textAlert;

  /// `--table-bulk-clear-background-hover`
  Color get bulkClearBackgroundHover => colors.surfaceAlertSubtle;

  /// `--table-header-background`
  Color get headerBackground => colors.surfaceSubtle;

  /// `--table-pagination-background`
  Color get paginationBackground => colors.surfaceSubtle;

  /// `--table-pagination-select-background`
  Color get paginationSelectBackground => colors.surfaceSubtle;

  /// `--table-pagination-button-background-hover`
  Color get paginationButtonBackgroundHover => colors.surfaceSunken;

  /// `--table-pagination-button-color-disabled`
  Color get paginationButtonColorDisabled => colors.iconDisabled;

  /// `--table-empty-icon-background`
  Color get emptyIconBackground => colors.surfaceBrandSubtle;

  /// `--table-empty-icon-color`
  Color get emptyIconColor => colors.iconBrand;

  /// `--table-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--table-font-size`
  static const double fontSize = GiroToken.fontSizeBodyMd;

  /// `--table-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--table-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--table-head-font-weight`
  static const FontWeight headFontWeight = GiroToken.fontWeightLabelStrong;

  /// `--table-cell-padding-block`
  static const double cellPaddingBlock = GiroToken.spaceInsetXs;

  /// `--table-cell-padding-inline`
  static const double cellPaddingInline = GiroToken.spaceInsetMd;

  /// `--table-cell-content-gap`
  static const double cellContentGap = GiroToken.spaceGapXs;

  /// `--table-sort-gap`
  static const double sortGap = GiroToken.spaceGap2xs;

  /// `--table-bulk-gap`
  static const double bulkGap = GiroToken.spaceGapMd;

  /// `--table-bulk-margin-bottom`
  static const double bulkMarginBottom = GiroToken.spaceStackLg;

  /// `--table-bulk-info-gap`
  static const double bulkInfoGap = GiroToken.spaceGapSm;

  /// `--table-bulk-clear-padding`
  static const double bulkClearPadding = GiroToken.spaceInset2xs;

  /// `--table-bulk-buttons-gap`
  static const double bulkButtonsGap = GiroToken.spaceGapXs;

  /// `--table-bulk-label-font-size`
  static const double bulkLabelFontSize = GiroToken.fontSizeLabelLg;

  /// `--table-bulk-label-font-weight`
  static const FontWeight bulkLabelFontWeight = GiroToken.fontWeightLabelStrong;

  /// `--table-header-padding-block`
  static const double headerPaddingBlock = GiroToken.spaceInsetSm;

  /// `--table-header-padding-inline`
  static const double headerPaddingInline = GiroToken.spaceInsetLg;

  /// `--table-header-gap`
  static const double headerGap = GiroToken.spaceGapMd;

  /// `--table-filter-label-font-size`
  static const double filterLabelFontSize = GiroToken.fontSizeLabelLg;

  /// `--table-filter-label-font-weight`
  static const FontWeight filterLabelFontWeight = GiroToken.fontWeightLabel;

  /// `--table-pagination-font-size`
  static const double paginationFontSize = GiroToken.fontSizeLabelSm;

  /// `--table-pagination-gap`
  static const double paginationGap = GiroToken.spaceGapXs;

  /// `--table-pagination-padding-inline`
  static const double paginationPaddingInline = GiroToken.spaceInsetXs;

  /// `--table-pagination-info-offset`
  static const double paginationInfoOffset = GiroToken.spaceGapLg;

  /// `--table-pagination-controls-gap`
  static const double paginationControlsGap = GiroToken.spaceGapMd;

  /// `--table-pagination-controls-padding-end`
  static const double paginationControlsPaddingEnd = GiroToken.spaceInsetMd;

  /// `--table-pagination-select-padding-block`
  static const double paginationSelectPaddingBlock = GiroToken.spaceInset2xs;

  /// `--table-pagination-select-padding-inline`
  static const double paginationSelectPaddingInline = GiroToken.spaceInsetXs;

  /// `--table-pagination-button-radius`
  static const double paginationButtonRadius = GiroToken.radiusXs;

  /// `--table-empty-padding`
  static const double emptyPadding = GiroToken.spaceContainerLg;

  /// `--table-empty-icon-radius`
  static const double emptyIconRadius = GiroToken.radiusRound;

  /// `--table-empty-gap`
  static const double emptyGap = GiroToken.spaceGapXs;

  /// `--table-empty-title-margin`
  static const double emptyTitleMargin = GiroToken.spaceStackXl;

  /// `--table-empty-title-font-size`
  static const double emptyTitleFontSize = GiroToken.fontSizeTitleLg;

  /// `--table-empty-title-font-weight`
  static const FontWeight emptyTitleFontWeight = GiroToken.fontWeightTitleStrong;

  /// `--table-empty-caption-font-size`
  static const double emptyCaptionFontSize = GiroToken.fontSizeTitleMd;

  /// `--table-empty-caption-font-weight`
  static const FontWeight emptyCaptionFontWeight = GiroToken.fontWeightBody;
}

/// Tokens do componente (`--text-area-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroTextAreaSpec {
  const GiroTextAreaSpec(this.colors);

  factory GiroTextAreaSpec.of(BuildContext context) => GiroTextAreaSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--text-area-background`
  Color get background => colors.surfaceDefault;

  /// `--text-area-border-default`
  Color get borderDefault => colors.borderDefault;

  /// `--text-area-border-hover`
  Color get borderHover => colors.borderStrong;

  /// `--text-area-border-focus`
  Color get borderFocus => colors.borderBrand;

  /// `--text-area-border-error`
  Color get borderError => colors.borderAlert;

  /// `--text-area-border-disabled`
  Color get borderDisabled => colors.borderDisabled;

  /// `--text-area-color-default`
  Color get colorDefault => colors.textPrimary;

  /// `--text-area-color-placeholder`
  Color get colorPlaceholder => colors.textPlaceholder;

  /// `--text-area-color-disabled`
  Color get colorDisabled => colors.textDisabled;

  /// `--text-area-helper-color-default`
  Color get helperColorDefault => colors.textPlaceholder;

  /// `--text-area-helper-color-error`
  Color get helperColorError => colors.textAlert;

  /// `--text-area-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--text-area-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightBody;

  /// `--text-area-font-size`
  static const double fontSize = GiroToken.fontSizeBodyMd;

  /// `--text-area-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--text-area-padding-block`
  static const double paddingBlock = GiroToken.spaceInsetSm;

  /// `--text-area-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--text-area-border-width-default`
  static const double borderWidthDefault = GiroToken.borderWidthDefault;

  /// `--text-area-border-width-focus`
  static const double borderWidthFocus = GiroToken.borderWidthMedium;

  /// `--text-area-helper-font-size`
  static const double helperFontSize = GiroToken.fontSizeLabelSm;

  /// `--text-area-helper-padding-top`
  static const double helperPaddingTop = GiroToken.spaceStackXs;
}

/// Tokens do componente (`--text-field-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroTextFieldSpec {
  const GiroTextFieldSpec(this.colors);

  factory GiroTextFieldSpec.of(BuildContext context) => GiroTextFieldSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--text-field-background`
  Color get background => colors.surfaceDefault;

  /// `--text-field-border-default`
  Color get borderDefault => colors.borderDefault;

  /// `--text-field-border-hover`
  Color get borderHover => colors.borderStrong;

  /// `--text-field-border-focus`
  Color get borderFocus => colors.borderBrand;

  /// `--text-field-border-error`
  Color get borderError => colors.borderAlert;

  /// `--text-field-border-disabled`
  Color get borderDisabled => colors.borderDisabled;

  /// `--text-field-border-attached`
  Color get borderAttached => colors.borderSubtle;

  /// `--text-field-color-default`
  Color get colorDefault => colors.textPrimary;

  /// `--text-field-color-placeholder`
  Color get colorPlaceholder => colors.textPlaceholder;

  /// `--text-field-color-disabled`
  Color get colorDisabled => colors.textDisabled;

  /// `--text-field-icon-color-error`
  Color get iconColorError => colors.iconAlert;

  /// `--text-field-icon-color-disabled`
  Color get iconColorDisabled => colors.iconDisabled;

  /// `--text-field-clear-background-hover`
  Color get clearBackgroundHover => colors.surfaceSunken;

  /// `--text-field-helper-color-default`
  Color get helperColorDefault => colors.textPlaceholder;

  /// `--text-field-helper-color-attached`
  Color get helperColorAttached => colors.textPrimary;

  /// `--text-field-helper-color-error`
  Color get helperColorError => colors.textAlert;

  /// `--text-field-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--text-field-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightBody;

  /// `--text-field-font-size`
  static const double fontSize = GiroToken.fontSizeBodyMd;

  /// `--text-field-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--text-field-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--text-field-border-width-default`
  static const double borderWidthDefault = GiroToken.borderWidthDefault;

  /// `--text-field-border-width-focus`
  static const double borderWidthFocus = GiroToken.borderWidthMedium;

  /// `--text-field-icon-size`
  static const double iconSize = GiroToken.sizeIconSm;

  /// `--text-field-icon-offset`
  static const double iconOffset = GiroToken.spaceInsetMd;

  /// `--text-field-clear-radius`
  static const double clearRadius = GiroToken.radiusRound;

  /// `--text-field-helper-font-size`
  static const double helperFontSize = GiroToken.fontSizeLabelSm;

  /// `--text-field-helper-padding-top`
  static const double helperPaddingTop = GiroToken.spaceStackXs;
}

/// Tokens do componente (`--toast-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroToastSpec {
  const GiroToastSpec(this.colors);

  factory GiroToastSpec.of(BuildContext context) => GiroToastSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--toast-background`
  Color get background => colors.surfaceInverseSubtle;

  /// `--toast-color`
  Color get color => colors.textInverse;

  /// `--toast-close-color`
  Color get closeColor => colors.iconInverse;

  /// `--toast-icon-info`
  Color get iconInfo => colors.iconOnInverseBrand;

  /// `--toast-icon-success`
  Color get iconSuccess => colors.iconOnInverseSuccess;

  /// `--toast-icon-alert`
  Color get iconAlert => colors.iconOnInverseAlert;

  /// `--toast-viewport-gap`
  static const double viewportGap = GiroToken.spaceGapMd;

  /// `--toast-viewport-padding-lg`
  static const double viewportPaddingLg = GiroToken.spaceContainer2xl;

  /// `--toast-viewport-padding-md`
  static const double viewportPaddingMd = GiroToken.spaceContainerLg;

  /// `--toast-viewport-padding-sm`
  static const double viewportPaddingSm = GiroToken.spaceContainerSm;

  /// `--toast-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--toast-min-height`
  static const double minHeight = GiroToken.sizeComponentXl;

  /// `--toast-padding-block`
  static const double paddingBlock = GiroToken.spaceInsetXs;

  /// `--toast-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--toast-title-font-family`
  static const String titleFontFamily = GiroToken.fontFamilyBody;

  /// `--toast-title-font-size`
  static const double titleFontSize = GiroToken.fontSizeBodyMd;

  /// `--toast-title-font-weight`
  static const FontWeight titleFontWeight = GiroToken.fontWeightBody;

  /// `--toast-title-gap`
  static const double titleGap = GiroToken.spaceGapLg;

  /// `--toast-icon-gap`
  static const double iconGap = GiroToken.spaceGapMd;
}

/// Tokens do componente (`--toggle-button-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroToggleButtonSpec {
  const GiroToggleButtonSpec(this.colors);

  factory GiroToggleButtonSpec.of(BuildContext context) => GiroToggleButtonSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--toggle-button-off-background-default`
  Color get offBackgroundDefault => colors.surfaceDefault;

  /// `--toggle-button-off-background-hover`
  Color get offBackgroundHover => colors.surfaceSunken;

  /// `--toggle-button-off-background-pressed`
  Color get offBackgroundPressed => colors.surfacePressed;

  /// `--toggle-button-off-background-disabled`
  Color get offBackgroundDisabled => colors.surfaceDefault;

  /// `--toggle-button-off-color-default`
  Color get offColorDefault => colors.textBrand;

  /// `--toggle-button-off-color-disabled`
  Color get offColorDisabled => colors.textDisabled;

  /// `--toggle-button-off-border-default`
  Color get offBorderDefault => colors.borderDefault;

  /// `--toggle-button-off-border-disabled`
  Color get offBorderDisabled => colors.borderSubtle;

  /// `--toggle-button-on-background-default`
  Color get onBackgroundDefault => colors.interactivePrimaryDefault;

  /// `--toggle-button-on-background-hover`
  Color get onBackgroundHover => colors.interactivePrimaryHover;

  /// `--toggle-button-on-background-pressed`
  Color get onBackgroundPressed => colors.interactivePrimaryPressed;

  /// `--toggle-button-on-background-disabled`
  Color get onBackgroundDisabled => colors.surfaceSubtle;

  /// `--toggle-button-on-color-default`
  Color get onColorDefault => colors.textOnBrand;

  /// `--toggle-button-on-border-default`
  Color get onBorderDefault => colors.borderStrong;

  /// `--toggle-button-on-border-hover`
  Color get onBorderHover => colors.borderStrong;

  /// `--toggle-button-on-border-pressed`
  Color get onBorderPressed => colors.borderStrong;

  /// `--toggle-button-focus-outline-color`
  Color get focusOutlineColor => colors.borderDefault;

  /// `--toggle-button-off-border-width`
  static const double offBorderWidth = GiroToken.borderWidthDefault;

  /// `--toggle-button-focus-outline-width`
  static const double focusOutlineWidth = GiroToken.borderWidthStrong;

  /// `--toggle-button-focus-outline-offset`
  static const double focusOutlineOffset = GiroToken.borderWidthMedium;

  /// `--toggle-button-gap`
  static const double gap = GiroToken.spaceGapXs;

  /// `--toggle-button-radius`
  static const double radius = GiroToken.radiusSm;

  /// `--toggle-button-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--toggle-button-font-size`
  static const double fontSize = GiroToken.fontSizeLabelMd;

  /// `--toggle-button-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightLabel;

  /// `--toggle-button-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--toggle-button-icon-size`
  static const double iconSize = GiroToken.sizeIconSm;

  /// `--toggle-button-lg-height`
  static const double lgHeight = GiroToken.sizeComponentLg;

  /// `--toggle-button-lg-padding-inline-with-icon`
  static const double lgPaddingInlineWithIcon = GiroToken.spaceInsetMd;

  /// `--toggle-button-sm-height`
  static const double smHeight = GiroToken.sizeComponentMd;

  /// `--toggle-button-sm-padding-inline-with-icon`
  static const double smPaddingInlineWithIcon = GiroToken.spaceInsetXs;
}

/// Tokens do componente (`--tooltip-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroTooltipSpec {
  const GiroTooltipSpec(this.colors);

  factory GiroTooltipSpec.of(BuildContext context) => GiroTooltipSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--tooltip-background`
  Color get background => colors.surfaceInverseSubtle;

  /// `--tooltip-color`
  Color get color => colors.textInverse;

  /// `--tooltip-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--tooltip-font-size`
  static const double fontSize = GiroToken.fontSizeBodySm;

  /// `--tooltip-padding-block`
  static const double paddingBlock = GiroToken.spaceInsetSm;

  /// `--tooltip-padding-inline`
  static const double paddingInline = GiroToken.spaceInsetMd;

  /// `--tooltip-radius`
  static const double radius = GiroToken.radiusSm;
}

/// Tokens do componente (`--verification-code-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroVerificationCodeSpec {
  const GiroVerificationCodeSpec(this.colors);

  factory GiroVerificationCodeSpec.of(BuildContext context) => GiroVerificationCodeSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--verification-code-input-caret-color`
  Color get inputCaretColor => colors.textBrand;

  /// `--verification-code-input-border-default`
  Color get inputBorderDefault => colors.borderDefault;

  /// `--verification-code-input-border-hover`
  Color get inputBorderHover => colors.borderStrong;

  /// `--verification-code-input-border-focus`
  Color get inputBorderFocus => colors.borderBrand;

  /// `--verification-code-input-border-error`
  Color get inputBorderError => colors.borderAlert;

  /// `--verification-code-input-border-disabled`
  Color get inputBorderDisabled => colors.borderDisabled;

  /// `--verification-code-input-color-disabled`
  Color get inputColorDisabled => colors.textDisabled;

  /// `--verification-code-error-color`
  Color get errorColor => colors.textAlert;

  /// `--verification-code-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--verification-code-gap`
  static const double gap = GiroToken.spaceGapXs;

  /// `--verification-code-input-radius`
  static const double inputRadius = GiroToken.radiusSm;

  /// `--verification-code-input-font-size`
  static const double inputFontSize = GiroToken.fontSizeBodyMd;

  /// `--verification-code-input-border-width-default`
  static const double inputBorderWidthDefault = GiroToken.borderWidthDefault;

  /// `--verification-code-input-border-width-focus`
  static const double inputBorderWidthFocus = GiroToken.borderWidthMedium;

  /// `--verification-code-error-margin-top`
  static const double errorMarginTop = GiroToken.spaceStackXs;

  /// `--verification-code-error-font-size`
  static const double errorFontSize = GiroToken.fontSizeLabelSm;

  /// `--verification-code-error-font-weight`
  static const FontWeight errorFontWeight = GiroToken.fontWeightBody;
}

/// Tokens do componente (`--virtual-keyboard-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroVirtualKeyboardSpec {
  const GiroVirtualKeyboardSpec(this.colors);

  factory GiroVirtualKeyboardSpec.of(BuildContext context) => GiroVirtualKeyboardSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--virtual-keyboard-background`
  Color get background => colors.surfaceDefault;

  /// `--virtual-keyboard-border`
  Color get border => colors.borderDefault;

  /// `--virtual-keyboard-fixed-border`
  Color get fixedBorder => colors.borderSubtle;

  /// `--virtual-keyboard-key-background`
  Color get keyBackground => colors.surfaceSunken;

  /// `--virtual-keyboard-action-background`
  Color get actionBackground => colors.interactivePrimaryDefault;

  /// `--virtual-keyboard-action-color`
  Color get actionColor => colors.textOnBrand;

  /// `--virtual-keyboard-popup-background`
  Color get popupBackground => colors.surfaceSunken;

  /// `--virtual-keyboard-popup-border`
  Color get popupBorder => colors.borderStrong;

  /// `--virtual-keyboard-option-background-hover`
  Color get optionBackgroundHover => colors.surfaceSubtle;

  /// `--virtual-keyboard-option-focus-outline-color`
  Color get optionFocusOutlineColor => colors.focusRingDefault;

  /// `--virtual-keyboard-font-family`
  static const String fontFamily = GiroToken.fontFamilyBody;

  /// `--virtual-keyboard-font-weight`
  static const FontWeight fontWeight = GiroToken.fontWeightLabel;

  /// `--virtual-keyboard-padding`
  static const double padding = GiroToken.spaceInset2xs;

  /// `--virtual-keyboard-border-width`
  static const double borderWidth = GiroToken.borderWidthDefault;

  /// `--virtual-keyboard-fixed-radius`
  static const double fixedRadius = GiroToken.radiusMd;

  /// `--virtual-keyboard-field-padding`
  static const double fieldPadding = GiroToken.spaceInsetXs;

  /// `--virtual-keyboard-key-radius`
  static const double keyRadius = GiroToken.radiusSm;

  /// `--virtual-keyboard-key-radius-compact`
  static const double keyRadiusCompact = GiroToken.radiusXs;

  /// `--virtual-keyboard-key-margin`
  static const double keyMargin = GiroToken.spaceGap2xs;

  /// `--virtual-keyboard-key-gap`
  static const double keyGap = GiroToken.spaceGap2xs;

  /// `--virtual-keyboard-popup-radius`
  static const double popupRadius = GiroToken.radiusSm;

  /// `--virtual-keyboard-popup-padding`
  static const double popupPadding = GiroToken.spaceInset2xs;

  /// `--virtual-keyboard-popup-gap`
  static const double popupGap = GiroToken.spaceGap2xs;

  /// `--virtual-keyboard-option-padding-inline`
  static const double optionPaddingInline = GiroToken.spaceInsetXs;

  /// `--virtual-keyboard-option-padding-inline-compact`
  static const double optionPaddingInlineCompact = GiroToken.spaceInset2xs;

  /// `--virtual-keyboard-option-radius`
  static const double optionRadius = GiroToken.radiusSm;

  /// `--virtual-keyboard-option-focus-outline-width`
  static const double optionFocusOutlineWidth = GiroToken.borderWidthFocus;
}

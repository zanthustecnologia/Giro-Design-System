// Gerado por packages/tokens/scripts/build-dart.mjs, a partir de packages/tokens/src.
// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.

import 'package:flutter/material.dart';

import 'giro_tokens.dart';

/// Tokens do componente (`--app-bar-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroAppBarSpec {
  const GiroAppBarSpec(this.colors);

  factory GiroAppBarSpec.of(BuildContext context) => GiroAppBarSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--app-bar-background`
  Color get background => colors.surfaceDefault;

  /// `--app-bar-border`
  Color get border => colors.borderSubtle;

  /// `--app-bar-icon-color`
  Color get iconColor => colors.iconPrimary;

  /// `--app-bar-title-color`
  Color get titleColor => colors.textPrimary;

  /// `--app-bar-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--app-bar-height`
  static const double height = GiroTokens.sizeComponent2xl;

  /// `--app-bar-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--app-bar-title-font-size`
  static const double titleFontSize = GiroTokens.fontSizeTitleMd;

  /// `--app-bar-title-font-weight`
  static const FontWeight titleFontWeight = GiroTokens.fontWeightTitleStrong;
}

/// Tokens do componente (`--autocomplete-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroAutocompleteSpec {
  const GiroAutocompleteSpec(this.colors);

  factory GiroAutocompleteSpec.of(BuildContext context) => GiroAutocompleteSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--autocomplete-list-max-height`
  static const double listMaxHeight = 200.0;

  /// `--autocomplete-offset`
  static const double offset = GiroTokens.spaceGap2xs;
}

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
  static const double radius = GiroTokens.radiusRound;

  /// `--avatar-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightLabel;

  /// `--avatar-sm-size`
  static const double smSize = GiroTokens.sizeComponentSm;

  /// `--avatar-sm-font-size`
  static const double smFontSize = GiroTokens.fontSizeLabelSm;

  /// `--avatar-sm-icon-size`
  static const double smIconSize = GiroTokens.sizeIconSm;

  /// `--avatar-lg-size`
  static const double lgSize = GiroTokens.sizeComponentLg;

  /// `--avatar-lg-font-size`
  static const double lgFontSize = GiroTokens.fontSizeBodyLg;

  /// `--avatar-lg-icon-size`
  static const double lgIconSize = GiroTokens.sizeIconLg;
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
  static const double borderWidth = GiroTokens.borderWidthMedium;

  /// `--badge-radius`
  static const double radius = GiroTokens.radiusFull;

  /// `--badge-font-size`
  static const double fontSize = GiroTokens.fontSizeLabelSm;

  /// `--badge-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightLabel;

  /// `--badge-padding-inline`
  static const double paddingInline = GiroTokens.spaceInset2xs;

  /// `--badge-size`
  static const double size = 20.0;

  /// `--badge-dot-size`
  static const double dotSize = 8.0;

  /// `--badge-status-gap`
  static const double statusGap = GiroTokens.spaceGapXs;
}

/// Tokens do componente (`--bottom-sheet-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroBottomSheetSpec {
  const GiroBottomSheetSpec(this.colors);

  factory GiroBottomSheetSpec.of(BuildContext context) => GiroBottomSheetSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--bottom-sheet-overlay`
  Color get overlay => colors.scrim;

  /// `--bottom-sheet-background`
  Color get background => colors.surfaceDefault;

  /// `--bottom-sheet-handle-color`
  Color get handleColor => colors.borderStrong;

  /// `--bottom-sheet-title-color`
  Color get titleColor => colors.textPrimary;

  /// `--bottom-sheet-content-color`
  Color get contentColor => colors.textPrimary;

  /// `--bottom-sheet-radius`
  static const double radius = GiroTokens.radiusLg;

  /// `--bottom-sheet-padding`
  static const double padding = GiroTokens.spaceInsetMd;

  /// `--bottom-sheet-max-height`
  static const double maxHeight = 0.9;

  /// `--bottom-sheet-header-gap`
  static const double headerGap = GiroTokens.spaceGapXs;

  /// `--bottom-sheet-title-font-size`
  static const double titleFontSize = GiroTokens.fontSizeTitleLg;

  /// `--bottom-sheet-title-font-weight`
  static const FontWeight titleFontWeight = GiroTokens.fontWeightTitleStrong;

  /// `--bottom-sheet-content-font-size`
  static const double contentFontSize = GiroTokens.fontSizeBodyMd;

  /// `--bottom-sheet-content-font-weight`
  static const FontWeight contentFontWeight = GiroTokens.fontWeightBody;

  /// `--bottom-sheet-footer-gap`
  static const double footerGap = GiroTokens.spaceGapMd;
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
  static const double outlinedBorderWidth = GiroTokens.borderWidthDefault;

  /// `--button-ghost-lg-padding-inline`
  static const double ghostLgPaddingInline = GiroTokens.spaceInsetSm;

  /// `--button-ghost-sm-padding-inline`
  static const double ghostSmPaddingInline = GiroTokens.spaceInsetXs;

  /// `--button-ghost-sm-padding-inline-icon`
  static const double ghostSmPaddingInlineIcon = GiroTokens.spaceInset2xs;

  /// `--button-text-lg-padding-inline`
  static const double textLgPaddingInline = GiroTokens.spaceInset2xs;

  /// `--button-text-sm-padding-inline`
  static const double textSmPaddingInline = GiroTokens.spaceInset2xs;

  /// `--button-text-sm-padding-inline-icon`
  static const double textSmPaddingInlineIcon = GiroTokens.spaceInset2xs;

  /// `--button-focus-outline-width`
  static const double focusOutlineWidth = GiroTokens.borderWidthStrong;

  /// `--button-focus-outline-offset`
  static const double focusOutlineOffset = GiroTokens.borderWidthMedium;

  /// `--button-gap`
  static const double gap = GiroTokens.spaceGapXs;

  /// `--button-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--button-font-size`
  static const double fontSize = GiroTokens.fontSizeLabelMd;

  /// `--button-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightLabel;

  /// `--button-icon-size`
  static const double iconSize = GiroTokens.sizeIconSm;

  /// `--button-lg-height`
  static const double lgHeight = GiroTokens.sizeComponentLg;

  /// `--button-lg-padding-inline`
  static const double lgPaddingInline = GiroTokens.spaceInsetLg;

  /// `--button-lg-min-width`
  static const double lgMinWidth = 92.0;

  /// `--button-lg-padding-inline-icon`
  static const double lgPaddingInlineIcon = GiroTokens.spaceInsetMd;

  /// `--button-lg-icon-size`
  static const double lgIconSize = GiroTokens.sizeComponentLg;

  /// `--button-sm-height`
  static const double smHeight = GiroTokens.sizeComponentMd;

  /// `--button-sm-padding-inline`
  static const double smPaddingInline = GiroTokens.spaceInsetMd;

  /// `--button-sm-min-width`
  static const double smMinWidth = 76.0;

  /// `--button-sm-padding-inline-icon`
  static const double smPaddingInlineIcon = GiroTokens.spaceInsetXs;

  /// `--button-sm-icon-size`
  static const double smIconSize = GiroTokens.sizeComponentMd;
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
  static const double radius = GiroTokens.radiusSm;

  /// `--calendar-padding`
  static const double padding = GiroTokens.spaceInsetLg;

  /// `--calendar-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightBody;

  /// `--calendar-weekday-font-weight`
  static const FontWeight weekdayFontWeight = GiroTokens.fontWeightLabel;

  /// `--calendar-weekday-font-size`
  static const double weekdayFontSize = GiroTokens.fontSizeLabelSm;

  /// `--calendar-day-size`
  static const double daySize = GiroTokens.sizeComponentMd;

  /// `--calendar-day-radius`
  static const double dayRadius = GiroTokens.radiusRound;

  /// `--calendar-day-border-width`
  static const double dayBorderWidth = GiroTokens.borderWidthMedium;

  /// `--calendar-day-font-size`
  static const double dayFontSize = GiroTokens.fontSizeLabelSm;

  /// `--calendar-caption-font-size`
  static const double captionFontSize = GiroTokens.fontSizeLabelLg;

  /// `--calendar-nav-size`
  static const double navSize = GiroTokens.sizeIconSm;

  /// `--calendar-cell-radius`
  static const double cellRadius = GiroTokens.radiusFull;

  /// `--calendar-cell-font-size`
  static const double cellFontSize = GiroTokens.fontSizeLabelMd;

  /// `--calendar-gap-xs`
  static const double gapXs = GiroTokens.spaceGap2xs;

  /// `--calendar-gap-sm`
  static const double gapSm = GiroTokens.spaceGapXs;

  /// `--calendar-gap-md`
  static const double gapMd = GiroTokens.spaceGapMd;

  /// `--calendar-gap-lg`
  static const double gapLg = GiroTokens.spaceGapLg;

  /// `--calendar-gap-xl`
  static const double gapXl = GiroTokens.spaceGapXl;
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
  static const double radius = GiroTokens.radiusSm;

  /// `--callout-min-height`
  static const double minHeight = GiroTokens.sizeComponentXl;

  /// `--callout-min-height-with-title`
  static const double minHeightWithTitle = 84.0;

  /// `--callout-padding`
  static const double padding = GiroTokens.spaceInsetMd;

  /// `--callout-gap`
  static const double gap = GiroTokens.spaceGapXs;

  /// `--callout-icon-size`
  static const double iconSize = GiroTokens.sizeIconLg;

  /// `--callout-icon-gap`
  static const double iconGap = GiroTokens.spaceGapMd;

  /// `--callout-title-font-size`
  static const double titleFontSize = GiroTokens.fontSizeTitleSm;

  /// `--callout-title-font-weight`
  static const FontWeight titleFontWeight = GiroTokens.fontWeightTitleStrong;

  /// `--callout-text-font-size`
  static const double textFontSize = GiroTokens.fontSizeBodyMd;

  /// `--callout-text-font-weight`
  static const FontWeight textFontWeight = GiroTokens.fontWeightBody;

  /// `--callout-dismiss-radius`
  static const double dismissRadius = GiroTokens.radiusXs;

  /// `--callout-focus-outline-width`
  static const double focusOutlineWidth = GiroTokens.borderWidthFocus;
}

/// Tokens do componente (`--card-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroCardSpec {
  const GiroCardSpec(this.colors);

  factory GiroCardSpec.of(BuildContext context) => GiroCardSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--card-background-default`
  Color get backgroundDefault => colors.surfaceDefault;

  /// `--card-background-filled`
  Color get backgroundFilled => colors.surfaceSunken;

  /// `--card-border-default`
  Color get borderDefault => colors.borderDefault;

  /// `--card-border-hover`
  Color get borderHover => colors.borderBrand;

  /// `--card-padding`
  static const double padding = GiroTokens.spaceContainerSm;

  /// `--card-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--card-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;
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
  static const double gap = GiroTokens.spaceGapXs;

  /// `--checkbox-radius`
  static const double radius = GiroTokens.radiusXs;

  /// `--checkbox-border-width`
  static const double borderWidth = GiroTokens.borderWidthMedium;

  /// `--checkbox-icon-size`
  static const double iconSize = GiroTokens.sizeIconXs;

  /// `--checkbox-wrapper-size`
  static const double wrapperSize = 40.0;

  /// `--checkbox-wrapper-radius`
  static const double wrapperRadius = GiroTokens.radiusRound;

  /// `--checkbox-label-font-size`
  static const double labelFontSize = GiroTokens.fontSizeBodyMd;

  /// `--checkbox-label-font-weight`
  static const FontWeight labelFontWeight = GiroTokens.fontWeightBody;

  /// `--checkbox-label-line-height`
  static const double labelLineHeight = GiroTokens.fontLineHeightBodyMd;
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
  static const double paddingBlock = GiroTokens.spaceInsetXs;

  /// `--chips-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--chips-radius`
  static const double radius = GiroTokens.radiusFull;

  /// `--chips-font-size`
  static const double fontSize = GiroTokens.fontSizeLabelMd;

  /// `--chips-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightLabel;

  /// `--chips-icon-size`
  static const double iconSize = GiroTokens.sizeIconSm;

  /// `--chips-icon-padding-inline`
  static const double iconPaddingInline = GiroTokens.spaceInsetXs;
}

/// Tokens do componente (`--container-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroContainerSpec {
  const GiroContainerSpec(this.colors);

  factory GiroContainerSpec.of(BuildContext context) => GiroContainerSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--container-padding-sm`
  static const double paddingSm = GiroTokens.spaceContainerSm;

  /// `--container-padding-md`
  static const double paddingMd = GiroTokens.spaceContainerLg;

  /// `--container-padding-lg`
  static const double paddingLg = GiroTokens.spaceContainer2xl;
}

/// Tokens do componente (`--date-picker-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroDatePickerSpec {
  const GiroDatePickerSpec(this.colors);

  factory GiroDatePickerSpec.of(BuildContext context) => GiroDatePickerSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--date-picker-margin-bottom`
  static const double marginBottom = GiroTokens.spaceStackXs;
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

  /// `--dialog-width`
  static const double width = 400.0;

  /// `--dialog-width-compact`
  static const double widthCompact = 312.0;

  /// `--dialog-padding`
  static const double padding = GiroTokens.spaceContainerMd;

  /// `--dialog-radius`
  static const double radius = GiroTokens.radiusLg;

  /// `--dialog-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--dialog-gap`
  static const double gap = GiroTokens.spaceGapMd;

  /// `--dialog-title-margin-bottom`
  static const double titleMarginBottom = GiroTokens.spaceStackMd;

  /// `--dialog-title-font-size`
  static const double titleFontSize = GiroTokens.fontSizeTitleMd;

  /// `--dialog-title-font-weight`
  static const FontWeight titleFontWeight = GiroTokens.fontWeightTitleStrong;

  /// `--dialog-description-margin-bottom`
  static const double descriptionMarginBottom = GiroTokens.spaceStackXl;

  /// `--dialog-description-font-size`
  static const double descriptionFontSize = GiroTokens.fontSizeBodyMd;

  /// `--dialog-description-font-weight`
  static const FontWeight descriptionFontWeight = GiroTokens.fontWeightBody;
}

/// Tokens do componente (`--divider-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroDividerSpec {
  const GiroDividerSpec(this.colors);

  factory GiroDividerSpec.of(BuildContext context) => GiroDividerSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--divider-color`
  Color get color => colors.borderSubtle;

  /// `--divider-thickness`
  static const double thickness = GiroTokens.borderWidthDefault;

  /// `--divider-space`
  static const double space = GiroTokens.spaceStackMd;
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
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--drawer-padding`
  static const double padding = GiroTokens.spaceContainerMd;

  /// `--drawer-width`
  static const double width = 400.0;

  /// `--drawer-header-gap`
  static const double headerGap = GiroTokens.spaceGapXs;

  /// `--drawer-title-font-size`
  static const double titleFontSize = GiroTokens.fontSizeTitleLg;

  /// `--drawer-title-font-weight`
  static const FontWeight titleFontWeight = GiroTokens.fontWeightTitleStrong;

  /// `--drawer-content-font-size`
  static const double contentFontSize = GiroTokens.fontSizeBodyMd;

  /// `--drawer-content-font-weight`
  static const FontWeight contentFontWeight = GiroTokens.fontWeightBody;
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

  /// `--file-upload-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--file-upload-gap`
  static const double gap = GiroTokens.spaceGapXs;

  /// `--file-upload-padding-block`
  static const double paddingBlock = GiroTokens.spaceInsetLg;

  /// `--file-upload-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--file-upload-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--file-upload-min-height`
  static const double minHeight = 120.0;

  /// `--file-upload-dragging-opacity`
  static const double draggingOpacity = 0.08;

  /// `--file-upload-disabled-opacity`
  static const double disabledOpacity = 0.5;

  /// `--file-upload-focus-outline-width`
  static const double focusOutlineWidth = GiroTokens.borderWidthFocus;

  /// `--file-upload-focus-outline-offset`
  static const double focusOutlineOffset = GiroTokens.borderWidthMedium;

  /// `--file-upload-icon-size`
  static const double iconSize = GiroTokens.sizeIconLg;

  /// `--file-upload-icon-padding`
  static const double iconPadding = GiroTokens.spaceInsetSm;

  /// `--file-upload-icon-gap`
  static const double iconGap = GiroTokens.spaceGapSm;

  /// `--file-upload-text-font-size`
  static const double textFontSize = GiroTokens.fontSizeLabelMd;

  /// `--file-upload-text-font-weight`
  static const FontWeight textFontWeight = GiroTokens.fontWeightLabel;

  /// `--file-upload-alert-icon-padding`
  static const double alertIconPadding = GiroTokens.spaceInsetXs;

  /// `--file-upload-thumb-size`
  static const double thumbSize = 75.0;

  /// `--file-upload-thumb-padding`
  static const double thumbPadding = GiroTokens.spaceInsetXs;

  /// `--file-upload-thumb-name-font-size`
  static const double thumbNameFontSize = GiroTokens.fontSizeLabelSm;

  /// `--file-upload-thumb-name-font-weight`
  static const FontWeight thumbNameFontWeight = GiroTokens.fontWeightBody;

  /// `--file-upload-remove-size`
  static const double removeSize = 20.0;

  /// `--file-upload-remove-icon-size`
  static const double removeIconSize = 12.0;

  /// `--file-upload-remove-offset`
  static const double removeOffset = GiroTokens.spaceInsetXs;

  /// `--file-upload-remove-padding`
  static const double removePadding = GiroTokens.spaceInset2xs;

  /// `--file-upload-helper-font-size`
  static const double helperFontSize = GiroTokens.fontSizeLabelSm;

  /// `--file-upload-helper-font-weight`
  static const FontWeight helperFontWeight = GiroTokens.fontWeightBody;

  /// `--file-upload-helper-padding-top`
  static const double helperPaddingTop = GiroTokens.spaceStackXs;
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
  static const double radius = GiroTokens.radiusSm;

  /// `--filter-padding`
  static const double padding = GiroTokens.spaceInsetMd;

  /// `--filter-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--filter-search-padding`
  static const double searchPadding = GiroTokens.spaceInsetXs;

  /// `--filter-search-padding-top`
  static const double searchPaddingTop = GiroTokens.spaceInsetMd;

  /// `--filter-list-gap`
  static const double listGap = GiroTokens.spaceGapXs;

  /// `--filter-item-height`
  static const double itemHeight = GiroTokens.sizeComponentLg;

  /// `--filter-item-icon-size`
  static const double itemIconSize = GiroTokens.sizeIconSm;

  /// `--filter-item-disabled-opacity`
  static const double itemDisabledOpacity = 0.5;

  /// `--filter-item-gap`
  static const double itemGap = GiroTokens.spaceGapXs;

  /// `--filter-item-padding-inline`
  static const double itemPaddingInline = GiroTokens.spaceInsetXs;

  /// `--filter-item-font-size`
  static const double itemFontSize = GiroTokens.fontSizeBodyMd;

  /// `--filter-item-font-weight`
  static const FontWeight itemFontWeight = GiroTokens.fontWeightBody;

  /// `--filter-focus-outline-width`
  static const double focusOutlineWidth = GiroTokens.borderWidthFocus;

  /// `--filter-feedback-font-size`
  static const double feedbackFontSize = GiroTokens.fontSizeBodySm;

  /// `--filter-feedback-padding-block`
  static const double feedbackPaddingBlock = GiroTokens.spaceInsetSm;

  /// `--filter-body-gap`
  static const double bodyGap = GiroTokens.spaceGapLg;

  /// `--filter-sheet-max-height`
  static const double sheetMaxHeight = GiroBottomSheetSpec.maxHeight;

  /// `--filter-footer-gap`
  static const double footerGap = GiroTokens.spaceGapMd;

  /// `--filter-footer-padding-block`
  static const double footerPaddingBlock = GiroTokens.spaceInsetMd;

  /// `--filter-footer-padding-inline`
  static const double footerPaddingInline = GiroTokens.spaceInsetLg;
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
  static const double gap = GiroTokens.spaceGap2xs;

  /// `--label-margin-bottom`
  static const double marginBottom = GiroTokens.spaceStack2xs;

  /// `--label-font-size`
  static const double fontSize = GiroTokens.fontSizeBodySm;

  /// `--label-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightBody;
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

  /// `--list-item-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightBody;

  /// `--list-item-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--list-item-height`
  static const double height = GiroTokens.sizeComponentLg;

  /// `--list-item-spacing`
  static const double spacing = GiroTokens.spaceStackMd;

  /// `--list-item-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--list-item-checkbox-padding-start`
  static const double checkboxPaddingStart = GiroTokens.spaceInsetXs;

  /// `--list-item-gap`
  static const double gap = GiroTokens.spaceGapXs;

  /// `--list-item-text-gap`
  static const double textGap = GiroTokens.spaceGap2xs;

  /// `--list-item-title-font-size`
  static const double titleFontSize = GiroTokens.fontSizeBodyMd;

  /// `--list-item-subtext-font-size`
  static const double subtextFontSize = GiroTokens.fontSizeBodySm;

  /// `--list-item-children-indent`
  static const double childrenIndent = GiroTokens.spaceInsetMd;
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
  static const double radius = GiroTokens.radiusSm;

  /// `--menu-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--menu-gap`
  static const double gap = GiroTokens.spaceGapMd;

  /// `--menu-padding`
  static const double padding = GiroTokens.spaceInsetMd;

  /// `--menu-min-width`
  static const double minWidth = 200.0;

  /// `--menu-scrollbar-radius`
  static const double scrollbarRadius = GiroTokens.radiusFull;

  /// `--menu-item-height`
  static const double itemHeight = GiroTokens.sizeComponentLg;

  /// `--menu-item-font-size`
  static const double itemFontSize = GiroTokens.fontSizeBodyMd;

  /// `--menu-item-font-weight`
  static const FontWeight itemFontWeight = GiroTokens.fontWeightBody;

  /// `--menu-item-gap`
  static const double itemGap = GiroTokens.spaceGapXs;

  /// `--menu-item-text-gap`
  static const double itemTextGap = GiroTokens.spaceGap2xs;

  /// `--menu-item-padding-inline`
  static const double itemPaddingInline = GiroTokens.spaceInsetMd;

  /// `--menu-subtext-font-size`
  static const double subtextFontSize = GiroTokens.fontSizeBodySm;

  /// `--menu-feedback-padding-block`
  static const double feedbackPaddingBlock = GiroTokens.spaceInsetSm;

  /// `--menu-search-margin`
  static const double searchMargin = GiroTokens.spaceStackXs;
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
  static const double radius = GiroTokens.radiusLg;

  /// `--modal-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--modal-gutter`
  static const double gutter = GiroTokens.spaceContainerLg;

  /// `--modal-padding`
  static const double padding = GiroTokens.spaceContainerMd;

  /// `--modal-header-gap`
  static const double headerGap = GiroTokens.spaceGapXs;

  /// `--modal-title-font-size`
  static const double titleFontSize = GiroTokens.fontSizeTitleMd;

  /// `--modal-title-font-weight`
  static const FontWeight titleFontWeight = GiroTokens.fontWeightTitleStrong;

  /// `--modal-body-padding-block`
  static const double bodyPaddingBlock = GiroTokens.spaceContainerSm;

  /// `--modal-body-font-size`
  static const double bodyFontSize = GiroTokens.fontSizeBodyMd;

  /// `--modal-body-font-weight`
  static const FontWeight bodyFontWeight = GiroTokens.fontWeightBody;
}

/// Tokens do componente (`--navigation-bar-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroNavigationBarSpec {
  const GiroNavigationBarSpec(this.colors);

  factory GiroNavigationBarSpec.of(BuildContext context) => GiroNavigationBarSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--navigation-bar-background`
  Color get background => colors.surfaceSubtle;

  /// `--navigation-bar-indicator-background`
  Color get indicatorBackground => colors.surfaceBrandSubtle;

  /// `--navigation-bar-icon-color`
  Color get iconColor => colors.iconSecondary;

  /// `--navigation-bar-icon-color-selected`
  Color get iconColorSelected => colors.iconBrand;

  /// `--navigation-bar-icon-color-disabled`
  Color get iconColorDisabled => colors.iconDisabled;

  /// `--navigation-bar-label-color`
  Color get labelColor => colors.textSecondary;

  /// `--navigation-bar-label-color-selected`
  Color get labelColorSelected => colors.textBrand;

  /// `--navigation-bar-label-color-disabled`
  Color get labelColorDisabled => colors.textDisabled;

  /// `--navigation-bar-height`
  static const double height = 64.0;

  /// `--navigation-bar-indicator-radius`
  static const double indicatorRadius = GiroTokens.radiusFull;

  /// `--navigation-bar-icon-size`
  static const double iconSize = GiroTokens.sizeIconLg;

  /// `--navigation-bar-label-font-size`
  static const double labelFontSize = GiroTokens.fontSizeLabelSm;

  /// `--navigation-bar-label-font-weight`
  static const FontWeight labelFontWeight = GiroTokens.fontWeightLabel;
}

/// Tokens do componente (`--navigation-drawer-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroNavigationDrawerSpec {
  const GiroNavigationDrawerSpec(this.colors);

  factory GiroNavigationDrawerSpec.of(BuildContext context) => GiroNavigationDrawerSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--navigation-drawer-indicator-background`
  Color get indicatorBackground => colors.surfaceBrandSubtle;

  /// `--navigation-drawer-icon-color`
  Color get iconColor => colors.iconSecondary;

  /// `--navigation-drawer-icon-color-selected`
  Color get iconColorSelected => colors.iconBrand;

  /// `--navigation-drawer-icon-color-disabled`
  Color get iconColorDisabled => colors.iconDisabled;

  /// `--navigation-drawer-label-color`
  Color get labelColor => colors.textPrimary;

  /// `--navigation-drawer-label-color-selected`
  Color get labelColorSelected => colors.textBrand;

  /// `--navigation-drawer-label-color-disabled`
  Color get labelColorDisabled => colors.textDisabled;

  /// `--navigation-drawer-width`
  static const double width = 320.0;

  /// `--navigation-drawer-item-height`
  static const double itemHeight = GiroTokens.sizeComponentXl;

  /// `--navigation-drawer-indicator-radius`
  static const double indicatorRadius = GiroTokens.radiusFull;

  /// `--navigation-drawer-icon-size`
  static const double iconSize = GiroTokens.sizeIconLg;

  /// `--navigation-drawer-label-font-size`
  static const double labelFontSize = GiroTokens.fontSizeLabelLg;

  /// `--navigation-drawer-label-font-weight`
  static const FontWeight labelFontWeight = GiroTokens.fontWeightLabel;
}

/// Tokens do componente (`--navigation-rail-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroNavigationRailSpec {
  const GiroNavigationRailSpec(this.colors);

  factory GiroNavigationRailSpec.of(BuildContext context) => GiroNavigationRailSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--navigation-rail-background`
  Color get background => colors.surfaceDefault;

  /// `--navigation-rail-indicator-background`
  Color get indicatorBackground => colors.surfaceBrandSubtle;

  /// `--navigation-rail-icon-color`
  Color get iconColor => colors.iconSecondary;

  /// `--navigation-rail-icon-color-selected`
  Color get iconColorSelected => colors.iconBrand;

  /// `--navigation-rail-label-color`
  Color get labelColor => colors.textSecondary;

  /// `--navigation-rail-label-color-selected`
  Color get labelColorSelected => colors.textBrand;

  /// `--navigation-rail-min-width`
  static const double minWidth = 80.0;

  /// `--navigation-rail-indicator-radius`
  static const double indicatorRadius = GiroTokens.radiusFull;

  /// `--navigation-rail-icon-size`
  static const double iconSize = GiroTokens.sizeIconLg;

  /// `--navigation-rail-label-font-size`
  static const double labelFontSize = GiroTokens.fontSizeLabelSm;

  /// `--navigation-rail-label-font-weight`
  static const FontWeight labelFontWeight = GiroTokens.fontWeightLabel;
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
  static const double radius = GiroTokens.radiusSm;

  /// `--popover-close-radius`
  static const double closeRadius = GiroTokens.radiusRound;
}

/// Tokens do componente (`--progress-indicator-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroProgressIndicatorSpec {
  const GiroProgressIndicatorSpec(this.colors);

  factory GiroProgressIndicatorSpec.of(BuildContext context) => GiroProgressIndicatorSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--progress-indicator-color`
  Color get color => colors.interactivePrimaryDefault;

  /// `--progress-indicator-track-color`
  Color get trackColor => colors.borderSubtle;

  /// `--progress-indicator-radius`
  static const double radius = GiroTokens.radiusFull;

  /// `--progress-indicator-linear-height`
  static const double linearHeight = GiroTokens.borderWidthStrong;

  /// `--progress-indicator-circular-size`
  static const double circularSize = GiroTokens.sizeComponentMd;

  /// `--progress-indicator-circular-stroke-width`
  static const double circularStrokeWidth = GiroTokens.borderWidthStrong;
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
  static const double gapSm = GiroTokens.spaceGap2xs;

  /// `--quantity-gap-lg`
  static const double gapLg = GiroTokens.spaceGapXs;

  /// `--quantity-input-font-weight`
  static const FontWeight inputFontWeight = GiroTokens.fontWeightBody;

  /// `--quantity-input-padding-inline`
  static const double inputPaddingInline = GiroTokens.spaceInsetXs;

  /// `--quantity-input-font-size-sm`
  static const double inputFontSizeSm = GiroTokens.fontSizeBodySm;

  /// `--quantity-input-font-size-lg`
  static const double inputFontSizeLg = GiroTokens.fontSizeBodyMd;

  /// `--quantity-disabled-opacity`
  static const double disabledOpacity = 0.6;

  /// `--quantity-focus-outline-width`
  static const double focusOutlineWidth = GiroTokens.borderWidthFocus;

  /// `--quantity-focus-outline-offset`
  static const double focusOutlineOffset = GiroTokens.spaceInset2xs;

  /// `--quantity-focus-radius`
  static const double focusRadius = GiroTokens.radiusXs;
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
  static const double gap = GiroTokens.spaceGapXs;

  /// `--radio-radius`
  static const double radius = GiroTokens.radiusMd;

  /// `--radio-border-width`
  static const double borderWidth = GiroTokens.borderWidthMedium;

  /// `--radio-padding`
  static const double padding = GiroTokens.spaceInsetXs;

  /// `--radio-indicator-radius`
  static const double indicatorRadius = GiroTokens.radiusRound;

  /// `--radio-wrapper-size`
  static const double wrapperSize = 40.0;

  /// `--radio-wrapper-radius`
  static const double wrapperRadius = GiroTokens.radiusRound;

  /// `--radio-focus-outline-offset`
  static const double focusOutlineOffset = GiroTokens.borderWidthMedium;

  /// `--radio-label-gap`
  static const double labelGap = GiroTokens.spaceGapXs;

  /// `--radio-label-font-size`
  static const double labelFontSize = GiroTokens.fontSizeBodyMd;

  /// `--radio-label-font-weight`
  static const FontWeight labelFontWeight = GiroTokens.fontWeightBody;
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

  /// `--search-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightBody;

  /// `--search-font-size`
  static const double fontSize = GiroTokens.fontSizeBodyMd;

  /// `--search-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--search-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--search-gap`
  static const double gap = GiroTokens.spaceGapMd;

  /// `--search-height`
  static const double height = GiroTokens.sizeComponentLg;

  /// `--search-border-width-default`
  static const double borderWidthDefault = GiroTokens.borderWidthDefault;

  /// `--search-border-width-focus`
  static const double borderWidthFocus = GiroTokens.borderWidthMedium;

  /// `--search-icon-size`
  static const double iconSize = GiroTokens.sizeIconSm;

  /// `--search-icon-offset`
  static const double iconOffset = GiroTokens.spaceInsetMd;

  /// `--search-clear-input-padding`
  static const double clearInputPadding = GiroTokens.spaceInsetXl;

  /// `--search-clear-size`
  static const double clearSize = 30.0;

  /// `--search-clear-radius`
  static const double clearRadius = GiroTokens.radiusRound;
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

  /// `--select-font-size`
  static const double fontSize = GiroTokens.fontSizeBodyMd;

  /// `--select-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightBody;

  /// `--select-height`
  static const double height = GiroTokens.sizeComponentLg;

  /// `--select-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--select-border-width-default`
  static const double borderWidthDefault = GiroTokens.borderWidthDefault;

  /// `--select-border-width-focus`
  static const double borderWidthFocus = GiroTokens.borderWidthMedium;

  /// `--select-trigger-padding`
  static const double triggerPadding = GiroTokens.spaceInsetMd;

  /// `--select-icon-offset`
  static const double iconOffset = GiroTokens.spaceInsetMd;

  /// `--select-icon-gap`
  static const double iconGap = GiroTokens.spaceGapMd;

  /// `--select-content-padding`
  static const double contentPadding = GiroTokens.spaceInsetMd;

  /// `--select-item-spacing`
  static const double itemSpacing = GiroTokens.spaceStackMd;

  /// `--select-item-gap`
  static const double itemGap = GiroTokens.spaceGap2xs;

  /// `--select-item-text-gap`
  static const double itemTextGap = GiroTokens.spaceGap2xs;

  /// `--select-item-padding-inline`
  static const double itemPaddingInline = GiroTokens.spaceInsetMd;

  /// `--select-subtitle-font-size`
  static const double subtitleFontSize = GiroTokens.fontSizeBodySm;

  /// `--select-helper-font-size`
  static const double helperFontSize = GiroTokens.fontSizeLabelSm;

  /// `--select-helper-padding-top`
  static const double helperPaddingTop = GiroTokens.spaceStackXs;

  /// `--select-feedback-padding-block`
  static const double feedbackPaddingBlock = GiroTokens.spaceInsetSm;

  /// `--select-chevron-gap`
  static const double chevronGap = GiroTokens.spaceGapXs;
}

/// Tokens do componente (`--slider-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroSliderSpec {
  const GiroSliderSpec(this.colors);

  factory GiroSliderSpec.of(BuildContext context) => GiroSliderSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--slider-track-color-active`
  Color get trackColorActive => colors.interactivePrimaryDefault;

  /// `--slider-track-color`
  Color get trackColor => colors.borderSubtle;

  /// `--slider-track-color-active-disabled`
  Color get trackColorActiveDisabled => colors.surfaceBrandSubtle;

  /// `--slider-track-color-disabled`
  Color get trackColorDisabled => colors.borderSubtle;

  /// `--slider-thumb-color`
  Color get thumbColor => colors.interactivePrimaryDefault;

  /// `--slider-thumb-color-disabled`
  Color get thumbColorDisabled => colors.iconDisabled;

  /// `--slider-halo-color`
  Color get haloColor => colors.surfaceBrandSubtle;

  /// `--slider-tick-color-active`
  Color get tickColorActive => colors.iconOnBrand;

  /// `--slider-tick-color`
  Color get tickColor => colors.borderStrong;

  /// `--slider-value-indicator-background`
  Color get valueIndicatorBackground => colors.surfaceInverseSubtle;

  /// `--slider-value-indicator-color`
  Color get valueIndicatorColor => colors.textInverse;

  /// `--slider-track-height`
  static const double trackHeight = GiroTokens.borderWidthStrong;

  /// `--slider-thumb-size`
  static const double thumbSize = GiroTokens.sizeIconMd;

  /// `--slider-halo-size`
  static const double haloSize = GiroTokens.sizeComponentLg;

  /// `--slider-value-indicator-font-size`
  static const double valueIndicatorFontSize = GiroTokens.fontSizeBodySm;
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
  Color get backgroundCheckedDisabled => colors.surfaceBrandSubtle;

  /// `--switch-thumb-background-default`
  Color get thumbBackgroundDefault => colors.borderStrong;

  /// `--switch-thumb-background-checked`
  Color get thumbBackgroundChecked => colors.iconOnBrand;

  /// `--switch-focus-outline-color`
  Color get focusOutlineColor => colors.focusRingDefault;

  /// `--switch-radius`
  static const double radius = GiroTokens.radiusFull;

  /// `--switch-padding`
  static const double padding = GiroTokens.spaceInset2xs;

  /// `--switch-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--switch-thumb-radius`
  static const double thumbRadius = GiroTokens.radiusRound;

  /// `--switch-focus-outline-width`
  static const double focusOutlineWidth = GiroTokens.borderWidthFocus;
}

/// Tokens do componente (`--tab-bar-*`). As cores vêm do [GiroColorScheme]
/// do tema; as medidas são constantes.
class GiroTabBarSpec {
  const GiroTabBarSpec(this.colors);

  factory GiroTabBarSpec.of(BuildContext context) => GiroTabBarSpec(GiroColorScheme.of(context));

  final GiroColorScheme colors;

  /// `--tab-bar-divider-color`
  Color get dividerColor => colors.borderSubtle;

  /// `--tab-bar-indicator-color`
  Color get indicatorColor => colors.interactivePrimaryDefault;

  /// `--tab-bar-label-color`
  Color get labelColor => colors.textSecondary;

  /// `--tab-bar-label-color-selected`
  Color get labelColorSelected => colors.textBrand;

  /// `--tab-bar-background-hover`
  Color get backgroundHover => colors.surfaceSubtle;

  /// `--tab-bar-background-pressed`
  Color get backgroundPressed => colors.surfaceSunken;

  /// `--tab-bar-height`
  static const double height = GiroTokens.sizeComponentXl;

  /// `--tab-bar-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--tab-bar-divider-width`
  static const double dividerWidth = GiroTokens.borderWidthDefault;

  /// `--tab-bar-indicator-width`
  static const double indicatorWidth = GiroTokens.borderWidthMedium;

  /// `--tab-bar-label-font-size`
  static const double labelFontSize = GiroTokens.fontSizeLabelMd;

  /// `--tab-bar-label-font-weight`
  static const FontWeight labelFontWeight = GiroTokens.fontWeightLabel;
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

  /// `--table-font-size`
  static const double fontSize = GiroTokens.fontSizeBodyMd;

  /// `--table-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--table-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--table-head-height`
  static const double headHeight = GiroTokens.sizeComponentLg;

  /// `--table-head-font-weight`
  static const FontWeight headFontWeight = GiroTokens.fontWeightLabelStrong;

  /// `--table-cell-padding-block`
  static const double cellPaddingBlock = GiroTokens.spaceInsetXs;

  /// `--table-cell-padding-inline`
  static const double cellPaddingInline = GiroTokens.spaceInsetMd;

  /// `--table-cell-content-gap`
  static const double cellContentGap = GiroTokens.spaceGapXs;

  /// `--table-row-height`
  static const double rowHeight = GiroTokens.sizeComponentLg;

  /// `--table-sort-gap`
  static const double sortGap = GiroTokens.spaceGap2xs;

  /// `--table-bulk-gap`
  static const double bulkGap = GiroTokens.spaceGapMd;

  /// `--table-bulk-margin-bottom`
  static const double bulkMarginBottom = GiroTokens.spaceStackLg;

  /// `--table-bulk-info-gap`
  static const double bulkInfoGap = GiroTokens.spaceGapSm;

  /// `--table-bulk-clear-padding`
  static const double bulkClearPadding = GiroTokens.spaceInset2xs;

  /// `--table-bulk-buttons-gap`
  static const double bulkButtonsGap = GiroTokens.spaceGapXs;

  /// `--table-bulk-label-font-size`
  static const double bulkLabelFontSize = GiroTokens.fontSizeLabelLg;

  /// `--table-bulk-label-font-weight`
  static const FontWeight bulkLabelFontWeight = GiroTokens.fontWeightLabelStrong;

  /// `--table-header-padding-block`
  static const double headerPaddingBlock = GiroTokens.spaceInsetSm;

  /// `--table-header-padding-inline`
  static const double headerPaddingInline = GiroTokens.spaceInsetLg;

  /// `--table-header-gap`
  static const double headerGap = GiroTokens.spaceGapMd;

  /// `--table-filter-label-font-size`
  static const double filterLabelFontSize = GiroTokens.fontSizeLabelLg;

  /// `--table-filter-label-font-weight`
  static const FontWeight filterLabelFontWeight = GiroTokens.fontWeightLabel;

  /// `--table-pagination-height`
  static const double paginationHeight = GiroTokens.sizeComponentLg;

  /// `--table-pagination-font-size`
  static const double paginationFontSize = GiroTokens.fontSizeLabelSm;

  /// `--table-pagination-gap`
  static const double paginationGap = GiroTokens.spaceGapXs;

  /// `--table-pagination-padding-inline`
  static const double paginationPaddingInline = GiroTokens.spaceInsetXs;

  /// `--table-pagination-info-offset`
  static const double paginationInfoOffset = GiroTokens.spaceGapLg;

  /// `--table-pagination-controls-gap`
  static const double paginationControlsGap = GiroTokens.spaceGapMd;

  /// `--table-pagination-controls-padding-end`
  static const double paginationControlsPaddingEnd = GiroTokens.spaceInsetMd;

  /// `--table-pagination-select-padding-block`
  static const double paginationSelectPaddingBlock = GiroTokens.spaceInset2xs;

  /// `--table-pagination-select-padding-inline`
  static const double paginationSelectPaddingInline = GiroTokens.spaceInsetXs;

  /// `--table-pagination-button-radius`
  static const double paginationButtonRadius = GiroTokens.radiusXs;

  /// `--table-empty-padding`
  static const double emptyPadding = GiroTokens.spaceContainerLg;

  /// `--table-empty-icon-radius`
  static const double emptyIconRadius = GiroTokens.radiusRound;

  /// `--table-empty-gap`
  static const double emptyGap = GiroTokens.spaceGapXs;

  /// `--table-empty-title-margin`
  static const double emptyTitleMargin = GiroTokens.spaceStackXl;

  /// `--table-empty-title-font-size`
  static const double emptyTitleFontSize = GiroTokens.fontSizeTitleLg;

  /// `--table-empty-title-font-weight`
  static const FontWeight emptyTitleFontWeight = GiroTokens.fontWeightTitleStrong;

  /// `--table-empty-caption-font-size`
  static const double emptyCaptionFontSize = GiroTokens.fontSizeTitleMd;

  /// `--table-empty-caption-font-weight`
  static const FontWeight emptyCaptionFontWeight = GiroTokens.fontWeightBody;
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

  /// `--text-area-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightBody;

  /// `--text-area-font-size`
  static const double fontSize = GiroTokens.fontSizeBodyMd;

  /// `--text-area-line-height`
  static const double lineHeight = 1.5;

  /// `--text-area-min-height`
  static const double minHeight = 70.0;

  /// `--text-area-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--text-area-padding-block`
  static const double paddingBlock = GiroTokens.spaceInsetSm;

  /// `--text-area-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--text-area-border-width-default`
  static const double borderWidthDefault = GiroTokens.borderWidthDefault;

  /// `--text-area-border-width-focus`
  static const double borderWidthFocus = GiroTokens.borderWidthMedium;

  /// `--text-area-helper-font-size`
  static const double helperFontSize = GiroTokens.fontSizeLabelSm;

  /// `--text-area-helper-padding-top`
  static const double helperPaddingTop = GiroTokens.spaceStackXs;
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

  /// `--text-field-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightBody;

  /// `--text-field-font-size`
  static const double fontSize = GiroTokens.fontSizeBodyMd;

  /// `--text-field-height`
  static const double height = GiroTokens.sizeComponentLg;

  /// `--text-field-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--text-field-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--text-field-border-width-default`
  static const double borderWidthDefault = GiroTokens.borderWidthDefault;

  /// `--text-field-border-width-focus`
  static const double borderWidthFocus = GiroTokens.borderWidthMedium;

  /// `--text-field-icon-size`
  static const double iconSize = GiroTokens.sizeIconSm;

  /// `--text-field-icon-offset`
  static const double iconOffset = GiroTokens.spaceInsetMd;

  /// `--text-field-clear-radius`
  static const double clearRadius = GiroTokens.radiusRound;

  /// `--text-field-helper-font-size`
  static const double helperFontSize = GiroTokens.fontSizeLabelSm;

  /// `--text-field-helper-padding-top`
  static const double helperPaddingTop = GiroTokens.spaceStackXs;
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
  static const double viewportGap = GiroTokens.spaceGapMd;

  /// `--toast-viewport-padding-lg`
  static const double viewportPaddingLg = GiroTokens.spaceContainer2xl;

  /// `--toast-viewport-padding-md`
  static const double viewportPaddingMd = GiroTokens.spaceContainerLg;

  /// `--toast-viewport-padding-sm`
  static const double viewportPaddingSm = GiroTokens.spaceContainerSm;

  /// `--toast-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--toast-min-height`
  static const double minHeight = GiroTokens.sizeComponentXl;

  /// `--toast-padding-block`
  static const double paddingBlock = GiroTokens.spaceInsetXs;

  /// `--toast-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--toast-title-font-size`
  static const double titleFontSize = GiroTokens.fontSizeBodyMd;

  /// `--toast-title-font-weight`
  static const FontWeight titleFontWeight = GiroTokens.fontWeightBody;

  /// `--toast-title-gap`
  static const double titleGap = GiroTokens.spaceGapLg;

  /// `--toast-icon-gap`
  static const double iconGap = GiroTokens.spaceGapMd;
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
  static const double offBorderWidth = GiroTokens.borderWidthDefault;

  /// `--toggle-button-focus-outline-width`
  static const double focusOutlineWidth = GiroTokens.borderWidthStrong;

  /// `--toggle-button-focus-outline-offset`
  static const double focusOutlineOffset = GiroTokens.borderWidthMedium;

  /// `--toggle-button-gap`
  static const double gap = GiroTokens.spaceGapXs;

  /// `--toggle-button-radius`
  static const double radius = GiroTokens.radiusSm;

  /// `--toggle-button-font-size`
  static const double fontSize = GiroTokens.fontSizeLabelMd;

  /// `--toggle-button-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightLabel;

  /// `--toggle-button-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--toggle-button-icon-size`
  static const double iconSize = GiroTokens.sizeIconSm;

  /// `--toggle-button-lg-height`
  static const double lgHeight = GiroTokens.sizeComponentLg;

  /// `--toggle-button-lg-padding-inline-with-icon`
  static const double lgPaddingInlineWithIcon = GiroTokens.spaceInsetMd;

  /// `--toggle-button-sm-height`
  static const double smHeight = GiroTokens.sizeComponentMd;

  /// `--toggle-button-sm-padding-inline-with-icon`
  static const double smPaddingInlineWithIcon = GiroTokens.spaceInsetXs;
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

  /// `--tooltip-font-size`
  static const double fontSize = GiroTokens.fontSizeBodySm;

  /// `--tooltip-padding-block`
  static const double paddingBlock = GiroTokens.spaceInsetSm;

  /// `--tooltip-padding-inline`
  static const double paddingInline = GiroTokens.spaceInsetMd;

  /// `--tooltip-radius`
  static const double radius = GiroTokens.radiusSm;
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

  /// `--verification-code-gap`
  static const double gap = GiroTokens.spaceGapXs;

  /// `--verification-code-input-width`
  static const double inputWidth = 40.0;

  /// `--verification-code-input-height`
  static const double inputHeight = GiroTokens.sizeComponentLg;

  /// `--verification-code-input-radius`
  static const double inputRadius = GiroTokens.radiusSm;

  /// `--verification-code-input-font-size`
  static const double inputFontSize = GiroTokens.fontSizeBodyMd;

  /// `--verification-code-input-border-width-default`
  static const double inputBorderWidthDefault = GiroTokens.borderWidthDefault;

  /// `--verification-code-input-border-width-focus`
  static const double inputBorderWidthFocus = GiroTokens.borderWidthMedium;

  /// `--verification-code-error-margin-top`
  static const double errorMarginTop = GiroTokens.spaceStackXs;

  /// `--verification-code-error-font-size`
  static const double errorFontSize = GiroTokens.fontSizeLabelSm;

  /// `--verification-code-error-font-weight`
  static const FontWeight errorFontWeight = GiroTokens.fontWeightBody;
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

  /// `--virtual-keyboard-font-weight`
  static const FontWeight fontWeight = GiroTokens.fontWeightLabel;

  /// `--virtual-keyboard-padding`
  static const double padding = GiroTokens.spaceInset2xs;

  /// `--virtual-keyboard-border-width`
  static const double borderWidth = GiroTokens.borderWidthDefault;

  /// `--virtual-keyboard-fixed-radius`
  static const double fixedRadius = GiroTokens.radiusMd;

  /// `--virtual-keyboard-field-padding`
  static const double fieldPadding = GiroTokens.spaceInsetXs;

  /// `--virtual-keyboard-key-radius`
  static const double keyRadius = GiroTokens.radiusSm;

  /// `--virtual-keyboard-key-radius-compact`
  static const double keyRadiusCompact = GiroTokens.radiusXs;

  /// `--virtual-keyboard-key-margin`
  static const double keyMargin = GiroTokens.spaceGap2xs;

  /// `--virtual-keyboard-key-gap`
  static const double keyGap = GiroTokens.spaceGap2xs;

  /// `--virtual-keyboard-popup-radius`
  static const double popupRadius = GiroTokens.radiusSm;

  /// `--virtual-keyboard-popup-padding`
  static const double popupPadding = GiroTokens.spaceInset2xs;

  /// `--virtual-keyboard-popup-gap`
  static const double popupGap = GiroTokens.spaceGap2xs;

  /// `--virtual-keyboard-option-padding-inline`
  static const double optionPaddingInline = GiroTokens.spaceInsetXs;

  /// `--virtual-keyboard-option-padding-inline-compact`
  static const double optionPaddingInlineCompact = GiroTokens.spaceInset2xs;

  /// `--virtual-keyboard-option-radius`
  static const double optionRadius = GiroTokens.radiusSm;

  /// `--virtual-keyboard-option-focus-outline-width`
  static const double optionFocusOutlineWidth = GiroTokens.borderWidthFocus;
}

import 'package:flutter/material.dart';
import '../../src/legacy_tokens.dart';

class GiroSelectTokens {
  GiroSelectTokens._();

  // Dimensions
  static const double height = 44.0;
  static const double borderRadius = GiroLegacyTokens.borderRadius8;
  static const double borderWidth = 1.0;

  // Spacing
  static const double paddingHorizontal = GiroLegacyTokens.spacing16;
  static const double labelGap = GiroLegacyTokens.spacing4;

  // BottomSheet
  static const double itemHeight = 44.0;
  static const double itemSpacing = GiroLegacyTokens.spacing16;
  static const double itemIconSize = 20.0;
  static const double itemIconGap = GiroLegacyTokens.spacing8;
  static const double sheetPaddingHorizontal = GiroLegacyTokens.spacing16;
  static const double sheetPaddingTop = 0.0;
  static const double sheetPaddingBottom = GiroLegacyTokens.spacing16;
  static const double titleFontSize = GiroLegacyTokens.fontSize16;
  static const FontWeight titleFontWeight = FontWeight.w600;
  static const double titleGap = GiroLegacyTokens.spacing8;

  // Sub-text
  static const double subTextFontSize = GiroLegacyTokens.fontSize14;
  static const double errorTextGap = GiroLegacyTokens.spacing4;
  static const double helperTextGap = GiroLegacyTokens.spacing8;

  // Suffix icon
  static const double suffixIconSize = 16.0;
  static const double suffixIconPaddingRight = GiroLegacyTokens.spacing16;

  // Typography
  static const String fontFamily = GiroLegacyTokens.fontFamilyPrimary;
  static const double labelFontSize = GiroLegacyTokens.fontSize12;
  static const double inputFontSize = GiroLegacyTokens.fontSize16;
  static const FontWeight labelFontWeight = FontWeight.w400;

  // Colors
  static const Color labelColor = GiroLegacyTokens.colorNeutralLowDefault;
  static const Color inputColor = GiroLegacyTokens.colorNeutralLowDefault;
  static const Color placeholderColor = GiroLegacyTokens.colorNeutralLowMedium;
  static const Color helperTextColor = GiroLegacyTokens.colorNeutralLowMedium;
  static const Color requiredAsteriskColor = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color backgroundColor = GiroLegacyTokens.colorNeutralHighDefault;

  // Borders
  static const Color borderColorDefault = GiroLegacyTokens.colorNeutralHighDark;
  static const Color borderColorFocus = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color borderColorError = GiroLegacyTokens.colorFeedbackAlertDefault;

  // BottomSheet item
  static const Color itemSelectedColor = GiroLegacyTokens.colorBrandPrimaryLight;
  static const Color itemSelectedTextColor = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color itemTextColor = GiroLegacyTokens.colorNeutralLowDefault;
}

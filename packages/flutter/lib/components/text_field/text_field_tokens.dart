import 'package:flutter/material.dart';
import '../../src/legacy_tokens.dart';

class GiroTextFieldTokens {
  GiroTextFieldTokens._();

  // Dimensions
  static const double height = 44.0;
  static const double borderRadius = GiroLegacyTokens.borderRadius8;
  static const double borderWidth = 1.0; // GiroLegacyTokens.borderWidth1 is int
  
  // Spacing
  static const double paddingHorizontal = GiroLegacyTokens.spacing16;
  static const double labelGap = GiroLegacyTokens.spacing4;

  // Typography
  static const String fontFamily = GiroLegacyTokens.fontFamilyPrimary;
  static const double labelFontSize = GiroLegacyTokens.fontSize12;
  static const double inputFontSize = GiroLegacyTokens.fontSize16;
  static const FontWeight labelFontWeight = FontWeight.w400; // Regular

  // Colors
  static const Color labelColor = GiroLegacyTokens.colorNeutralLowDefault;
  static const Color inputColor = GiroLegacyTokens.colorNeutralLowDefault;
  static const Color placeholderColor = GiroLegacyTokens.colorNeutralLowMedium; // Gray 500/600 approx
  static const Color helperTextColor = GiroLegacyTokens.colorNeutralLowMedium;
  static const Color requiredAsteriskColor = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color backgroundColor = GiroLegacyTokens.colorNeutralHighDefault; // White

  // Borders
  static const Color borderColorDefault = GiroLegacyTokens.colorNeutralHighDark;
  static const Color borderColorFocus = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color borderColorError = GiroLegacyTokens.colorFeedbackAlertDefault;
}

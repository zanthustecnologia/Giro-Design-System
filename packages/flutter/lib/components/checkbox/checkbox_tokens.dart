import 'package:flutter/material.dart';
import '../../src/legacy_tokens.dart';

class GiroCheckboxTokens {
  GiroCheckboxTokens._();

  // Box dimensions
  static const double boxSize = 18.0;

  // Touch area (wrapperCheckbox in React = 40x40)
  static const double touchSize = 40.0;
  static const double splashRadius = 20.0;

  // Border
  static const double borderWidth = 2.0;
  static const double borderRadius = GiroLegacyTokens.borderRadius4;

  // Typography (label)
  static const String fontFamily = GiroLegacyTokens.fontFamilyPrimary;
  static const double fontSize = GiroLegacyTokens.fontSize16;
  static const FontWeight fontWeight = FontWeight.w400;

  // Colors — box
  static const Color boxBorderColor = GiroLegacyTokens.colorNeutralLowDark;
  static const Color checkedFillColor = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color checkedBorderColor = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color checkColor = GiroLegacyTokens.colorNeutralHighDefault;

  // Colors — disabled
  static const Color disabledBorderColor = GiroLegacyTokens.colorNeutralLowLight;
  static const Color disabledCheckedFillColor = GiroLegacyTokens.colorNeutralLowLight;

  // Colors — label
  static const Color labelColor = GiroLegacyTokens.colorNeutralLowDefault;
  static const Color labelDisabledColor = GiroLegacyTokens.colorNeutralLowLight;

  // Colors — overlay (touch area)
  static const Color overlayHoverColor = GiroLegacyTokens.colorNeutralHighMedium;
  static const Color overlayPressColor = GiroLegacyTokens.colorNeutralHighDark;
  static const Color overlayFocusColor = GiroLegacyTokens.colorNeutralHighDark;

  // Gap between checkbox and label
  static const double labelGap = GiroLegacyTokens.spacing8;
}

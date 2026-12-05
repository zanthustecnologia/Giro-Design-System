import 'package:flutter/material.dart';
import '../../src/legacy_tokens.dart';

class GiroRadioTokens {
  GiroRadioTokens._();

  // Box dimensions (item in React = 20x20)
  static const double boxSize = 20.0;

  // Touch area (itemWrapper in React = 40x40)
  static const double touchSize = 40.0;
  static const double splashRadius = 20.0;

  // Border
  static const double borderWidth = 2.0;

  // Colors — circle border
  static const Color borderColor = GiroLegacyTokens.colorNeutralLowDark;
  static const Color checkedBorderColor = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color disabledBorderColor = GiroLegacyTokens.colorNeutralLowLight;

  // Colors — fill dot (indicator)
  static const Color fillColor = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color disabledFillColor = GiroLegacyTokens.colorNeutralLowLight;

  // Colors — label
  static const Color labelColor = GiroLegacyTokens.colorNeutralLowDefault;
  static const Color labelDisabledColor = GiroLegacyTokens.colorNeutralLowLight;

  // Colors — overlay (touch area)
  static const Color overlayHoverColor = GiroLegacyTokens.colorNeutralHighMedium;
  static const Color overlayPressColor = GiroLegacyTokens.colorNeutralHighDark;
  static const Color overlayFocusColor = GiroLegacyTokens.colorNeutralHighDark;

  // Gap between radio and label
  static const double labelGap = GiroLegacyTokens.spacing8;

  // Typography (label)
  static const String fontFamily = GiroLegacyTokens.fontFamilyPrimary;
  static const double fontSize = GiroLegacyTokens.fontSize16;
  static const FontWeight fontWeight = FontWeight.w400;
}

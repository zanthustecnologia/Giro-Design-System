import 'package:flutter/material.dart';
import '../../src/legacy_tokens.dart';

class GiroChipTokens {
  GiroChipTokens._();

  // Shape
  static const double radius = GiroLegacyTokens.borderRadiusPill;

  // Spacing — paddingY = 6.0 targets 30px chip height (6*2 + ~18 label)
  static const double paddingX = GiroLegacyTokens.spacing16;
  static const double paddingY = 6.0;

  // Typography
  static const String fontFamily = GiroLegacyTokens.fontFamilyPrimary;
  static const double fontSize = GiroLegacyTokens.fontSize14;
  static const FontWeight fontWeight = FontWeight.w500;

  // Icon
  static const double iconSize = 16.0;
  static const double iconGap = GiroLegacyTokens.spacing8;
  static const Color iconColor = GiroLegacyTokens.colorNeutralLowDefault;

  // Border — none (matches React, no border)
  // Colors — default/neutral
  static const Color backgroundColor = GiroLegacyTokens.colorNeutralHighMedium;
  static const Color labelColor = GiroLegacyTokens.colorNeutralLowDefault;

  // Colors — selected (brand)
  static const Color selectedColor = GiroLegacyTokens.colorBrandPrimaryLight;
  static const Color selectedLabelColor = GiroLegacyTokens.colorBrandPrimaryDark;
  static const Color checkmarkColor = GiroLegacyTokens.colorBrandPrimaryDefault;

  // Colors — disabled
  static const Color disabledColor = GiroLegacyTokens.colorNeutralHighLight;
  static const Color disabledLabelColor = GiroLegacyTokens.colorNeutralLowLight;

  // Colors — delete icon (InputChip)
  static const Color deleteIconColor = GiroLegacyTokens.colorNeutralLowMedium;

  // Elevation
  static const double elevation = 0.0;
  static const double pressElevation = 0.0;
}

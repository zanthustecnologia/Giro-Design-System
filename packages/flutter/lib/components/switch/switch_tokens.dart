import 'package:flutter/material.dart';
import '../../src/legacy_tokens.dart';

class GiroSwitchTokens {
  GiroSwitchTokens._();

  // Track dimensions
  static const double trackWidth = 54.0;
  static const double trackHeight = 34.0;
  static const double trackBorderRadius = GiroLegacyTokens.borderRadiusPill;
  static const double trackPadding = GiroLegacyTokens.spacing4;

  // Thumb dimensions (unselected)
  static const double thumbSize = 22.0;
  static const double thumbBorderRadius = GiroLegacyTokens.borderRadiusPill;

  // Thumb dimensions (selected)
  static const double thumbSizeChecked = 26.0;

  // Track colors — off states
  static const Color trackColor = GiroLegacyTokens.colorNeutralHighLight;
  static const Color trackHoverColor = GiroLegacyTokens.colorNeutralHighMedium;
  static const Color trackDisabledColor = GiroLegacyTokens.colorNeutralHighDark;

  // Track colors — on states
  static const Color trackCheckedColor = GiroLegacyTokens.colorBrandPrimaryDefault;
  static const Color trackCheckedHoverColor = GiroLegacyTokens.colorBrandPrimaryMedium;
  static const Color trackCheckedDisabledColor = GiroLegacyTokens.colorBrandPrimaryLight;

  // Track border (outline when off)
  static const Color trackBorderColor = GiroLegacyTokens.colorNeutralHighDark;
  static const double trackBorderWidth = 1.0;

  // Focus ring color
  static const Color focusColor = GiroLegacyTokens.colorBrandPrimaryLight;
  static const double focusBorderWidth = 2.0;

  // Thumb colors
  static const Color thumbColor = GiroLegacyTokens.colorNeutralLowMedium;
  static const Color thumbCheckedColor = GiroLegacyTokens.colorNeutralHighDefault;
}

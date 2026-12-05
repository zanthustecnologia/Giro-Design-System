import 'package:flutter/material.dart';
import '../../src/legacy_tokens.dart';

class GiroDialogTokens {
  GiroDialogTokens._();

  // Layout — espelha o breakpoint CSS (max-width: 1024px) do Dialog React
  static const double width = 400.0;
  static const double widthCompact = 312.0;
  static const double compactBreakpoint = 1024.0;
  static const double maxHeightFactor = 0.5; // 50vh

  // Shape
  static const double borderRadius = GiroLegacyTokens.borderRadius16;
  static const double borderWidth = GiroLegacyTokens.borderWidth1;

  // Spacing
  static const double padding = GiroLegacyTokens.spacing24;
  static const double titleGap = GiroLegacyTokens.spacing16;
  static const double descriptionGap = GiroLegacyTokens.spacing32;
  static const double actionsGap = GiroLegacyTokens.spacing16;

  // Typography
  static const String fontFamily = GiroLegacyTokens.fontFamilyPrimary;
  static const double titleFontSize = GiroLegacyTokens.fontSize20;
  static const FontWeight titleFontWeight = FontWeight.w700;
  static const double descriptionFontSize = GiroLegacyTokens.fontSize16;
  static const FontWeight descriptionFontWeight = FontWeight.w400;
  static const double descriptionLineHeight = 1.3;

  // Colors
  static const Color backgroundColor = GiroLegacyTokens.colorNeutralHighDefault;
  static const Color borderColor = GiroLegacyTokens.colorNeutralHighDark;
  static const Color titleColor = GiroLegacyTokens.colorNeutralLowDefault;
  static const Color descriptionColor = GiroLegacyTokens.colorNeutralLowDark;
  static const Color overlayColor = GiroLegacyTokens.colorNeutralLowDefault;
  static const double overlayOpacity = 0.3;
}

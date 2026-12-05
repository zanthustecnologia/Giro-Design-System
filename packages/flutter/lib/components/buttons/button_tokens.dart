import 'package:flutter/material.dart';
import '../../src/legacy_tokens.dart';

class GiroButtonTokens {
  GiroButtonTokens._();

  // sizes
  static const double heightLg = 44.0;
  static const double heightSm = 36.0;

  static const double minWidthLg = 92.0;
  static const double minWidthSm = 76.0;

  // paddings base (filled/outlined)
  static const double paddingXLg = GiroLegacyTokens.spacing24;
  static const double paddingXSm = GiroLegacyTokens.spacing16;

  // paddings do text
  static const double paddingTextXLg = GiroLegacyTokens.spacing12;
  static const double paddingTextXSm = GiroLegacyTokens.spacing8;

  // icon
  static const double iconSize = 16.0;
  static const double iconGap = GiroLegacyTokens.spacing8;

  // icon-only
  static const double iconOnlyLg = 44.0;
  static const double iconOnlySm = 36.0;

  // shape
  static const double radius = GiroLegacyTokens.borderRadius8;

  // typography
  static const double fontSize = GiroLegacyTokens.fontSize14;
  static const FontWeight fontWeightMedium = FontWeight.w500;

  // borda outlined
  static BorderSide get outlinedBorder => const BorderSide(
        width: GiroLegacyTokens.borderWidth1,
        color: GiroLegacyTokens.colorNeutralHighDark,
      );
}

// Cópia congelada dos tokens antigos (eram gerados como GiroTokens). Fica fora da API
// pública e só serve aos componentes que ainda não leem os tokens gerados
// (lib/tokens/giro_tokens.dart e giro_specs.dart). Sai no passo "tema de cada componente"
// do ROADMAP, quando ninguém mais a usar. Não use em código novo.

import 'dart:ui';

class GiroLegacyTokens {
  GiroLegacyTokens._();
  static const double borderRadius4 = 4.0;
  static const double borderRadius8 = 8.0;
  static const double borderRadius12 = 12.0;
  static const double borderRadius16 = 16.0;
  static const double borderRadius24 = 24.0;
  static const double borderRadiusNone = 0.0;
  static const double borderRadiusPill = 500.0;
  static const double borderRadiusCircular = 100.0;
  static const double borderWidth1 = 1.0;
  static const double borderWidth2 = 2.0;
  static const double borderWidth4 = 4.0;
  static const double borderWidth6 = 6.0;
  static const double borderWidth8 = 8.0;
  static const double borderWidth12 = 12.0;
  static const double borderWidthNone = 0.0;
  static const Color colorBrandPrimaryDefault = Color(0xFF3B45F2);
  static const Color colorBrandPrimaryDark = Color(0xFF0D1874);
  static const Color colorBrandPrimaryMedium = Color(0xFF4F83FB);
  static const Color colorBrandPrimaryLight = Color(0xFFCADAFF);
  static const Color colorBrandSecondaryDefault = Color(0xFF8CD92A);
  static const Color colorBrandSecondaryDark = Color(0xFF3C7A2C);
  static const Color colorBrandSecondaryMedium = Color(0xFFD3FF9A);
  static const Color colorBrandSecondaryLight = Color(0xFFEEFFD8);
  static const Color colorFeedbackAlertDefault = Color(0xFFE81E42);
  static const Color colorFeedbackAlertDark = Color(0xFFB4052F);
  static const Color colorFeedbackAlertMedium = Color(0xFFFF7495);
  static const Color colorFeedbackAlertLight = Color(0xFFFFC7D8);
  static const Color colorFeedbackSuccessDefault = Color(0xFF0AED9B);
  static const Color colorFeedbackSuccessDark = Color(0xFF0AB16B);
  static const Color colorFeedbackSuccessMedium = Color(0xFF6CF4C3);
  static const Color colorFeedbackSuccessLight = Color(0xFFC1FAE6);
  static const Color colorNeutralLowDefault = Color(0xFF111119);
  static const Color colorNeutralLowDark = Color(0xFF505255);
  static const Color colorNeutralLowMedium = Color(0xFF88898C);
  static const Color colorNeutralLowLight = Color(0xFFB8B9BE);
  static const Color colorNeutralHighDefault = Color(0xFFFFFFFF);
  static const Color colorNeutralHighDark = Color(0xFFCFD0DA);
  static const Color colorNeutralHighMedium = Color(0xFFE8E8EE);
  static const Color colorNeutralHighLight = Color(0xFFF5F5FA);
  static const double spacing0 = 0.0;
  static const double spacing4 = 4.0;
  static const double spacing8 = 8.0;
  static const double spacing12 = 12.0;
  static const double spacing16 = 16.0;
  static const double spacing24 = 24.0;
  static const double spacing32 = 32.0;
  static const double spacing40 = 40.0;
  static const double spacing48 = 48.0;
  static const double spacing56 = 56.0;
  static const double spacing64 = 64.0;
  static const double spacing80 = 80.0;
  static const double spacing120 = 120.0;
  static const double spacing160 = 160.0;
  static const double spacing200 = 200.0;
  static const String fontFamilyPrimary = 'Figtree';
  static const double fontSize12 = 12.0;
  static const double fontSize14 = 14.0;
  static const double fontSize16 = 16.0;
  static const double fontSize18 = 18.0;
  static const double fontSize20 = 20.0;
  static const double fontSize24 = 24.0;
  static const double fontSize28 = 28.0;
  static const double fontSize32 = 32.0;
  static const double fontSize40 = 40.0;
  static const double fontSize48 = 48.0;
  static const double fontSize64 = 64.0;
  static const double fontSize96 = 96.0;
  static const double fontSizeInherit = 0.0;
  static const int fontWeightRegular = 400;
  static const int fontWeightMedium = 500;
  static const int fontWeightBold = 700;
}

import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

const _orange = GiroBrand(
  brandPrimary100: Color(0xFFFFE3CC),
  brandPrimary300: Color(0xFFFF8A3D),
  brandPrimary500: Color(0xFFF25C05),
  brandPrimary600: Color(0xFFD94C00),
  brandPrimary700: Color(0xFFA63B00),
  fontFamily: 'Inter',
);

void main() {
  group('applyGiroTheme', () {
    test('o esquema de cores do Material vem dos papéis do Giro', () {
      final theme = applyGiroTheme(ThemeData.light());
      final giro = theme.extension<GiroColorScheme>()!;

      expect(giro.interactivePrimaryDefault, const GiroPalette().brandPrimary500);
      expect(theme.colorScheme.brightness, Brightness.light);
      expect(theme.colorScheme.primary, giro.interactivePrimaryDefault);
      expect(theme.colorScheme.onPrimary, giro.textOnBrand);
      expect(theme.colorScheme.surface, giro.surfaceDefault);
      expect(theme.colorScheme.onSurface, giro.textPrimary);
      expect(theme.colorScheme.error, giro.textAlert);
      expect(theme.scaffoldBackgroundColor, giro.backgroundDefault);
    });

    test('o escuro usa os papéis do escuro', () {
      final theme = applyGiroTheme(ThemeData.dark());
      final giro = theme.extension<GiroColorScheme>()!;

      expect(theme.colorScheme.brightness, Brightness.dark);
      expect(giro.textPrimary, GiroColorScheme.dark().textPrimary);
      expect(theme.colorScheme.surface, GiroColorScheme.dark().surfaceDefault);
    });

    test('a marca troca a paleta, e o escuro só o que ela define para ele', () {
      const brand = GiroBrand(
        brandPrimary500: Color(0xFFF25C05),
        dark: GiroBrandDark(brandPrimary500: Color(0xFFFF8A3D)),
      );

      expect(applyGiroTheme(ThemeData.light(), brand: brand).colorScheme.primary, const Color(0xFFF25C05));
      final dark = applyGiroTheme(ThemeData.dark(), brand: brand);
      expect(dark.colorScheme.primary, const Color(0xFFFF8A3D));
      expect(dark.extension<GiroColorScheme>()!.textOnBrand, brand.brandPrimaryOn);
    });

    test('keepColorScheme mantém o esquema e o fundo do app', () {
      final base = ThemeData.from(colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF00897B)));
      final theme = applyGiroTheme(base, keepColorScheme: true);

      expect(theme.colorScheme, base.colorScheme);
      expect(theme.scaffoldBackgroundColor, base.scaffoldBackgroundColor);
      expect(theme.extension<GiroColorScheme>(), isNotNull);
    });

    test('não duplica o GiroColorScheme ao aplicar de novo', () {
      final theme = applyGiroTheme(applyGiroTheme(ThemeData.light()), brand: _orange);

      expect(theme.extensions.values.whereType<GiroColorScheme>(), hasLength(1));
      expect(theme.colorScheme.primary, _orange.brandPrimary500);
    });

    test('tipografia: tamanhos, alturas e pesos dos tokens, na Figtree do pacote', () {
      final text = applyGiroTheme(ThemeData.light()).textTheme;

      expect(text.bodyMedium!.fontFamily, 'packages/flutter_giro/Figtree');
      expect(text.bodyMedium!.fontSize, GiroTokens.fontSizeBodyMd);
      expect(text.bodyMedium!.height! * text.bodyMedium!.fontSize!, GiroTokens.fontLineHeightBodyMd);
      expect(text.headlineLarge!.fontWeight, GiroTokens.fontWeightHeading);
      expect(text.headlineLarge!.letterSpacing, GiroTokens.fontLetterSpacingHeading * GiroTokens.fontSizeHeadingLg);
      expect(text.labelSmall!.fontSize, GiroTokens.fontSizeLabelSm);
      expect(text.displayLarge!.color, GiroColorScheme.light().textPrimary);
    });

    test('a fonte da marca vale no tema e nos componentes', () {
      final theme = applyGiroTheme(ThemeData.light(), brand: _orange);

      expect(theme.textTheme.titleLarge!.fontFamily, 'Inter');
      expect(theme.filledButtonTheme.style!.textStyle!.resolve({})!.fontFamily, 'Inter');
    });
  });

  group('giroBrandContrastIssues', () {
    test('a marca Giro passa em todos os pares', () {
      expect(giroBrandContrastIssues(GiroBrand.giro), isEmpty);
    });

    test('aponta o par reprovado, com o tema', () {
      const brand = GiroBrand(brandPrimary500: Color(0xFFF2C200)); // amarelo com "on" branco
      final issues = giroBrandContrastIssues(brand);

      expect(issues.map((i) => i.label), contains('Botão (on sobre 500)'));
      expect(issues.every((i) => i.ratio < 4.5), isTrue);
      expect(issues.every((i) => i.brightness == Brightness.light), isTrue);
    });

    test('o par "both" confere o escuro quando a marca tem valores próprios para ele', () {
      const brand = GiroBrand(dark: GiroBrandDark(brandPrimaryOn: Color(0xFF3B45F2)));
      final issues = giroBrandContrastIssues(brand);

      expect(issues, isNotEmpty);
      expect(issues.every((i) => i.brightness == Brightness.dark), isTrue);
    });
  });
}

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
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
      expect(text.bodyLarge!.fontSize, GiroTokens.fontSizeBodyMd);
      expect(text.bodyLarge!.height! * text.bodyLarge!.fontSize!, GiroTokens.fontLineHeightBodyMd);
      expect(text.headlineLarge!.fontSize, GiroTokens.fontSizeHeadingMd);
      expect(text.headlineLarge!.fontWeight, GiroTokens.fontWeightHeading);
      expect(text.headlineLarge!.letterSpacing, GiroTokens.fontLetterSpacingHeading * GiroTokens.fontSizeHeadingMd);
      expect(text.labelSmall!.fontSize, GiroTokens.fontSizeLabelSm);
      expect(text.displayLarge!.color, GiroColorScheme.light().textPrimary);
    });

    test('cada papel do Material fica perto do tamanho do Material 3', () {
      // Os componentes do Material são desenhados para esses tamanhos (o cabeçalho do seletor de
      // data, o título do AppBar): um passo a mais quebra a linha ou estoura a caixa.
      final giro = applyGiroTheme(ThemeData.light()).textTheme;
      final m3 = Typography.material2021().englishLike;
      final roles = <String, TextStyle? Function(TextTheme)>{
        'displayLarge': (t) => t.displayLarge,
        'displayMedium': (t) => t.displayMedium,
        'displaySmall': (t) => t.displaySmall,
        'headlineLarge': (t) => t.headlineLarge,
        'headlineMedium': (t) => t.headlineMedium,
        'headlineSmall': (t) => t.headlineSmall,
        'titleLarge': (t) => t.titleLarge,
        'titleMedium': (t) => t.titleMedium,
        'titleSmall': (t) => t.titleSmall,
        'bodyLarge': (t) => t.bodyLarge,
        'bodyMedium': (t) => t.bodyMedium,
        'bodySmall': (t) => t.bodySmall,
        'labelLarge': (t) => t.labelLarge,
        'labelMedium': (t) => t.labelMedium,
        'labelSmall': (t) => t.labelSmall,
      };
      for (final MapEntry(key: name, value: role) in roles.entries) {
        final size = role(giro)!.fontSize!;
        final reference = role(m3)!.fontSize!;
        expect((size - reference).abs() / reference, lessThanOrEqualTo(0.2), reason: '$name: $size, Material 3: $reference');
      }
    });

    testWidgets('o texto dos componentes sai na Figtree do pacote', (tester) async {
      await tester.pumpWidget(MaterialApp(
        theme: applyGiroTheme(ThemeData.light()),
        home: Scaffold(
          body: Column(children: [
            GiroButton(text: 'Botão', onPressed: () {}),
            const GiroTextField(label: 'Rótulo', hintText: 'Dica', helperText: 'Ajuda'),
          ]),
        ),
      ));

      for (final text in ['Botão', 'Rótulo', 'Ajuda']) {
        final paragraph = tester.renderObject<RenderParagraph>(find.text(text, findRichText: true).first);
        expect(paragraph.text.style!.fontFamily, 'packages/flutter_giro/Figtree', reason: text);
      }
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

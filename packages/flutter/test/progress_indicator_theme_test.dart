import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('ProgressIndicator (${base.brightness.name}): cores, altura e tamanho dos tokens', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(base),
          home: const Scaffold(
            body: Column(
              children: [LinearProgressIndicator(value: 0.4), Center(child: CircularProgressIndicator(value: 0.7))],
            ),
          ),
        ),
      );
      final context = tester.element(find.byType(LinearProgressIndicator));
      final s = GiroProgressIndicatorSpec.of(context);
      final theme = ProgressIndicatorTheme.of(context);

      expect(theme.color, s.color);
      expect(theme.linearTrackColor, s.trackColor);
      expect(theme.circularTrackColor, s.trackColor);
      expect(theme.strokeWidth, GiroProgressIndicatorSpec.circularStrokeWidth);
      expect(theme.borderRadius, const BorderRadius.all(Radius.circular(GiroProgressIndicatorSpec.radius)));

      expect(tester.getSize(find.byType(LinearProgressIndicator)).height, GiroProgressIndicatorSpec.linearHeight);
      expect(
        tester.getSize(find.byType(CircularProgressIndicator)),
        const Size.square(GiroProgressIndicatorSpec.circularSize),
      );
    });
  }

  testWidgets('ProgressIndicator: o nome acessível e o valor', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      MaterialApp(
        theme: applyGiroTheme(ThemeData.light()),
        home: const Scaffold(body: LinearProgressIndicator(value: 0.4, semanticsLabel: 'Enviando arquivos')),
      ),
    );
    expect(find.bySemanticsLabel('Enviando arquivos'), findsOneWidget);
    expect(tester.getSemantics(find.byType(LinearProgressIndicator)).value, '40');
    semantics.dispose();
  });
}

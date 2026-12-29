import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

/// Um app com um painel que tem o seu próprio Navigator, como um aparelho dentro do app.
Widget _app(bool useRootNavigator) {
  return MaterialApp(
    theme: applyGiroTheme(ThemeData.light()),
    home: Scaffold(
      body: Center(
        child: SizedBox(
          width: 390,
          height: 600,
          child: Navigator(
            key: const ValueKey('painel'),
            pages: [
              MaterialPage<void>(
                child: Builder(
                  builder:
                      (context) => Center(
                        child: GiroButton(
                          text: 'Abrir',
                          onPressed:
                              () => showGiroDialog<void>(
                                context: context,
                                title: 'Descartar alterações?',
                                textPrimaryAction: 'Descartar',
                                useRootNavigator: useRootNavigator,
                              ),
                        ),
                      ),
                ),
              ),
            ],
            onDidRemovePage: (_) {},
          ),
        ),
      ),
    ),
  );
}

void main() {
  for (final root in [true, false]) {
    testWidgets('showGiroDialog: useRootNavigator $root', (tester) async {
      await tester.pumpWidget(_app(root));
      await tester.tap(find.text('Abrir'));
      await tester.pumpAndSettle();

      final insidePanel = find.descendant(of: find.byKey(const ValueKey('painel')), matching: find.byType(GiroDialog));
      expect(find.byType(GiroDialog), findsOneWidget);
      expect(insidePanel, root ? findsNothing : findsOneWidget);
    });
  }
}

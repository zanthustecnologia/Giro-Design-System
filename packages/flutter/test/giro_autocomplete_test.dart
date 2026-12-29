import 'package:flutter/services.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

const _cidades = ['Campinas', 'Curitiba', 'Florianópolis', 'Goiânia', 'Manaus', 'Natal', 'Recife', 'Salvador'];

Iterable<String> _options(TextEditingValue value) {
  final busca = value.text.trim().toLowerCase();
  if (busca.isEmpty) return const [];
  return _cidades.where((cidade) => cidade.toLowerCase().contains(busca));
}

Future<List<String>> _pump(WidgetTester tester, {ThemeData? base}) async {
  final chosen = <String>[];
  await tester.pumpWidget(
    MaterialApp(
      theme: applyGiroTheme(base ?? ThemeData.light()),
      home: Scaffold(
        body: Padding(
          padding: const EdgeInsets.all(GiroTokens.spaceInsetMd),
          child: GiroAutocomplete<String>(label: 'Cidade', optionsBuilder: _options, onSelected: chosen.add),
        ),
      ),
    ),
  );
  return chosen;
}

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('GiroAutocomplete (${base.brightness.name}): a lista na superfície do Menu', (tester) async {
      await _pump(tester, base: base);
      await tester.enterText(find.byType(EditableText), 'a');
      await tester.pumpAndSettle();

      final s = GiroMenuSpec.of(tester.element(find.byType(GiroAutocomplete<String>)));
      final list = tester.widget<Material>(
        find.ancestor(of: find.byType(ListView), matching: find.byType(Material)).first,
      );
      expect(list.color, s.background);
      final shape = list.shape! as RoundedRectangleBorder;
      expect(shape.side.color, s.border);
      expect(shape.borderRadius, const BorderRadius.all(Radius.circular(GiroMenuSpec.radius)));
      expect(tester.getSize(find.byType(ListView)).height, lessThanOrEqualTo(GiroAutocompleteSpec.listMaxHeight));

      // A primeira sugestão já vem marcada, no fundo de hover.
      final first = find.ancestor(of: find.text('Campinas'), matching: find.byType(Container)).first;
      expect(tester.widget<Container>(first).color, s.itemBackgroundHover);
      expect(tester.getSize(first).height, GiroMenuSpec.itemHeight);
      expect(tester.widget<Text>(find.text('Campinas')).style!.fontSize, GiroMenuSpec.itemFontSize);

      // A lista começa logo abaixo do campo, com a largura dele.
      final field = tester.getRect(find.byType(GiroTextField));
      final options = tester.getRect(find.byType(ListView));
      expect(options.top, field.bottom + GiroAutocompleteSpec.offset);
      expect(options.width, field.width);
    });
  }

  testWidgets('GiroAutocomplete: filtra ao digitar e escolhe com o toque', (tester) async {
    final chosen = await _pump(tester);
    await tester.enterText(find.byType(EditableText), 'cu');
    await tester.pumpAndSettle();
    expect(find.text('Curitiba'), findsOneWidget);
    expect(find.text('Manaus'), findsNothing);

    await tester.tap(find.text('Curitiba'));
    await tester.pumpAndSettle();
    expect(chosen, ['Curitiba']);
    expect(tester.widget<EditableText>(find.byType(EditableText)).controller.text, 'Curitiba');
    expect(find.byType(ListView), findsNothing);
  });

  testWidgets('GiroAutocomplete: setas e Enter escolhem, Esc fecha', (tester) async {
    final chosen = await _pump(tester);
    await tester.enterText(find.byType(EditableText), 'na');
    await tester.pumpAndSettle();
    // Campinas, Manaus e Natal: duas setas para baixo marcam a terceira.
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowDown);
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowDown);
    await tester.pumpAndSettle();
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(chosen, ['Natal']);

    await tester.enterText(find.byType(EditableText), 're');
    await tester.pumpAndSettle();
    expect(find.byType(ListView), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await tester.pumpAndSettle();
    expect(find.byType(ListView), findsNothing);
  });

  testWidgets('GiroAutocomplete: sem texto, sem lista', (tester) async {
    await _pump(tester);
    await tester.tap(find.byType(EditableText));
    await tester.pumpAndSettle();
    expect(find.byType(ListView), findsNothing);
  });
}

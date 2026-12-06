import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:widgetbook_flutter/main.dart';
import 'package:widgetbook_flutter/stories/text_field/form_example.dart';

void main() {
  testWidgets('abre na página inicial do Giro', (WidgetTester tester) async {
    tester.view.physicalSize = const Size(1600, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    await tester.pumpWidget(const WidgetbookApp());
    await tester.pump(const Duration(milliseconds: 500));

    expect(find.text('Giro no Flutter'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Em formulário: Salvar valida, Limpar volta ao início', (WidgetTester tester) async {
    await tester.pumpWidget(
      MaterialApp(theme: applyGiroTheme(ThemeData.light()), home: const Scaffold(body: FormExample())),
    );

    await tester.tap(find.text('Salvar'));
    await tester.pump();
    expect(find.text('Preencha o nome.'), findsOneWidget);
    expect(find.text('Escolha o estado.'), findsOneWidget);

    await tester.enterText(find.byType(EditableText).first, 'Ana');
    await tester.pump();
    expect(find.text('Preencha o nome.'), findsNothing);

    await tester.tap(find.text('Limpar'));
    await tester.pump();
    expect(find.text('Ana'), findsNothing);
    expect(find.text('Escolha o estado.'), findsNothing);
  });
}

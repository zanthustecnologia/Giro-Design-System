import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pump(WidgetTester tester, Widget child) => tester.pumpWidget(MaterialApp(
      theme: applyGiroTheme(ThemeData.light()),
      home: Scaffold(body: Padding(padding: const EdgeInsets.all(GiroTokens.spaceInsetMd), child: child)),
    ));

void main() {
  final spec = GiroTextAreaSpec(GiroColorScheme.light());

  testWidgets('altura mínima do token, várias linhas e entrelinha do React', (tester) async {
    await _pump(tester, const GiroTextArea(hintText: 'Escreva aqui'));

    expect(tester.getSize(find.byType(TextField)).height, GiroTextAreaSpec.minHeight);
    final field = tester.widget<TextField>(find.byType(TextField));
    expect(field.maxLines, isNull);
    expect(field.style!.height, GiroTextAreaSpec.lineHeight);

    await tester.enterText(find.byType(TextField), 'um\ndois\ntrês\nquatro');
    await tester.pump();
    expect(tester.getSize(find.byType(TextField)).height, greaterThan(GiroTextAreaSpec.minHeight));
  });

  testWidgets('contador e limite de caracteres', (tester) async {
    final changes = <String>[];
    await _pump(tester, GiroTextArea(maxLength: 5, showCounter: true, helperText: 'Ajuda', onChanged: changes.add));

    expect(find.text('0/5'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'abcdefg');
    await tester.pump();
    expect(changes.last, 'abcde');
    expect(find.text('5/5'), findsOneWidget);
    expect(find.text('Ajuda'), findsOneWidget);
  });

  testWidgets('erro: mensagem no lugar da ajuda, na cor do erro', (tester) async {
    await _pump(tester, const GiroTextArea(label: 'Observações', helperText: 'Ajuda', errorText: 'Obrigatório'));

    expect(find.text('Ajuda'), findsNothing);
    expect(tester.widget<Text>(find.text('Obrigatório')).style!.color, spec.helperColorError);
  });
}

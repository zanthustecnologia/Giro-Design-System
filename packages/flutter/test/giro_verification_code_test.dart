import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pump(WidgetTester tester, Widget child) => tester.pumpWidget(MaterialApp(
      theme: applyGiroTheme(ThemeData.light()),
      home: Scaffold(body: Center(child: child)),
    ));

/// A borda da caixa [index].
Border _border(WidgetTester tester, int index) {
  final boxes = find.descendant(of: find.byType(Row), matching: find.byType(Container));
  return (tester.widget<Container>(boxes.at(index)).decoration! as BoxDecoration).border! as Border;
}

void main() {
  final spec = GiroVerificationCodeSpec(GiroColorScheme.light());

  testWidgets('uma caixa por caractere, do tamanho dos tokens', (tester) async {
    await _pump(tester, const GiroVerificationCode(length: 4));

    final boxes = find.descendant(of: find.byType(Row), matching: find.byType(Container));
    expect(boxes, findsNWidgets(4));
    expect(tester.getSize(boxes.first), const Size(GiroVerificationCodeSpec.inputWidth, GiroVerificationCodeSpec.inputHeight));
    expect(_border(tester, 0).top.color, spec.inputBorderDefault);
  });

  testWidgets('digitar enche as caixas, filtra e avisa ao completar', (tester) async {
    final changes = <String>[];
    final completed = <String>[];
    await _pump(tester, GiroVerificationCode(length: 4, onChanged: changes.add, onCompleted: completed.add));

    await tester.tap(find.byType(GiroVerificationCode));
    await tester.pump();
    expect(_border(tester, 0).top.color, spec.inputBorderFocus);
    expect(_border(tester, 0).top.width, GiroVerificationCodeSpec.inputBorderWidthFocus);

    await tester.enterText(find.byType(TextField), '1a2');
    await tester.pump();
    expect(changes.last, '12');
    expect(find.text('1'), findsOneWidget);
    expect(find.text('2'), findsOneWidget);
    expect(_border(tester, 2).top.color, spec.inputBorderFocus);

    // Colar o código inteiro, com sobra: fica no tamanho.
    await tester.enterText(find.byType(TextField), '987654');
    await tester.pump();
    expect(changes.last, '9876');
    expect(completed, ['9876']);
  });

  testWidgets('letras quando o tipo pede', (tester) async {
    final changes = <String>[];
    await _pump(tester, GiroVerificationCode(validationType: GiroVerificationCodeType.alpha, onChanged: changes.add));

    await tester.enterText(find.byType(TextField), 'a1B2');
    expect(changes.last, 'aB');
  });

  testWidgets('erro: borda de erro e a mensagem embaixo', (tester) async {
    await _pump(tester, const GiroVerificationCode(errorText: 'Código inválido'));

    expect(_border(tester, 0).top.color, spec.inputBorderError);
    final message = tester.widget<Text>(find.text('Código inválido'));
    expect(message.style!.color, spec.errorColor);
    expect(message.style!.fontSize, GiroVerificationCodeSpec.errorFontSize);
  });

  testWidgets('desabilitado: borda de desabilitado e sem digitar', (tester) async {
    await _pump(tester, const GiroVerificationCode(enabled: false));

    expect(_border(tester, 0).top.color, spec.inputBorderDisabled);
    expect(tester.widget<TextField>(find.byType(TextField)).enabled, isFalse);
  });

  testWidgets('leitor de tela: um campo com o nome do código', (tester) async {
    final handle = tester.ensureSemantics();
    await _pump(tester, const GiroVerificationCode());

    expect(find.bySemanticsLabel('Código de verificação'), findsOneWidget);
    handle.dispose();
  });
}

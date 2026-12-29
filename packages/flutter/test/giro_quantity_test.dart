import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

/// O Quantity com o valor guardado fora, como num app.
Future<List<double>> _pump(WidgetTester tester, GiroQuantity Function(ValueChanged<double>) build) async {
  final changes = <double>[];
  await tester.pumpWidget(MaterialApp(
    theme: applyGiroTheme(ThemeData.light()),
    home: Scaffold(body: Center(child: build(changes.add))),
  ));
  return changes;
}

String _text(WidgetTester tester) => tester.widget<TextField>(find.byType(TextField)).controller!.text;

void main() {
  testWidgets('menos e mais somam o passo e param nos limites', (tester) async {
    final changes = await _pump(tester, (on) => GiroQuantity(value: 1, max: 2, onChanged: on));

    await tester.tap(find.byIcon(FluentIcons.add_16_regular));
    await tester.pump();
    expect(_text(tester), '2');
    await tester.tap(find.byIcon(FluentIcons.add_16_regular));
    await tester.pump();
    expect(changes, [2]);

    await tester.tap(find.byIcon(FluentIcons.subtract_16_regular));
    await tester.tap(find.byIcon(FluentIcons.subtract_16_regular));
    await tester.tap(find.byIcon(FluentIcons.subtract_16_regular));
    await tester.pump();
    expect(_text(tester), '0');
    expect(changes, [2, 1, 0]);
  });

  testWidgets('o que se digita vale, e ao sair fica no limite', (tester) async {
    final changes = await _pump(tester, (on) => GiroQuantity(max: 50, onChanged: on));

    await tester.enterText(find.byType(TextField), '7a');
    expect(_text(tester), '7');
    expect(changes, [7]);

    await tester.enterText(find.byType(TextField), '80');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pump();
    expect(_text(tester), '50');
    expect(changes.last, 50);
  });

  testWidgets('setas, Home, End e Esc no campo', (tester) async {
    final changes = await _pump(tester, (on) => GiroQuantity(value: 5, max: 10, onChanged: on));
    await tester.tap(find.byType(TextField));
    await tester.pump();

    await tester.sendKeyEvent(LogicalKeyboardKey.arrowUp);
    await tester.pump();
    expect(_text(tester), '6');
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowDown);
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowDown);
    await tester.pump();
    expect(_text(tester), '4');
    await tester.sendKeyEvent(LogicalKeyboardKey.end);
    await tester.pump();
    expect(_text(tester), '10');
    await tester.sendKeyEvent(LogicalKeyboardKey.home);
    await tester.pump();
    expect(_text(tester), '0');
    expect(changes, [6, 5, 4, 10, 0]);
  });

  testWidgets('decimais com vírgula, arredondados nas casas', (tester) async {
    final changes = await _pump(
      tester,
      (on) => GiroQuantity(value: 0.1, decimal: true, step: 0.2, onChanged: on),
    );
    expect(_text(tester), '0,10');

    await tester.tap(find.byIcon(FluentIcons.add_16_regular));
    await tester.pump();
    expect(_text(tester), '0,30');
    expect(changes, [0.3]);

    // Um segundo separador é recusado.
    await tester.enterText(find.byType(TextField), '1,2,5');
    expect(_text(tester), '0,30');
    await tester.enterText(find.byType(TextField), '1,2');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pump();
    expect(_text(tester), '1,20');
  });

  testWidgets('desabilitado: esmaecido e sem os botões', (tester) async {
    final changes = await _pump(tester, (on) => GiroQuantity(value: 3, enabled: false, onChanged: on));

    expect(tester.widget<Opacity>(find.byType(Opacity).first).opacity, GiroQuantitySpec.disabledOpacity);
    await tester.tap(find.byIcon(FluentIcons.add_16_regular), warnIfMissed: false);
    await tester.pump();
    expect(changes, isEmpty);
    expect(tester.widget<TextField>(find.byType(TextField)).enabled, isFalse);
  });

  testWidgets('leitor de tela: nome do campo e dos botões', (tester) async {
    final handle = tester.ensureSemantics();
    await _pump(tester, (on) => GiroQuantity(value: 1, onChanged: on));

    expect(find.bySemanticsLabel('Quantidade'), findsOneWidget);
    expect(find.bySemanticsLabel('Aumentar quantidade'), findsOneWidget);
    expect(find.bySemanticsLabel('Diminuir quantidade'), findsOneWidget);
    handle.dispose();
  });
}

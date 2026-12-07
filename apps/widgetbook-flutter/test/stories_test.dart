import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:widgetbook/widgetbook.dart';
import 'package:widgetbook_flutter/main.dart';

/// Abre cada story do Widgetbook com os valores iniciais dos knobs: pega asserção e erro de
/// layout que o analyzer não vê.
void main() {
  final root = WidgetbookRoot(children: giroDirectories());
  final paths = root.leaves.whereType<WidgetbookUseCase>().map((node) => node.path);

  testWidgets('a rota abre a story pedida', (tester) async {
    tester.view.physicalSize = const Size(1600, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    await tester.pumpWidget(const WidgetbookApp(initialRoute: '/?path=componentes/button/playground'));
    await tester.pump(const Duration(milliseconds: 500));

    expect(find.text('Salvar'), findsWidgets);
  });

  testWidgets('o Início do topo da lista volta para a página inicial', (tester) async {
    tester.view.physicalSize = const Size(1600, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    await tester.pumpWidget(const WidgetbookApp(initialRoute: '/?path=componentes/button/playground'));
    await tester.pump(const Duration(milliseconds: 500));
    expect(find.text('Giro no Flutter'), findsNothing);

    await tester.tap(find.text('Início'));
    await tester.pump(const Duration(milliseconds: 500));
    expect(find.text('Giro no Flutter'), findsOneWidget);
  });

  for (final path in paths) {
    testWidgets('abre $path', (tester) async {
      tester.view.physicalSize = const Size(1600, 1000);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);

      await tester.pumpWidget(WidgetbookApp(initialRoute: '/?path=$path'));
      await tester.pump(const Duration(milliseconds: 500));

      expect(tester.takeException(), isNull);
    });
  }
}

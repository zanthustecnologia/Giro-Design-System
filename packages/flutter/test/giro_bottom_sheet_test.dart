import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _app(void Function(BuildContext) open) => MaterialApp(
  theme: applyGiroTheme(ThemeData.light()),
  home: Scaffold(
    body: Builder(builder: (context) => Center(child: GiroButton(text: 'Abrir', onPressed: () => open(context)))),
  ),
);

void main() {
  testWidgets('abre com título, conteúdo e ações, e devolve o valor do pop', (tester) async {
    bool? result;
    await tester.pumpWidget(
      _app((context) async {
        result = await showGiroBottomSheet<bool>(
          context: context,
          builder:
              (context) => GiroBottomSheet(
                title: 'Cancelar pedido?',
                actions: [
                  GiroButton.outlined(text: 'Voltar', onPressed: () => Navigator.pop(context, false)),
                  GiroButton.filled(text: 'Cancelar', onPressed: () => Navigator.pop(context, true)),
                ],
                child: const Text('O cliente recebe um aviso.'),
              ),
        );
      }),
    );

    await tester.tap(find.text('Abrir'));
    await tester.pumpAndSettle();
    expect(find.text('Cancelar pedido?'), findsOneWidget);
    expect(find.text('O cliente recebe um aviso.'), findsOneWidget);

    await tester.tap(find.text('Cancelar'));
    await tester.pumpAndSettle();
    expect(result, isTrue);
    expect(find.text('Cancelar pedido?'), findsNothing);
  });

  testWidgets('o fechar fecha a folha; o título é cabeçalho para o leitor de tela', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      _app(
        (context) => showGiroBottomSheet<void>(
          context: context,
          builder: (context) => const GiroBottomSheet(title: 'Filtros', child: Text('Conteúdo')),
        ),
      ),
    );

    await tester.tap(find.text('Abrir'));
    await tester.pumpAndSettle();
    final title = tester.getSemantics(find.text('Filtros')).getSemanticsData();
    expect(title.flagsCollection.isHeader, isTrue);

    await tester.tap(find.bySemanticsLabel('Close'));
    await tester.pumpAndSettle();
    expect(find.text('Filtros'), findsNothing);
    semantics.dispose();
  });

  testWidgets('sem título, não há cabeçalho nem fechar', (tester) async {
    await tester.pumpWidget(
      _app(
        (context) => showGiroBottomSheet<void>(
          context: context,
          builder: (context) => const GiroBottomSheet(child: Text('Lista')),
        ),
      ),
    );

    await tester.tap(find.text('Abrir'));
    await tester.pumpAndSettle();
    expect(find.text('Lista'), findsOneWidget);
    expect(find.bySemanticsLabel('Close'), findsNothing);
  });

  testWidgets('o conteúdo longo rola e a folha fica no teto do token', (tester) async {
    tester.view.physicalSize = const Size(400, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    await tester.pumpWidget(
      _app(
        (context) => showGiroBottomSheet<void>(
          context: context,
          builder:
              (context) => GiroBottomSheet(
                title: 'Itens',
                child: Column(children: [for (var i = 0; i < 60; i++) Text('Item $i')]),
              ),
        ),
      ),
    );

    await tester.tap(find.text('Abrir'));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    final sheet = tester.getRect(find.byType(GiroBottomSheet));
    expect(sheet.height, lessThanOrEqualTo(800 * GiroBottomSheetSpec.maxHeight));
  });

  test('o tema das folhas vem do Spec: cantos de cima, alça e fundo', () {
    final theme = applyGiroTheme(ThemeData.light());
    final colors = theme.extension<GiroColorScheme>()!;
    final sheet = theme.bottomSheetTheme;
    expect(sheet.showDragHandle, isTrue);
    expect(sheet.backgroundColor, GiroBottomSheetSpec(colors).background);
    expect(sheet.dragHandleColor, GiroBottomSheetSpec(colors).handleColor);
    expect(
      sheet.shape,
      const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(GiroBottomSheetSpec.radius)),
      ),
    );
  });
}

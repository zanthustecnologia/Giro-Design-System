import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _app(Widget child) =>
    MaterialApp(theme: applyGiroTheme(ThemeData.light()), home: Scaffold(body: Center(child: child)));

void main() {
  testWidgets('abre na folha de baixo com o título; o item fecha a folha e chama a ação', (tester) async {
    var edited = 0;
    await tester.pumpWidget(
      _app(
        Builder(
          builder:
              (context) => GiroMenu(
                title: 'Pedido 1234',
                items: [GiroMenuItem(label: 'Editar', onPressed: () => edited++), const GiroMenuItem(label: 'Excluir')],
                builder: (context, open) => GiroButton(text: 'Ações', onPressed: open),
              ),
        ),
      ),
    );

    await tester.tap(find.text('Ações'));
    await tester.pumpAndSettle();
    expect(find.text('Pedido 1234'), findsOneWidget);
    expect(find.byType(GiroBottomSheet), findsOneWidget);

    // Sem onPressed, o item fica desabilitado.
    final excluir = tester.widget<MenuItemButton>(find.widgetWithText(MenuItemButton, 'Excluir'));
    expect(excluir.onPressed, isNull);

    await tester.tap(find.text('Editar'));
    await tester.pumpAndSettle();
    expect(edited, 1);
    expect(find.byType(GiroBottomSheet), findsNothing);
  });

  testWidgets('preso ao botão, abre como MenuAnchor, sem folha nem título', (tester) async {
    var edited = 0;
    await tester.pumpWidget(
      _app(
        GiroMenu(
          title: 'Pedido 1234',
          anchored: true,
          items: [GiroMenuItem(label: 'Editar', onPressed: () => edited++)],
          builder: (context, open) => GiroButton(text: 'Ações', onPressed: open),
        ),
      ),
    );

    expect(find.byType(MenuAnchor), findsOneWidget);
    await tester.tap(find.text('Ações'));
    await tester.pumpAndSettle();
    expect(find.byType(GiroBottomSheet), findsNothing);
    expect(find.text('Pedido 1234'), findsNothing);

    await tester.tap(find.text('Editar'));
    await tester.pumpAndSettle();
    expect(edited, 1);
    expect(find.text('Editar'), findsNothing);
  });
}

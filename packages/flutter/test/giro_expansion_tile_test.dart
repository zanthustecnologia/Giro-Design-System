import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _app(Widget child) =>
    MaterialApp(theme: applyGiroTheme(ThemeData.light()), home: Scaffold(body: Material(child: child)));

void main() {
  testWidgets('abre e fecha os filhos, com a seta do Giro que gira', (tester) async {
    final changes = <bool>[];
    await tester.pumpWidget(
      _app(
        GiroExpansionTile(
          title: const Text('Pedidos'),
          onExpansionChanged: changes.add,
          children: const [ListTile(title: Text('Abertos'))],
        ),
      ),
    );

    expect(find.byIcon(FluentIcons.chevron_down_16_regular), findsOneWidget);
    expect(find.text('Abertos'), findsNothing);
    expect(tester.widget<AnimatedRotation>(find.byType(AnimatedRotation)).turns, 0);

    await tester.tap(find.text('Pedidos'));
    await tester.pumpAndSettle();
    expect(find.text('Abertos'), findsOneWidget);
    expect(tester.widget<AnimatedRotation>(find.byType(AnimatedRotation)).turns, 0.5);

    await tester.tap(find.text('Pedidos'));
    await tester.pumpAndSettle();
    expect(find.text('Abertos'), findsNothing);
    expect(changes, [true, false]);
  });

  testWidgets('initiallyExpanded abre ao montar; os filhos ficam recuados em childrenIndent', (tester) async {
    await tester.pumpWidget(
      _app(
        const GiroExpansionTile(
          title: Text('Pedidos'),
          initiallyExpanded: true,
          children: [ListTile(title: Text('Abertos'))],
        ),
      ),
    );

    expect(tester.widget<AnimatedRotation>(find.byType(AnimatedRotation)).turns, 0.5);
    final parent = tester.getTopLeft(find.byType(ListTile).first);
    final child = tester.getTopLeft(find.widgetWithText(ListTile, 'Abertos'));
    expect(child.dx - parent.dx, GiroListItemSpec.childrenIndent);
  });

  testWidgets('desabilitado não abre e usa a cor de desabilitado', (tester) async {
    await tester.pumpWidget(
      _app(
        const GiroExpansionTile(title: Text('Pedidos'), enabled: false, children: [ListTile(title: Text('Abertos'))]),
      ),
    );

    await tester.tap(find.text('Pedidos'), warnIfMissed: false);
    await tester.pumpAndSettle();
    expect(find.text('Abertos'), findsNothing);

    final context = tester.element(find.text('Pedidos'));
    final disabled = GiroListItemSpec.of(context).colorDisabled;
    expect(DefaultTextStyle.of(context).style.color, disabled);
    expect(IconTheme.of(tester.element(find.byType(Icon))).color, disabled);
  });

  testWidgets('o controller abre pelo código', (tester) async {
    final controller = ExpansibleController();
    addTearDown(controller.dispose);
    await tester.pumpWidget(
      _app(
        GiroExpansionTile(
          title: const Text('Pedidos'),
          controller: controller,
          children: const [ListTile(title: Text('Abertos'))],
        ),
      ),
    );

    controller.expand();
    await tester.pumpAndSettle();
    expect(find.text('Abertos'), findsOneWidget);
    expect(tester.widget<AnimatedRotation>(find.byType(AnimatedRotation)).turns, 0.5);
  });
}

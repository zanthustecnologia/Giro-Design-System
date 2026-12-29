import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _app(Widget child) =>
    MaterialApp(theme: applyGiroTheme(ThemeData.light()), home: Scaffold(body: Center(child: child)));

ShapeBorder _shape(WidgetTester tester) =>
    tester.widget<Material>(find.descendant(of: find.byType(GiroCard), matching: find.byType(Material)).first).shape!;

Color _border(WidgetTester tester) => (_shape(tester) as RoundedRectangleBorder).side.color;

void main() {
  testWidgets('padrão: fundo da superfície, borda, canto e recuo dos tokens', (tester) async {
    await tester.pumpWidget(_app(const GiroCard(child: Text('Pedido 1042'))));
    final s = GiroCardSpec.of(tester.element(find.byType(GiroCard)));

    final material = tester.widget<Material>(
      find.descendant(of: find.byType(GiroCard), matching: find.byType(Material)).first,
    );
    expect(material.color, s.backgroundDefault);
    final shape = material.shape! as RoundedRectangleBorder;
    expect(shape.side.color, s.borderDefault);
    expect(shape.side.width, GiroCardSpec.borderWidth);
    expect(shape.borderRadius, BorderRadius.circular(GiroCardSpec.radius));

    final card = tester.getTopLeft(find.byType(GiroCard));
    final text = tester.getTopLeft(find.text('Pedido 1042'));
    expect(text - card, const Offset(GiroCardSpec.padding, GiroCardSpec.padding));
    expect(find.byType(InkWell), findsNothing);
  });

  testWidgets('filled: fundo rebaixado, sem borda visível', (tester) async {
    await tester.pumpWidget(_app(const GiroCard(variant: GiroCardVariant.filled, child: Text('Pedido'))));
    final s = GiroCardSpec.of(tester.element(find.byType(GiroCard)));

    final material = tester.widget<Material>(
      find.descendant(of: find.byType(GiroCard), matching: find.byType(Material)).first,
    );
    expect(material.color, s.backgroundFilled);
    expect(_border(tester), const Color(0x00000000));
  });

  testWidgets('clicável: chama o onTap, é botão e a borda fica da marca no hover', (tester) async {
    var taps = 0;
    await tester.pumpWidget(_app(GiroCard(onTap: () => taps++, child: const Text('Pedido'))));
    final s = GiroCardSpec.of(tester.element(find.byType(GiroCard)));

    await tester.tap(find.byType(GiroCard));
    expect(taps, 1);
    expect(
      tester.getSemantics(find.byType(InkWell)),
      matchesSemantics(isButton: true, hasTapAction: true, isFocusable: true, hasFocusAction: true, label: 'Pedido'),
    );

    expect(_border(tester), s.borderDefault);
    final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
    await mouse.addPointer(location: tester.getCenter(find.byType(GiroCard)));
    addTearDown(mouse.removePointer);
    await tester.pump();
    expect(_border(tester), s.borderHover);

    await mouse.moveTo(Offset.zero);
    await tester.pump();
    expect(_border(tester), s.borderDefault);
  });

  testWidgets('clicável: a borda fica da marca no foco do teclado', (tester) async {
    await tester.pumpWidget(_app(GiroCard(onTap: () {}, child: const Text('Pedido'))));
    final s = GiroCardSpec.of(tester.element(find.byType(GiroCard)));

    FocusManager.instance.highlightStrategy = FocusHighlightStrategy.alwaysTraditional;
    addTearDown(() => FocusManager.instance.highlightStrategy = FocusHighlightStrategy.automatic);
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(_border(tester), s.borderHover);
  });
}

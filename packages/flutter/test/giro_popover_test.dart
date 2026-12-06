import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pump(WidgetTester tester, Widget child) => tester.pumpWidget(MaterialApp(
      theme: applyGiroTheme(ThemeData.light()),
      home: Scaffold(body: Center(child: child)),
    ));

GiroPopover _popover({
  GiroPosition side = GiroPosition.bottom,
  GiroPopoverAlign align = GiroPopoverAlign.start,
  bool asAnchor = false,
  GiroPopoverController? controller,
  ValueChanged<bool>? onOpenChanged,
}) =>
    GiroPopover(
      side: side,
      align: align,
      asAnchor: asAnchor,
      controller: controller,
      onOpenChanged: onOpenChanged,
      content: const SizedBox(width: 120, height: 60, child: Text('Conteúdo')),
      builder: (context, popover) => TextButton(onPressed: popover.toggle, child: const Text('Abrir')),
    );

void main() {
  testWidgets('o gatilho abre e fecha; toque fora e Esc fecham', (tester) async {
    final changes = <bool>[];
    await _pump(tester, _popover(onOpenChanged: changes.add));

    expect(find.text('Conteúdo'), findsNothing);
    await tester.tap(find.text('Abrir'));
    await tester.pump();
    expect(find.text('Conteúdo'), findsOneWidget);

    await tester.tap(find.text('Abrir'));
    await tester.pump();
    expect(find.text('Conteúdo'), findsNothing);

    await tester.tap(find.text('Abrir'));
    await tester.pump();
    await tester.tapAt(Offset.zero);
    await tester.pump();
    expect(find.text('Conteúdo'), findsNothing);

    await tester.tap(find.text('Abrir'));
    await tester.pump();
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await tester.pump();
    expect(find.text('Conteúdo'), findsNothing);
    expect(changes, [true, false, true, false, true, false]);
  });

  testWidgets('a caixa fica no lado e no alinhamento pedidos, a 8 px', (tester) async {
    Future<(Rect, Rect)> rects(GiroPosition side, GiroPopoverAlign align) async {
      await _pump(tester, _popover(side: side, align: align));
      await tester.tap(find.text('Abrir'));
      await tester.pump();
      final trigger = tester.getRect(find.byType(TextButton));
      final box = tester.getRect(find.byType(DecoratedBox).last);
      await tester.tap(find.text('Abrir'));
      await tester.pump();
      return (trigger, box);
    }

    const gap = GiroTokens.spaceGapXs;
    var (t, b) = await rects(GiroPosition.bottom, GiroPopoverAlign.start);
    expect(b.top - t.bottom, gap);
    expect(b.left, t.left);

    (t, b) = await rects(GiroPosition.top, GiroPopoverAlign.end);
    expect(t.top - b.bottom, gap);
    expect(b.right, t.right);

    (t, b) = await rects(GiroPosition.left, GiroPopoverAlign.start);
    expect(t.left - b.right, gap);
    expect(b.top, t.top);

    (t, b) = await rects(GiroPosition.right, GiroPopoverAlign.center);
    expect(b.left - t.right, gap);
    expect(b.center.dy, t.center.dy);
  });

  testWidgets('caixa com o fundo, o canto e a sombra dos tokens', (tester) async {
    await _pump(tester, _popover());
    await tester.tap(find.text('Abrir'));
    await tester.pump();

    final box = tester.widget<DecoratedBox>(find.byType(DecoratedBox).last).decoration as BoxDecoration;
    expect(box.color, GiroPopoverSpec(GiroColorScheme.light()).background);
    expect(box.borderRadius, BorderRadius.circular(GiroPopoverSpec.radius));
    expect(box.boxShadow, GiroTokens.shadowOverlay);
  });

  testWidgets('âncora: abre pelo controle e não fecha com toque fora', (tester) async {
    final controller = GiroPopoverController();
    addTearDown(controller.dispose);
    await _pump(tester, _popover(asAnchor: true, controller: controller));

    controller.open();
    await tester.pump();
    expect(find.text('Conteúdo'), findsOneWidget);
    await tester.tapAt(Offset.zero);
    await tester.pump();
    expect(find.text('Conteúdo'), findsOneWidget);
    controller.close();
    await tester.pump();
    expect(find.text('Conteúdo'), findsNothing);
  });
}

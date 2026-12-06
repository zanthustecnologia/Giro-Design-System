import 'package:flutter/gestures.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('TabBar (${base.brightness.name}): altura, rótulos, traço e linha dos tokens', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(base),
          home: const DefaultTabController(
            length: 2,
            child: Scaffold(body: TabBar(tabs: [Tab(text: 'Dia'), Tab(text: 'Semana')])),
          ),
        ),
      );
      final context = tester.element(find.byType(TabBar));
      final s = GiroTabBarSpec.of(context);
      final theme = TabBarTheme.of(context);

      expect(tester.getSize(find.byType(TabBar)).height, GiroTabBarSpec.height);
      expect(theme.labelColor, s.labelColorSelected);
      expect(theme.unselectedLabelColor, s.labelColor);
      expect(theme.dividerColor, s.dividerColor);
      expect(theme.dividerHeight, GiroTabBarSpec.dividerWidth);
      final indicator = theme.indicator! as UnderlineTabIndicator;
      expect(indicator.borderSide, BorderSide(color: s.indicatorColor, width: GiroTabBarSpec.indicatorWidth));
      expect(theme.labelStyle!.fontSize, GiroTabBarSpec.labelFontSize);

      // A aba escolhida e a outra, já pintadas.
      Color? color(String text) => DefaultTextStyle.of(tester.element(find.text(text))).style.color;
      expect(color('Dia'), s.labelColorSelected);
      expect(color('Semana'), s.labelColor);

      expect(theme.overlayColor!.resolve({WidgetState.hovered}), s.backgroundHover);
      expect(theme.overlayColor!.resolve({WidgetState.pressed}), s.backgroundPressed);

      await tester.tap(find.text('Semana'));
      await tester.pumpAndSettle();
      expect(color('Semana'), s.labelColorSelected);
    });
  }

  testWidgets('a aba entrega ao InkWell o fundo de hover dos tokens', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        theme: applyGiroTheme(ThemeData.light()),
        home: const DefaultTabController(
          length: 2,
          child: Scaffold(body: TabBar(tabs: [Tab(text: 'Dia'), Tab(text: 'Semana')])),
        ),
      ),
    );
    final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
    await mouse.addPointer(location: tester.getCenter(find.text('Semana')));
    addTearDown(mouse.removePointer);
    await tester.pumpAndSettle();
    final s = GiroTabBarSpec.of(tester.element(find.byType(TabBar)));
    final ink = tester.widget<InkWell>(find.ancestor(of: find.text('Semana'), matching: find.byType(InkWell)).first);
    expect(ink.overlayColor!.resolve({WidgetState.hovered}), s.backgroundHover);
  });
}

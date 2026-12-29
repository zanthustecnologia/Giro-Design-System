import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

TextStyle _label(WidgetTester tester, String text) =>
    DefaultTextStyle.of(tester.element(find.text(text))).style.merge(tester.widget<Text>(find.text(text)).style);

Color? _icon(WidgetTester tester, IconData icon) => IconTheme.of(tester.element(find.byIcon(icon))).color;

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('NavigationRail (${base.brightness.name}): largura, fundo, indicador e cores dos tokens', (
      tester,
    ) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(base),
          home: Scaffold(
            body: Row(
              children: [
                NavigationRail(
                  selectedIndex: 0,
                  destinations: const [
                    NavigationRailDestination(icon: Icon(FluentIcons.home_24_regular), label: Text('Início')),
                    NavigationRailDestination(icon: Icon(FluentIcons.receipt_24_regular), label: Text('Pedidos')),
                  ],
                ),
              ],
            ),
          ),
        ),
      );
      final s = GiroNavigationRailSpec.of(tester.element(find.byType(NavigationRail)));

      expect(
        NavigationRailTheme.of(tester.element(find.byType(NavigationRail))).minWidth,
        GiroNavigationRailSpec.minWidth,
      );
      expect(tester.getSize(find.byType(NavigationRail)).width, greaterThan(GiroNavigationRailSpec.minWidth));
      final material = tester.widget<Material>(
        find.descendant(of: find.byType(NavigationRail), matching: find.byType(Material)).first,
      );
      expect(material.color, s.background);
      expect(material.elevation, 0);
      expect(tester.widget<NavigationIndicator>(find.byType(NavigationIndicator).first).color, s.indicatorBackground);

      expect(_icon(tester, FluentIcons.home_24_regular), s.iconColorSelected);
      expect(_icon(tester, FluentIcons.receipt_24_regular), s.iconColor);
      expect(_label(tester, 'Início').color, s.labelColorSelected);
      expect(_label(tester, 'Pedidos').color, s.labelColor);
      expect(_label(tester, 'Pedidos').fontSize, GiroNavigationRailSpec.labelFontSize);
    });

    testWidgets('NavigationDrawer (${base.brightness.name}): a caixa do Drawer do Giro e os destinos dos tokens', (
      tester,
    ) async {
      final key = GlobalKey<ScaffoldState>();
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(base),
          home: Scaffold(
            key: key,
            drawer: const NavigationDrawer(
              selectedIndex: 0,
              children: [
                NavigationDrawerDestination(icon: Icon(FluentIcons.home_24_regular), label: Text('Início')),
                NavigationDrawerDestination(icon: Icon(FluentIcons.receipt_24_regular), label: Text('Pedidos')),
                NavigationDrawerDestination(
                  icon: Icon(FluentIcons.person_24_regular),
                  label: Text('Conta'),
                  enabled: false,
                ),
              ],
            ),
          ),
        ),
      );
      key.currentState!.openDrawer();
      await tester.pumpAndSettle();

      final context = tester.element(find.byType(NavigationDrawer));
      final s = GiroNavigationDrawerSpec.of(context);
      final drawer = GiroDrawerSpec.of(context);

      final box = tester.widget<Material>(
        find.descendant(of: find.byType(Drawer), matching: find.byType(Material)).first,
      );
      expect(box.color, drawer.background);
      expect(box.elevation, 0);
      expect((box.shape! as RoundedRectangleBorder).side.color, drawer.border);
      expect(tester.getSize(find.byType(Drawer)).width, GiroNavigationDrawerSpec.width);

      expect(tester.widget<NavigationIndicator>(find.byType(NavigationIndicator).first).color, s.indicatorBackground);
      expect(_icon(tester, FluentIcons.home_24_regular), s.iconColorSelected);
      expect(_icon(tester, FluentIcons.receipt_24_regular), s.iconColor);
      expect(_icon(tester, FluentIcons.person_24_regular), s.iconColorDisabled);
      expect(_label(tester, 'Início').color, s.labelColorSelected);
      expect(_label(tester, 'Pedidos').color, s.labelColor);
      expect(_label(tester, 'Conta').color, s.labelColorDisabled);
      expect(_label(tester, 'Pedidos').fontSize, GiroNavigationDrawerSpec.labelFontSize);
      expect(
        tester.getSize(find.ancestor(of: find.text('Pedidos'), matching: find.byType(InkWell)).first).height,
        GiroNavigationDrawerSpec.itemHeight,
      );
    });
  }
}

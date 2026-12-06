import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _bar(ThemeData base, {int selected = 0}) => MaterialApp(
  theme: applyGiroTheme(base),
  home: Scaffold(
    bottomNavigationBar: NavigationBar(
      selectedIndex: selected,
      destinations: const [
        NavigationDestination(icon: Icon(FluentIcons.home_24_regular), label: 'Início'),
        NavigationDestination(icon: Icon(FluentIcons.receipt_24_regular), label: 'Pedidos'),
        NavigationDestination(icon: Icon(FluentIcons.person_24_regular), label: 'Conta', enabled: false),
      ],
    ),
  ),
);

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('NavigationBar (${base.brightness.name}): altura, fundo, indicador e cores dos tokens', (tester) async {
      await tester.pumpWidget(_bar(base));
      final s = GiroNavigationBarSpec.of(tester.element(find.byType(NavigationBar)));

      expect(tester.getSize(find.byType(NavigationBar)).height, GiroNavigationBarSpec.height);
      final material = tester.widget<Material>(
        find.descendant(of: find.byType(NavigationBar), matching: find.byType(Material)).first,
      );
      expect(material.color, s.background);
      expect(material.elevation, 0);

      final indicator = tester.widget<NavigationIndicator>(find.byType(NavigationIndicator).first);
      expect(indicator.color, s.indicatorBackground);

      Color? iconColor(IconData icon) => IconTheme.of(tester.element(find.byIcon(icon))).color;
      expect(iconColor(FluentIcons.home_24_regular), s.iconColorSelected);
      expect(iconColor(FluentIcons.receipt_24_regular), s.iconColor);
      expect(iconColor(FluentIcons.person_24_regular), s.iconColorDisabled);

      TextStyle label(String text) =>
          DefaultTextStyle.of(tester.element(find.text(text))).style.merge(tester.widget<Text>(find.text(text)).style);
      expect(label('Início').color, s.labelColorSelected);
      expect(label('Pedidos').color, s.labelColor);
      expect(label('Conta').color, s.labelColorDisabled);
      expect(label('Pedidos').fontSize, GiroNavigationBarSpec.labelFontSize);
      expect(label('Pedidos').fontWeight, GiroNavigationBarSpec.labelFontWeight);
    });
  }
}

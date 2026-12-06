import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('AppBar (${base.brightness.name}): altura, fundo, linha de baixo e título dos tokens', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(base),
          home: Scaffold(
            appBar: AppBar(leading: const BackButton(), title: const Text('Pedidos')),
            body: ListView(children: [for (var i = 0; i < 40; i++) ListTile(title: Text('Item $i'))]),
          ),
        ),
      );
      final s = GiroAppBarSpec.of(tester.element(find.byType(AppBar)));

      expect(tester.getSize(find.byType(AppBar)).height, GiroAppBarSpec.height);
      final material = tester.widget<Material>(
        find.descendant(of: find.byType(AppBar), matching: find.byType(Material)).first,
      );
      expect(material.color, s.background);
      expect(material.elevation, 0);
      expect((material.shape! as Border).bottom, BorderSide(color: s.border, width: GiroAppBarSpec.borderWidth));

      final title = tester.widget<DefaultTextStyle>(
        find.ancestor(of: find.text('Pedidos'), matching: find.byType(DefaultTextStyle)).first,
      );
      expect(title.style.color, s.titleColor);
      expect(title.style.fontSize, GiroAppBarSpec.titleFontSize);
      expect(title.style.fontWeight, GiroAppBarSpec.titleFontWeight);
      expect(tester.getTopLeft(find.text('Pedidos')).dx, lessThan(tester.getSize(find.byType(AppBar)).width / 2));

      expect(find.byIcon(FluentIcons.arrow_left_24_regular), findsOneWidget);
      expect(IconTheme.of(tester.element(find.byIcon(FluentIcons.arrow_left_24_regular))).color, s.iconColor);

      // Rolar por baixo não muda a cor nem dá sombra.
      await tester.drag(find.byType(ListView), const Offset(0, -400));
      await tester.pumpAndSettle();
      final scrolled = tester.widget<Material>(
        find.descendant(of: find.byType(AppBar), matching: find.byType(Material)).first,
      );
      expect(scrolled.color, s.background);
      expect(scrolled.elevation, 0);
    });
  }
}

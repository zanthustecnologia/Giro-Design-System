import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/gestures.dart' show PointerDeviceKind;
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

  testWidgets('AppBar: o voltar tem a forma e o tamanho das ações (GiroButton.bar)', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        theme: applyGiroTheme(ThemeData.light()),
        home: Scaffold(
          appBar: AppBar(
            leading: const BackButton(),
            title: const Text('Pedidos'),
            actions: [
              GiroButton.bar(text: 'Buscar', icon: const Icon(FluentIcons.search_24_regular), onPressed: () {}),
            ],
          ),
        ),
      ),
    );

    Material surface(Finder button) => tester.widget<Material>(
          find.descendant(of: button, matching: find.byType(Material)).first,
        );
    final back = surface(find.byType(BackButton));
    final action = surface(find.byType(GiroButton));
    expect(back.shape, action.shape);
    expect(back.shape, isA<RoundedRectangleBorder>());
    expect(
      tester.getSize(find.descendant(of: find.byType(BackButton), matching: find.byType(Material)).first),
      tester.getSize(find.descendant(of: find.byType(GiroButton), matching: find.byType(Material)).first),
    );

    // O hover pinta o mesmo fundo nos dois.
    final s = GiroButtonSpec.of(tester.element(find.byType(AppBar)));
    final gesture = await tester.createGesture(kind: PointerDeviceKind.mouse);
    await gesture.addPointer(location: tester.getCenter(find.byType(BackButton)));
    await tester.pumpAndSettle();
    expect(surface(find.byType(BackButton)).color, s.textBackgroundHover);
    await gesture.moveTo(tester.getCenter(find.byType(GiroButton)));
    await tester.pumpAndSettle();
    expect(surface(find.byType(GiroButton)).color, s.textBackgroundHover);
  });
}

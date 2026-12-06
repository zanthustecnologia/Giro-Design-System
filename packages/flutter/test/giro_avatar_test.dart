import 'dart:typed_data';

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pump(WidgetTester tester, Widget child) => tester.pumpWidget(MaterialApp(
      theme: applyGiroTheme(ThemeData.light()),
      home: Scaffold(body: Center(child: child)),
    ));

void main() {
  final spec = GiroAvatarSpec(GiroColorScheme.light());

  testWidgets('iniciais: dois caracteres, no tamanho e na cor dos tokens', (tester) async {
    await _pump(tester, const GiroAvatar(text: 'Ana Maria'));

    expect(find.text('An'), findsOneWidget);
    expect(tester.getSize(find.byType(GiroAvatar)), const Size.square(GiroAvatarSpec.lgSize));
    final text = tester.widget<Text>(find.text('An'));
    expect(text.style!.fontSize, GiroAvatarSpec.lgFontSize);
    expect(text.style!.color, spec.color);
    expect(tester.widget<ColoredBox>(find.byType(ColoredBox).last).color, spec.background);
  });

  testWidgets('sm e ícone', (tester) async {
    await _pump(tester, const GiroAvatar(icon: FluentIcons.person_24_regular, size: GiroSize.sm));

    expect(tester.getSize(find.byType(GiroAvatar)), const Size.square(GiroAvatarSpec.smSize));
    expect(tester.widget<Icon>(find.byType(Icon)).size, GiroAvatarSpec.smIconSize);
  });

  testWidgets('foto que falha mostra o texto', (tester) async {
    await _pump(tester, GiroAvatar(image: MemoryImage(Uint8List(0)), text: 'AM'));
    await tester.pumpAndSettle();
    tester.takeException();

    expect(find.text('AM'), findsOneWidget);
  });

  testWidgets('leitor de tela: o nome dado ou o texto', (tester) async {
    final handle = tester.ensureSemantics();
    await _pump(tester, const Column(children: [
      GiroAvatar(text: 'AM'),
      GiroAvatar(icon: FluentIcons.person_24_regular, semanticLabel: 'Perfil'),
    ]));

    expect(find.bySemanticsLabel('AM'), findsOneWidget);
    expect(find.bySemanticsLabel('Perfil'), findsOneWidget);
    handle.dispose();
  });
}

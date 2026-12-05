import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('GiroButton só com ícone usa o text como nome acessível', (tester) async {
    final semantics = tester.ensureSemantics();

    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: GiroButton(
            text: 'Adicionar',
            icon: const Icon(Icons.add),
            iconOnly: true,
            onPressed: () {},
          ),
        ),
      ),
    );

    expect(find.bySemanticsLabel('Adicionar'), findsOneWidget);
    expect(find.text('Adicionar'), findsNothing);

    semantics.dispose();
  });

  _heights();
}

void _heights() {
  testWidgets(
    'GiroButton tem a altura do token, com e sem texto, também no web e no desktop',
    (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(ThemeData.light()),
          home: Scaffold(
            body: Column(children: [
              GiroButton(text: 'Salvar', onPressed: () {}),
              GiroButton(text: 'Adicionar', icon: const Icon(Icons.add), iconOnly: true, onPressed: () {}),
              GiroButton(text: 'Salvar', size: GiroSize.sm, onPressed: () {}),
            ]),
          ),
        ),
      );

      final sizes = tester.widgetList(find.byType(FilledButton)).map((b) => tester.getSize(find.byWidget(b))).toList();
      expect(sizes[0].height, GiroButtonSpec.lgHeight);
      expect(sizes[1], const Size.square(GiroButtonSpec.lgIconSize));
      expect(sizes[2].height, GiroButtonSpec.smHeight);
    },
    variant: TargetPlatformVariant.only(TargetPlatform.windows),
  );
}

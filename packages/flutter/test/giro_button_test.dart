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
}

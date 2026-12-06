import 'dart:ui' show Tristate;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

// A acessibilidade dos campos segue a do React: o rótulo dá nome ao campo, a ajuda e o erro o
// descrevem, o campo se marca obrigatório e inválido, e o erro é anunciado quando aparece.

Widget _app(Widget child, {double textScale = 1}) => MaterialApp(
      theme: applyGiroTheme(ThemeData.light()),
      home: MediaQuery.withClampedTextScaling(
        minScaleFactor: textScale,
        maxScaleFactor: textScale,
        child: Scaffold(body: Center(child: SizedBox(width: 320, child: child))),
      ),
    );

const _items = [
  GiroSelectItem(value: 'sp', label: 'São Paulo'),
  GiroSelectItem(value: 'rj', label: 'Rio de Janeiro'),
];

void main() {
  testWidgets('campo de texto: nome, ajuda e obrigatório num nó só', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(_app(const GiroTextField(
      label: 'E-mail',
      hintText: 'voce@empresa.com',
      helperText: 'Usado para o login',
      required: true,
    )));

    final data = tester.getSemantics(find.byType(TextField)).getSemanticsData();
    expect(data.label, startsWith('E-mail'));
    expect(data.hint, 'Usado para o login');
    expect(data.flagsCollection.isTextField, isTrue);
    expect(data.flagsCollection.isRequired, Tristate.isTrue);
    expect(data.validationResult, SemanticsValidationResult.valid);
    // O rótulo e a ajuda visíveis não viram nós à parte.
    expect(find.bySemanticsLabel('E-mail *'), findsNothing);
    expect(find.bySemanticsLabel('Usado para o login'), findsNothing);
    semantics.dispose();
  });

  testWidgets('campo com erro: inválido, e o erro é anunciado', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(_app(const GiroTextField(label: 'E-mail', helperText: 'Ajuda', errorText: 'E-mail inválido')));

    final data = tester.getSemantics(find.byType(TextField)).getSemanticsData();
    expect(data.hint, 'E-mail inválido');
    expect(data.validationResult, SemanticsValidationResult.invalid);
    final message = tester.getSemantics(find.text('E-mail inválido')).getSemanticsData();
    expect(message.flagsCollection.isLiveRegion, isTrue);
    semantics.dispose();
  });

  testWidgets('select: botão com nome, valor e estado fechado', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(_app(const GiroSelect<String>(
      label: 'Estado',
      hintText: 'Escolha',
      helperText: 'Onde fica a loja',
      required: true,
      items: _items,
      selections: ['sp'],
    )));

    final finder = find.bySemanticsLabel(RegExp('^Estado'));
    final data = tester.getSemantics(finder).getSemanticsData();
    expect(data.flagsCollection.isButton, isTrue);
    expect(data.value, 'São Paulo');
    expect(data.hint, contains('Onde fica a loja'));
    expect(data.flagsCollection.isRequired, Tristate.isTrue);
    expect(data.flagsCollection.isExpanded, Tristate.isFalse);
    semantics.dispose();
  });

  testWidgets('select controlado de fora: o pai troca e limpa a escolha', (tester) async {
    Widget select(List<String> selections) =>
        _app(GiroSelect<String>(label: 'Estado', hintText: 'Escolha', items: _items, selections: selections));

    await tester.pumpWidget(select(const ['sp']));
    expect(find.text('São Paulo'), findsOneWidget);

    await tester.pumpWidget(select(const ['rj']));
    expect(find.text('Rio de Janeiro'), findsOneWidget);

    await tester.pumpWidget(select(const []));
    expect(find.text('Escolha'), findsOneWidget);
    expect(find.text('Rio de Janeiro'), findsNothing);
  });

  testWidgets('texto a 200%: os campos desenham sem estourar', (tester) async {
    await tester.pumpWidget(_app(
      const Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          GiroTextField(label: 'E-mail', hintText: 'voce@empresa.com', helperText: 'Ajuda', errorText: 'Erro'),
          GiroSelect<String>(label: 'Estado', hintText: 'Escolha', items: _items, selections: ['sp']),
        ],
      ),
      textScale: 2,
    ));
    expect(tester.takeException(), isNull);
    // A altura do campo é a do token: a linha de texto aumentada ainda cabe nela.
    expect(tester.getSize(find.byType(EditableText)).height, lessThanOrEqualTo(GiroTextFieldSpec.height));
    expect(tester.getSize(find.text('São Paulo')).height, lessThanOrEqualTo(GiroSelectSpec.height));
  });
}

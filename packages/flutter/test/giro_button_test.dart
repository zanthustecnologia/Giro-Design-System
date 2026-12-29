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
  loadingTests();
  barTests();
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

final _spinner = find.descendant(of: find.byType(GiroButton), matching: find.byType(RotationTransition));

Widget _loadingApp(Widget button, {bool still = false}) => MaterialApp(
  theme: applyGiroTheme(ThemeData.light()),
  home: MediaQuery(data: MediaQueryData(disableAnimations: still), child: Scaffold(body: Center(child: button))),
);

void loadingTests() {
  testWidgets('carregando: spinner no lugar do texto, mesma largura, nome acessível e sem toque', (tester) async {
    var taps = 0;
    await tester.pumpWidget(_loadingApp(GiroButton(text: 'Salvar', onPressed: () => taps++)));
    final idle = tester.getSize(find.byType(GiroButton));

    await tester.pumpWidget(_loadingApp(GiroButton(text: 'Salvar', loading: true, onPressed: () => taps++)));
    await tester.pump(const Duration(milliseconds: 100));
    expect(tester.getSize(find.byType(GiroButton)), idle);
    expect(_spinner, findsOneWidget);
    expect(find.bySemanticsLabel('Salvar'), findsOneWidget);

    await tester.tap(find.byType(GiroButton), warnIfMissed: false);
    expect(taps, 0);

    // Mantém as cores do botão habilitado.
    final button = tester.widget<FilledButton>(find.byType(FilledButton));
    expect(button.onPressed, isNotNull);
  });

  testWidgets('carregando, o spinner gira; com a redução de movimento, fica parado', (tester) async {
    await tester.pumpWidget(_loadingApp(GiroButton(text: 'Salvar', loading: true, onPressed: () {})));
    await tester.pump(const Duration(milliseconds: 250));
    final turning = tester.widget<RotationTransition>(_spinner).turns.value;
    expect(turning, greaterThan(0));

    await tester.pumpWidget(_loadingApp(GiroButton(text: 'Salvar', loading: true, onPressed: () {}), still: true));
    final stopped = tester.widget<RotationTransition>(_spinner).turns.value;
    await tester.pump(const Duration(milliseconds: 250));
    expect(tester.widget<RotationTransition>(_spinner).turns.value, stopped);
  });

  testWidgets('desabilitado e carregando: fica desabilitado', (tester) async {
    await tester.pumpWidget(_loadingApp(GiroButton(text: 'Salvar', loading: true, enabled: false, onPressed: () {})));
    expect(tester.widget<FilledButton>(find.byType(FilledButton)).onPressed, isNull);
    expect(_spinner, findsNothing);
  });
}

void barTests() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('GiroButton.bar (${base.brightness.name}): no AppBar, o ícone no tamanho e na cor do voltar', (
      tester,
    ) async {
      final semantics = tester.ensureSemantics();
      var taps = 0;
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(base),
          home: Scaffold(
            appBar: AppBar(
              leading: BackButton(onPressed: () {}),
              title: const Text('Pedidos'),
              actions: [GiroButton.bar(text: 'Buscar', icon: const Icon(Icons.search), onPressed: () => taps++)],
            ),
          ),
        ),
      );
      final s = GiroAppBarSpec.of(tester.element(find.byType(AppBar)));
      final action = IconTheme.of(tester.element(find.byIcon(Icons.search)));
      final back = IconTheme.of(tester.element(find.byType(BackButtonIcon)));

      expect(action.color, s.iconColor);
      expect(action.size, back.size);
      expect(action.color, back.color);
      expect(tester.getSize(find.byType(TextButton)), const Size.square(GiroButtonSpec.lgIconSize));
      expect(find.bySemanticsLabel('Buscar'), findsOneWidget);

      await tester.tap(find.byIcon(Icons.search));
      expect(taps, 1);
      semantics.dispose();
    });
  }

  testWidgets('GiroButton.bar desabilitado não responde e usa a cor de desabilitado', (tester) async {
    var taps = 0;
    await tester.pumpWidget(
      MaterialApp(
        theme: applyGiroTheme(ThemeData.light()),
        home: Scaffold(
          appBar: AppBar(
            actions: [
              GiroButton.bar(text: 'Buscar', icon: const Icon(Icons.search), enabled: false, onPressed: () => taps++),
            ],
          ),
        ),
      ),
    );
    final spec = GiroButtonSpec.of(tester.element(find.byType(AppBar)));
    expect(IconTheme.of(tester.element(find.byIcon(Icons.search))).color, spec.textColorDisabled);
    await tester.tap(find.byIcon(Icons.search), warnIfMissed: false);
    expect(taps, 0);
  });
}

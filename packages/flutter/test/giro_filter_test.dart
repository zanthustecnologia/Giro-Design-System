import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pump(WidgetTester tester, Widget child) => tester.pumpWidget(MaterialApp(
      theme: applyGiroTheme(ThemeData.light()),
      home: Scaffold(body: Center(child: child)),
    ));

const _items = [
  GiroFilterItem(id: 'bebidas', text: 'Bebidas'),
  GiroFilterItem(id: 'mercearia', text: 'Mercearia'),
  GiroFilterItem(id: 'padaria', text: 'Padaria', disabled: true),
];

const _many = [
  ..._items,
  GiroFilterItem(id: 'limpeza', text: 'Limpeza'),
  GiroFilterItem(id: 'hortifruti', text: 'Hortifrúti'),
];

/// Um filtro que guarda o que foi aplicado, como num app.
class _Host extends StatefulWidget {
  const _Host({required this.type, required this.items, required this.applied});

  final GiroFilterType type;
  final List<GiroFilterItem> items;
  final List<List<String>> applied;

  @override
  State<_Host> createState() => _HostState();
}

class _HostState extends State<_Host> {
  List<String> _ids = const [];

  @override
  Widget build(BuildContext context) => GiroFilter(
        text: 'Categoria',
        type: widget.type,
        items: widget.items,
        selectedIds: _ids,
        onApply: (ids) {
          widget.applied.add(ids);
          setState(() => _ids = ids);
        },
      );
}

void main() {
  testWidgets('vários: marca, aplica e o botão mostra o primeiro e +N', (tester) async {
    final applied = <List<String>>[];
    await _pump(tester, _Host(type: GiroFilterType.multiple, items: _items, applied: applied));

    await tester.tap(find.text('Categoria'));
    await tester.pumpAndSettle();
    expect(find.byType(BottomSheet), findsOneWidget);
    expect(find.byType(Checkbox), findsNWidgets(3));
    expect(find.byType(GiroSearch), findsNothing);

    await tester.tap(find.text('Mercearia'));
    await tester.tap(find.text('Bebidas'));
    await tester.tap(find.text('Padaria'));
    await tester.pump();
    await tester.tap(find.text('Aplicar'));
    await tester.pumpAndSettle();

    expect(applied, [
      ['bebidas', 'mercearia'],
    ]);
    expect(find.byType(BottomSheet), findsNothing);
    expect(find.text('Bebidas'), findsOneWidget);
    expect(find.text('+1'), findsOneWidget);
  });

  testWidgets('um: escolher outro troca, e o escolhido fica na cor da marca', (tester) async {
    final applied = <List<String>>[];
    await _pump(tester, _Host(type: GiroFilterType.single, items: _items, applied: applied));

    await tester.tap(find.text('Categoria'));
    await tester.pumpAndSettle();
    expect(find.byType(Checkbox), findsNothing);
    await tester.tap(find.text('Bebidas'));
    await tester.tap(find.text('Mercearia'));
    await tester.pump();
    final color = tester.widget<Text>(find.text('Mercearia')).style!.color;
    expect(color, GiroFilterSpec(GiroColorScheme.light()).itemColorSelected);

    await tester.tap(find.text('Aplicar'));
    await tester.pumpAndSettle();
    expect(applied.single, ['mercearia']);
  });

  testWidgets('fechar sem aplicar descarta; Limpar aplica a lista vazia sem fechar', (tester) async {
    final applied = <List<String>>[];
    await _pump(tester, _Host(type: GiroFilterType.multiple, items: _items, applied: applied));

    await tester.tap(find.text('Categoria'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Bebidas'));
    await tester.tap(find.byIcon(FluentIcons.dismiss_16_regular));
    await tester.pumpAndSettle();
    expect(applied, isEmpty);
    expect(find.text('Categoria'), findsOneWidget);

    await tester.tap(find.text('Categoria'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Limpar'));
    await tester.pumpAndSettle();
    expect(applied.single, isEmpty);
    expect(find.byType(BottomSheet), findsOneWidget);
  });

  testWidgets('busca com mais de 4 itens e "Nenhum resultado encontrado"', (tester) async {
    await _pump(tester, const _Host(type: GiroFilterType.multiple, items: _many, applied: []));

    await tester.tap(find.text('Categoria'));
    await tester.pumpAndSettle();
    expect(find.byType(GiroSearch), findsOneWidget);

    await tester.enterText(find.byType(TextField), 'pada');
    await tester.pump();
    expect(find.text('Padaria'), findsOneWidget);
    expect(find.text('Bebidas'), findsNothing);

    await tester.enterText(find.byType(TextField), 'xyz');
    await tester.pump();
    expect(find.text('Nenhum resultado encontrado'), findsOneWidget);
  });

  testWidgets('item na altura do token', (tester) async {
    await _pump(tester, const _Host(type: GiroFilterType.single, items: _items, applied: []));
    await tester.tap(find.text('Categoria'));
    await tester.pumpAndSettle();

    final item = find.ancestor(of: find.text('Bebidas'), matching: find.byType(InkWell)).first;
    expect(tester.getSize(item).height, GiroFilterSpec.itemHeight);
  });

  testWidgets('data: abre o showDatePicker, mostra a data e limpa', (tester) async {
    DateTime? picked;
    var cleared = 0;
    await _pump(tester, StatefulBuilder(
      builder: (context, setState) => GiroFilter(
        text: 'Data',
        type: GiroFilterType.calendar,
        selectedDate: picked,
        minDate: DateTime(2026, 12),
        maxDate: DateTime(2026, 12, 31),
        onDateSelect: (d) => setState(() => picked = d),
        onClearDate: () => setState(() {
          cleared++;
          picked = null;
        }),
      ),
    ));

    expect(find.byIcon(FluentIcons.calendar_16_regular), findsOneWidget);
    await tester.tap(find.text('Data'));
    await tester.pumpAndSettle();
    expect(find.byType(DatePickerDialog), findsOneWidget);
    await tester.tap(find.text('15'));
    await tester.tap(find.text('OK'));
    await tester.pumpAndSettle();
    expect(picked, DateTime(2026, 12, 15));
    // A data no formato do idioma do app (o toLocaleDateString do React).
    final localizations = MaterialLocalizations.of(tester.element(find.byWidgetPredicate((w) => w is GiroFilter)));
    expect(find.text(localizations.formatCompactDate(DateTime(2026, 12, 15))), findsOneWidget);

    await tester.tap(find.bySemanticsLabel('Limpar data'));
    await tester.pump();
    expect(cleared, 1);
    expect(find.text('Data'), findsOneWidget);
  });

  testWidgets('combinado: badge com o total, conteúdo do app, Aplicar e Limpar', (tester) async {
    var applied = 0;
    var cleared = 0;
    await _pump(tester, GiroFilter.combined(
      appliedCount: 2,
      onApply: () => applied++,
      onClear: () => cleared++,
      child: const Text('Filtros do app'),
    ));

    expect(find.text('2'), findsOneWidget);
    expect(find.byIcon(FluentIcons.filter_16_regular), findsOneWidget);
    await tester.tap(find.text('Filtrar'));
    await tester.pumpAndSettle();
    expect(find.text('Filtros do app'), findsOneWidget);

    await tester.tap(find.text('Limpar'));
    await tester.pump();
    expect(cleared, 1);
    await tester.tap(find.text('Aplicar'));
    await tester.pumpAndSettle();
    expect(applied, 1);
    expect(find.text('Filtros do app'), findsNothing);
  });

  testWidgets('desabilitado: não abre', (tester) async {
    await _pump(tester, const GiroFilter(text: 'Categoria', items: _items, enabled: false));

    await tester.tap(find.text('Categoria'), warnIfMissed: false);
    await tester.pumpAndSettle();
    expect(find.byType(BottomSheet), findsNothing);
  });
}

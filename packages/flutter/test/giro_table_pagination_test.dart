import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart' show TextButton;
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

/// Uma tabela paginada com o estado do teste.
Future<({List<int> pages, List<int> sizes})> _pump(
  WidgetTester tester, {
  int totalItems = 25,
  int page = 1,
  bool sizes = true,
  ThemeData? base,
}) async {
  final calls = (pages: <int>[], sizes: <int>[]);
  await tester.pumpWidget(
    MaterialApp(
      theme: applyGiroTheme(base ?? ThemeData.light()),
      home: Scaffold(
        body: SingleChildScrollView(
          child: GiroTablePagination(
            totalItems: totalItems,
            page: page,
            pageSize: 10,
            onPageChange: calls.pages.add,
            onPageSizeChange: sizes ? calls.sizes.add : null,
            table: DataTable(
              columns: const [DataColumn(label: Text('Produto'))],
              rows: const [
                DataRow(cells: [DataCell(Text('Arroz'))]),
              ],
            ),
          ),
        ),
      ),
    ),
  );
  return calls;
}

final _prev = find.ancestor(of: find.byIcon(FluentIcons.chevron_left_16_regular), matching: find.byType(TextButton));
final _next = find.ancestor(of: find.byIcon(FluentIcons.chevron_right_16_regular), matching: find.byType(TextButton));

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('GiroTablePagination (${base.brightness.name}): o rodapé dos tokens, colado na tabela', (tester) async {
      await _pump(tester, base: base);
      final context = tester.element(find.byType(DataTable));
      final s = GiroTableSpec.of(context);

      // A tabela perde o canto de baixo; o rodapé tem o fundo, a altura e o canto de baixo.
      final table = DataTableTheme.of(context).decoration! as BoxDecoration;
      expect(table.borderRadius, const BorderRadius.vertical(top: Radius.circular(GiroTableSpec.radius)));
      final footer = tester.widget<Container>(
        find.ancestor(of: find.text('1 de 3'), matching: find.byType(Container)).first,
      );
      final box = footer.decoration! as BoxDecoration;
      expect(box.color, s.paginationBackground);
      expect(box.borderRadius, const BorderRadius.vertical(bottom: Radius.circular(GiroTableSpec.radius)));
      expect(
        tester.getSize(find.ancestor(of: find.text('1 de 3'), matching: find.byType(Container)).first).height,
        GiroTableSpec.paginationHeight,
      );
      expect(tester.widget<Text>(find.text('1 de 3')).style!.fontSize, GiroTableSpec.paginationFontSize);
    });
  }

  testWidgets('GiroTablePagination: "1 de 3", anterior desabilitado e próxima chama a página 2', (tester) async {
    final calls = await _pump(tester);
    expect(find.text('Itens por página'), findsOneWidget);
    expect(tester.widget<TextButton>(_prev).onPressed, isNull);
    await tester.tap(_next);
    expect(calls.pages, [2]);
  });

  testWidgets('GiroTablePagination: na última página, próxima desabilitada', (tester) async {
    final calls = await _pump(tester, page: 3);
    expect(find.text('3 de 3'), findsOneWidget);
    expect(tester.widget<TextButton>(_next).onPressed, isNull);
    await tester.tap(_prev);
    expect(calls.pages, [2]);
  });

  testWidgets('GiroTablePagination: sem itens, "0 páginas" e os dois botões desabilitados', (tester) async {
    await _pump(tester, totalItems: 0);
    expect(find.text('0 páginas'), findsOneWidget);
    expect(tester.widget<TextButton>(_prev).onPressed, isNull);
    expect(tester.widget<TextButton>(_next).onPressed, isNull);
  });

  testWidgets('GiroTablePagination: o seletor abre as opções e devolve a escolhida', (tester) async {
    final calls = await _pump(tester);
    await tester.tap(find.text('10'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('25'));
    await tester.pumpAndSettle();
    expect(calls.sizes, [25]);
  });

  testWidgets('GiroTablePagination: sem onPageSizeChange, sem seletor', (tester) async {
    await _pump(tester, sizes: false);
    expect(find.text('Itens por página'), findsNothing);
  });

  testWidgets('GiroTablePagination: os botões têm nome para o leitor de tela', (tester) async {
    final semantics = tester.ensureSemantics();
    await _pump(tester);
    expect(find.bySemanticsLabel('Página anterior'), findsOneWidget);
    expect(find.bySemanticsLabel('Próxima página'), findsOneWidget);
    expect(find.bySemanticsLabel(RegExp('^Itens por página')), findsOneWidget);
    semantics.dispose();
  });
}

import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

const _produtos = [
  ('Café torrado 500 g', 'Mercearia', 42),
  ('Leite integral 1 L', 'Laticínios', 128),
  ('Pão de forma', 'Padaria', 17),
  ('Arroz 5 kg', 'Mercearia', 64),
  ('Feijão carioca 1 kg', 'Mercearia', 35),
  ('Queijo muçarela', 'Laticínios', 9),
];

/// A tabela do React (TableV2) no Flutter: o DataTable com o tema do Giro. Guarda a seleção e a
/// ordem, para o Playground responder ao toque.
class _Tabela extends StatefulWidget {
  const _Tabela({
    required this.rows,
    required this.selectable,
    required this.sortable,
    required this.disabledRow,
    super.key,
  });

  final int rows;
  final bool selectable;
  final bool sortable;
  final bool disabledRow;

  @override
  State<_Tabela> createState() => _TabelaState();
}

class _TabelaState extends State<_Tabela> {
  final _selected = <String>{};
  bool _ascending = true;

  @override
  Widget build(BuildContext context) {
    final rows = _produtos.take(widget.rows).toList();
    if (widget.sortable) rows.sort((a, b) => _ascending ? a.$3.compareTo(b.$3) : b.$3.compareTo(a.$3));
    return ClipRRect(
      borderRadius: BorderRadius.circular(GiroTableSpec.radius),
      child: DataTable(
        showCheckboxColumn: widget.selectable,
        sortColumnIndex: widget.sortable ? 2 : null,
        sortAscending: _ascending,
        columns: [
          const DataColumn(label: Text('Produto')),
          const DataColumn(label: Text('Seção')),
          DataColumn(
            label: const Text('Estoque'),
            numeric: true,
            onSort: widget.sortable ? (_, asc) => setState(() => _ascending = asc) : null,
          ),
        ],
        rows: [
          for (final (index, (nome, secao, estoque)) in rows.indexed)
            DataRow(
              selected: _selected.contains(nome),
              onSelectChanged: widget.selectable && !(widget.disabledRow && index == 0)
                  ? (on) => setState(() => on! ? _selected.add(nome) : _selected.remove(nome))
                  : null,
              cells: [DataCell(Text(nome)), DataCell(Text(secao)), DataCell(Text('$estoque'))],
            ),
        ],
      ),
    );
  }
}

Widget _wrap(Widget child) => Padding(
      padding: const EdgeInsets.all(24),
      child: SingleChildScrollView(scrollDirection: Axis.horizontal, child: child),
    );

WidgetbookComponent tableStory() {
  return WidgetbookComponent(
    name: 'Table',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final rows = context.knobs.int.slider(
            label: 'rows',
            description: react('data'),
            initialValue: 4,
            min: 1,
            max: _produtos.length,
          );
          final selectable = context.knobs.boolean(
            label: 'onSelectChanged',
            description: react('rowSelection'),
          );
          final disabledRow = context.knobs.boolean(
            label: 'onSelectChanged: null na 1ª linha',
            description: react('rowSelection.disabled'),
          );
          final sortable = context.knobs.boolean(label: 'onSort', description: react('enableSorting'));
          return _wrap(
            _Tabela(
              key: ValueKey((selectable, sortable, disabledRow)),
              rows: rows,
              selectable: selectable,
              sortable: sortable,
              disabledRow: disabledRow,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Com seleção e ordem',
        builder: (context) => _wrap(
          const _Tabela(rows: 4, selectable: true, sortable: true, disabledRow: false),
        ),
      ),
    ],
  );
}

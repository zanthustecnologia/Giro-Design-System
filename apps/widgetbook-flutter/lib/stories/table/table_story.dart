import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _produtos = [
  ('Café torrado 500 g', 'Mercearia', 42),
  ('Leite integral 1 L', 'Laticínios', 128),
  ('Pão de forma', 'Padaria', 17),
  ('Arroz 5 kg', 'Mercearia', 64),
];

/// A tabela do React (TableV2) no Flutter: o DataTable com o tema do Giro.
class _Tabela extends StatefulWidget {
  const _Tabela({required this.selectable, required this.sortable, super.key});

  final bool selectable;
  final bool sortable;

  @override
  State<_Tabela> createState() => _TabelaState();
}

class _TabelaState extends State<_Tabela> {
  final _selected = <String>{};
  bool _ascending = true;

  @override
  Widget build(BuildContext context) {
    final rows = [..._produtos]..sort((a, b) => _ascending ? a.$3.compareTo(b.$3) : b.$3.compareTo(a.$3));
    return ClipRRect(
      borderRadius: BorderRadius.circular(GiroTableSpec.radius),
      child: DataTable(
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
          for (final (nome, secao, estoque) in rows)
            DataRow(
              selected: _selected.contains(nome),
              onSelectChanged: widget.selectable
                  ? (on) => setState(() => on! ? _selected.add(nome) : _selected.remove(nome))
                  : null,
              cells: [DataCell(Text(nome)), DataCell(Text(secao)), DataCell(Text('$estoque'))],
            ),
        ],
      ),
    );
  }
}

WidgetbookComponent tableStory() {
  return WidgetbookComponent(
    name: 'Table',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final selectable = context.knobs.boolean(label: 'Seleção', initialValue: false);
          final sortable = context.knobs.boolean(label: 'Ordenar estoque', initialValue: false);
          return Center(
            child: SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: _Tabela(key: ValueKey((selectable, sortable)), selectable: selectable, sortable: sortable),
            ),
          );
        },
      ),
    ],
  );
}

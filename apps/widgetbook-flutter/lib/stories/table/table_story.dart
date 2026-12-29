import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _produtos = [
  ('Café torrado 500 g', 'Mercearia', 42),
  ('Leite integral 1 L', 'Laticínios', 128),
  ('Pão de forma', 'Padaria', 17),
  ('Arroz 5 kg', 'Mercearia', 64),
  ('Feijão carioca 1 kg', 'Mercearia', 35),
  ('Queijo muçarela', 'Laticínios', 9),
];

/// A Table: o DataTable com o tema do Giro. Guarda a seleção e a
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

/// Muitos produtos, para paginar.
final _many = [
  for (var i = 1; i <= 23; i++) ('Produto ${i.toString().padLeft(2, '0')}', i.isEven ? 'Mercearia' : 'Bebidas', i * 7 % 50),
];

/// A tabela paginada, com a página e os itens por página no estado.
class _Paginada extends StatefulWidget {
  const _Paginada();

  @override
  State<_Paginada> createState() => _PaginadaState();
}

class _PaginadaState extends State<_Paginada> {
  var _page = 1;
  var _pageSize = 10;

  @override
  Widget build(BuildContext context) {
    final rows = _many.skip((_page - 1) * _pageSize).take(_pageSize);
    return GiroTablePagination(
      totalItems: _many.length,
      page: _page,
      pageSize: _pageSize,
      pageSizeOptions: const [5, 10, 25],
      onPageChange: (page) => setState(() => _page = page),
      onPageSizeChange: (size) => setState(() {
        _pageSize = size;
        _page = 1;
      }),
      table: DataTable(
        columns: const [
          DataColumn(label: Text('Produto')),
          DataColumn(label: Text('Seção')),
          DataColumn(label: Text('Estoque'), numeric: true),
        ],
        rows: [
          for (final (nome, secao, estoque) in rows)
            DataRow(cells: [DataCell(Text(nome)), DataCell(Text(secao)), DataCell(Text('$estoque'))]),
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
        name: 'Playground',
        builder: (context) {
          final rows = context.knobs.int.slider(
            label: 'Linhas',
            description: 'Quantas linhas de exemplo a tabela mostra.',
            initialValue: 4,
            min: 1,
            max: _produtos.length,
          );
          final selectable = context.knobs.boolean(
            label: 'onSelectChanged',
            description: 'Com onSelectChanged na DataRow, a linha ganha checkbox e pode ser selecionada.',
          );
          final disabledRow = context.knobs.boolean(
            label: 'Primeira linha desabilitada',
            description: 'A primeira linha fica sem onSelectChanged (null): não pode ser selecionada.',
          );
          final sortable = context.knobs.boolean(
            label: 'onSort',
            description: 'Com onSort na DataColumn, o toque no cabeçalho de Estoque ordena a tabela.',
          );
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
        name: 'Variações',
        builder: (context) {
          final caption = Theme.of(context).textTheme.labelMedium;
          return SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                for (final (text, table) in const [
                  ('Só leitura', _Tabela(rows: 3, selectable: false, sortable: false, disabledRow: false)),
                  ('Com seleção', _Tabela(rows: 3, selectable: true, sortable: false, disabledRow: false)),
                  (
                    'Com seleção, primeira linha desabilitada',
                    _Tabela(rows: 3, selectable: true, sortable: false, disabledRow: true),
                  ),
                  ('Com ordem', _Tabela(rows: 3, selectable: false, sortable: true, disabledRow: false)),
                ]) ...[
                  Text(text, style: caption),
                  const SizedBox(height: GiroTokens.spaceStackXs),
                  SingleChildScrollView(scrollDirection: Axis.horizontal, child: table),
                  const SizedBox(height: GiroTokens.spaceStackLg),
                ],
              ],
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Com paginação',
        builder: (context) => const SingleChildScrollView(
          padding: EdgeInsets.all(GiroTokens.spaceInsetLg),
          child: _Paginada(),
        ),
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

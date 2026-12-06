import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _categorias = [
  GiroFilterItem(id: 'bebidas', text: 'Bebidas', icon: FluentIcons.drink_coffee_16_regular),
  GiroFilterItem(id: 'mercearia', text: 'Mercearia'),
  GiroFilterItem(id: 'padaria', text: 'Padaria'),
  GiroFilterItem(id: 'limpeza', text: 'Limpeza'),
  GiroFilterItem(id: 'hortifruti', text: 'Hortifrúti'),
  GiroFilterItem(id: 'congelados', text: 'Congelados', disabled: true),
];

const _icons = <String, IconData?>{
  'nenhum': null,
  'filter': FluentIcons.filter_20_regular,
  'calendar': FluentIcons.calendar_20_regular,
  'tag': FluentIcons.tag_20_regular,
};

/// O filtro guarda o que foi aplicado, para o botão mostrar a escolha.
class _Filter extends StatefulWidget {
  const _Filter({required this.builder, super.key});

  final Widget Function(
    List<String> ids,
    ValueChanged<List<String>> onApply,
    DateTime? date,
    ValueChanged<DateTime?> onDate,
  ) builder;

  @override
  State<_Filter> createState() => _FilterState();
}

class _FilterState extends State<_Filter> {
  List<String> _ids = const [];
  DateTime? _date;

  @override
  Widget build(BuildContext context) {
    return widget.builder(
      _ids,
      (ids) => setState(() => _ids = ids),
      _date,
      (d) => setState(() => _date = d),
    );
  }
}

class _Combined extends StatefulWidget {
  const _Combined({required this.text, required this.title});

  final String text;
  final String title;

  @override
  State<_Combined> createState() => _CombinedState();
}

class _CombinedState extends State<_Combined> {
  bool _promo = false;
  bool _estoque = false;
  int _applied = 0;

  @override
  Widget build(BuildContext context) {
    return GiroFilter.combined(
      text: widget.text,
      title: widget.title,
      appliedCount: _applied,
      onApply: () => setState(() => _applied = [_promo, _estoque].where((v) => v).length),
      onClear: () => setState(() {
        _promo = false;
        _estoque = false;
        _applied = 0;
      }),
      child: StatefulBuilder(
        builder: (context, setSheet) => Column(
          children: [
            SwitchListTile(
              title: const Text('Só em promoção'),
              value: _promo,
              onChanged: (v) => setSheet(() => _promo = v),
            ),
            SwitchListTile(
              title: const Text('Só com estoque'),
              value: _estoque,
              onChanged: (v) => setSheet(() => _estoque = v),
            ),
          ],
        ),
      ),
    );
  }
}

WidgetbookComponent filterStory() {
  final today = DateTime.now();
  final start = DateTime(today.year - 1);
  final end = DateTime(today.year + 2);
  return WidgetbookComponent(
    name: 'Filter',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final text = context.knobs.string(label: 'text', initialValue: 'Categoria');
          final type = context.knobs.object.dropdown<GiroFilterType>(
            label: 'type',
            options: GiroFilterType.values,
            initialOption: GiroFilterType.multiple,
            labelBuilder: (v) => v.name,
          );
          final variant = context.knobs.object.dropdown<GiroButtonVariant>(
            label: 'variant',
            options: GiroButtonVariant.values,
            initialOption: GiroButtonVariant.outlined,
            labelBuilder: (v) => v.name,
          );
          final icon = context.knobs.object.dropdown<String>(
            label: 'icon',
            options: _icons.keys.toList(),
          );
          final title = context.knobs.stringOrNull(label: 'title', initialValue: null);
          final placeholder = context.knobs.string(
            label: 'placeholder',
            initialValue: 'Selecionar...',
          );
          final enableSearch = context.knobs.boolean(label: 'enableSearch');
          final minDate = context.knobs.dateTimeOrNull(
            label: 'minDate',
            start: start,
            end: end,
            initialValue: null,
          );
          final maxDate = context.knobs.dateTimeOrNull(
            label: 'maxDate',
            start: start,
            end: end,
            initialValue: null,
          );
          final enabled = context.knobs.boolean(label: 'enabled', initialValue: true);
          return _Filter(
            key: ValueKey(type),
            builder: (ids, onApply, date, onDate) => GiroFilter(
              text: text,
              type: type,
              variant: variant,
              icon: _icons[icon],
              title: title,
              placeholder: placeholder,
              enableSearch: enableSearch,
              items: _categorias,
              selectedIds: ids,
              onApply: onApply,
              selectedDate: date,
              onDateSelect: onDate,
              onClearDate: () => onDate(null),
              minDate: minDate,
              maxDate: maxDate,
              enabled: enabled,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Combinado',
        builder: (context) {
          final text = context.knobs.string(label: 'text', initialValue: 'Filtrar');
          final title = context.knobs.string(label: 'title', initialValue: 'Filtrar');
          return _Combined(text: text, title: title);
        },
      ),
    ],
  );
}

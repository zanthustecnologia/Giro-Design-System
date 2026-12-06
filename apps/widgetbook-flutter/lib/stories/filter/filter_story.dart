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

/// Os filtros guardam o que foi aplicado, para o botão mostrar a escolha.
class _Filters extends StatefulWidget {
  const _Filters({required this.type, required this.enabled, super.key});

  final GiroFilterType type;
  final bool enabled;

  @override
  State<_Filters> createState() => _FiltersState();
}

class _FiltersState extends State<_Filters> {
  List<String> _ids = const [];
  DateTime? _date;

  @override
  Widget build(BuildContext context) {
    return GiroFilter(
      text: widget.type == GiroFilterType.calendar ? 'Data' : 'Categoria',
      type: widget.type,
      items: _categorias,
      selectedIds: _ids,
      onApply: (ids) => setState(() => _ids = ids),
      selectedDate: _date,
      onDateSelect: (d) => setState(() => _date = d),
      onClearDate: () => setState(() => _date = null),
      enabled: widget.enabled,
    );
  }
}

class _Combined extends StatefulWidget {
  const _Combined();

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
  return WidgetbookComponent(
    name: 'Filter',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final type = context.knobs.object.dropdown<GiroFilterType>(
            label: 'Tipo',
            options: GiroFilterType.values,
            initialOption: GiroFilterType.multiple,
            labelBuilder: (v) => v.name,
          );
          final enabled = context.knobs.boolean(label: 'Habilitado', initialValue: true);
          return Center(child: _Filters(key: ValueKey(type), type: type, enabled: enabled));
        },
      ),
      WidgetbookUseCase(
        name: 'Combinado',
        builder: (context) => const Center(child: _Combined()),
      ),
    ],
  );
}

import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent searchStory() {
  return WidgetbookComponent(
    name: 'Search',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final placeholder = context.knobs.string(label: 'Placeholder', initialValue: 'Buscar pedido');
          final onEnter = context.knobs.boolean(label: 'Busca no Enter', initialValue: false);
          final enabled = context.knobs.boolean(label: 'Habilitado', initialValue: true);
          return Center(
            child: SizedBox(
              width: 360,
              child: GiroSearch(
                placeholder: placeholder,
                searchMode: onEnter ? GiroSearchMode.onEnter : GiroSearchMode.instant,
                enabled: enabled,
                onSearch: (_) {},
              ),
            ),
          );
        },
      ),
    ],
  );
}

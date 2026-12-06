import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:widgetbook/widgetbook.dart';

const _estados = [
  ('sp', 'São Paulo', 'Sudeste'),
  ('rj', 'Rio de Janeiro', 'Sudeste'),
  ('mg', 'Minas Gerais', 'Sudeste'),
  ('rs', 'Rio Grande do Sul', 'Sul'),
  ('ba', 'Bahia', 'Nordeste'),
];

/// Os itens de cada variante: a `icon` leva ícone e segunda linha.
List<GiroSelectItem<String>> _items(GiroSelectVariant variant) => [
      for (final (value, label, regiao) in _estados)
        GiroSelectItem(
          value: value,
          label: label,
          subTitle: variant == GiroSelectVariant.icon ? regiao : null,
          icon: variant == GiroSelectVariant.icon ? const Icon(FluentIcons.location_16_regular) : null,
        ),
    ];

Widget _wrap(Widget child) => Padding(padding: const EdgeInsets.all(24), child: child);

WidgetbookComponent selectStory() {
  return WidgetbookComponent(
    name: 'Select',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final variant = context.knobs.object.dropdown<GiroSelectVariant>(
            label: 'variant',
            options: GiroSelectVariant.values,
            labelBuilder: (value) => value.name,
          );
          final label = context.knobs.stringOrNull(label: 'label', initialValue: 'Estado');
          final hintText = context.knobs.stringOrNull(
            label: 'hintText',
            initialValue: 'Selecione',
          );
          final helperText = context.knobs.stringOrNull(
            label: 'helperText',
            initialValue: 'Onde fica a loja.',
          );
          final errorText = context.knobs.stringOrNull(
            label: 'errorText',
            initialValue: null,
          );
          final required = context.knobs.boolean(label: 'required');
          final enabled = context.knobs.boolean(label: 'enabled', initialValue: true);
          final selection = context.knobs.object.dropdown<String>(
            label: 'selections',
            options: ['nenhum', for (final (value, _, _) in _estados) value],
          );
          final width = context.knobs.double.slider(
            label: 'width',
            initialValue: 400,
            min: 200,
            max: 640,
          );

          return _wrap(
            GiroSelect<String>(
              variant: variant,
              label: label,
              hintText: hintText,
              helperText: helperText,
              errorText: errorText,
              required: required,
              enabled: enabled,
              selections: selection == 'nenhum' ? const [] : [selection],
              items: _items(variant),
              width: width,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => _wrap(
          SizedBox(
            width: 400,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                GiroSelect<String>(label: 'Texto', hintText: 'Selecione', items: _items(GiroSelectVariant.text)),
                const SizedBox(height: 16),
                GiroSelect<String>(
                  variant: GiroSelectVariant.icon,
                  label: 'Com ícone',
                  hintText: 'Selecione',
                  items: _items(GiroSelectVariant.icon),
                ),
                const SizedBox(height: 16),
                GiroSelect<String>(
                  variant: GiroSelectVariant.checkbox,
                  label: 'Vários',
                  hintText: 'Selecione',
                  helperText: 'Escolha mais de um.',
                  selections: const ['sp', 'rj'],
                  items: _items(GiroSelectVariant.checkbox),
                ),
                const SizedBox(height: 16),
                GiroSelect<String>(
                  label: 'Obrigatório com erro',
                  hintText: 'Selecione',
                  required: true,
                  errorText: 'Escolha um estado.',
                  items: _items(GiroSelectVariant.text),
                ),
                const SizedBox(height: 16),
                GiroSelect<String>(
                  label: 'Desabilitado',
                  hintText: 'Selecione',
                  enabled: false,
                  items: _items(GiroSelectVariant.text),
                ),
              ],
            ),
          ),
        ),
      ),
    ],
  );
}

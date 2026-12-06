import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent textAreaStory() {
  return WidgetbookComponent(
    name: 'TextArea',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final label = context.knobs.string(label: 'Rótulo', initialValue: 'Observações');
          final hint = context.knobs.string(label: 'Placeholder', initialValue: 'Escreva aqui');
          final helper = context.knobs.stringOrNull(label: 'Ajuda', initialValue: 'Aparece no pedido.');
          final error = context.knobs.stringOrNull(label: 'Erro', initialValue: null);
          final counter = context.knobs.boolean(label: 'Contador', initialValue: true);
          final required = context.knobs.boolean(label: 'Obrigatório', initialValue: false);
          final enabled = context.knobs.boolean(label: 'Habilitado', initialValue: true);

          return Center(
            child: Padding(
              padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
              child: GiroTextArea(
                label: label,
                hintText: hint,
                helperText: helper,
                errorText: error,
                maxLength: 200,
                showCounter: counter,
                required: required,
                enabled: enabled,
              ),
            ),
          );
        },
      ),
    ],
  );
}

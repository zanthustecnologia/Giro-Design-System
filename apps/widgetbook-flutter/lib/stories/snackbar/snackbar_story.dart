import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

const _icons = <String, IconData?>{
  'do tipo': null,
  'mail': FluentIcons.mail_20_regular,
  'delete': FluentIcons.delete_20_regular,
  'cart': FluentIcons.cart_20_regular,
};

/// O caso de uso com o próprio ScaffoldMessenger e Scaffold: o Toast aparece dentro do
/// aparelho e no tema escolhido. Sem eles, sai no rodapé do Widgetbook, com o tema da ferramenta.
Widget _withSnackBar(String label, SnackBar Function() snackBar) {
  return ScaffoldMessenger(
    child: Scaffold(
      body: Builder(
        builder: (context) => Center(
          child: GiroButton.filled(
            text: label,
            onPressed: () => ScaffoldMessenger.of(context).showSnackBar(snackBar()),
          ),
        ),
      ),
    ),
  );
}

WidgetbookComponent snackbarStory() {
  return WidgetbookComponent(
    name: 'Toast',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.string(label: 'title', description: react('title'), initialValue: 'Pedido salvo');
          final type = context.knobs.object.segmented<GiroToastType>(
            label: 'type',
            description: react('iconType'),
            options: GiroToastType.values,
            initialOption: GiroToastType.success,
            labelBuilder: (value) => value.name,
          );
          final icon = context.knobs.object.dropdown<String>(
            label: 'icon',
            description: react('icon'),
            options: _icons.keys.toList(),
          );
          final automaticClose = context.knobs.boolean(
            label: 'automaticClose',
            description: react('automaticClose'),
            initialValue: true,
          );
          final seconds = context.knobs.int.slider(
            label: 'duration (s)',
            description: react('duration (em ms)'),
            initialValue: 5,
            min: 1,
            max: 15,
          );

          return _withSnackBar(
            'Mostrar Toast',
            () => GiroToast(
              title: title,
              type: type,
              icon: _icons[icon],
              automaticClose: automaticClose,
              duration: Duration(seconds: seconds),
            ),
          );
        },
      ),
    ],
  );
}

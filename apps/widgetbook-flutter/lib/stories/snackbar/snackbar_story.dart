import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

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
        name: 'Default',
        builder: (context) {
          final title = context.knobs.string(label: 'Título', initialValue: 'Pedido salvo');
          final type = context.knobs.object.dropdown<GiroToastType>(
            label: 'Tipo',
            options: GiroToastType.values,
            initialOption: GiroToastType.success,
            labelBuilder: (type) => type.name,
          );
          final automaticClose = context.knobs.boolean(label: 'Fecha sozinho', initialValue: true);
          return _withSnackBar(
            'Mostrar Toast',
            () => GiroToast(title: title, type: type, automaticClose: automaticClose),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'SnackBar com ação',
        builder: (context) => _withSnackBar(
          'Mostrar SnackBar',
          () => SnackBar(
            content: const Text('Pedido excluído'),
            action: SnackBarAction(label: 'Desfazer', onPressed: () {}),
          ),
        ),
      ),
    ],
  );
}

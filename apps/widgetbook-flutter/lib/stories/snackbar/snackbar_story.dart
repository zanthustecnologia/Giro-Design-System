import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

/// O caso de uso com o próprio ScaffoldMessenger e Scaffold: o SnackBar aparece dentro do
/// aparelho e no tema escolhido. Sem eles, sai no rodapé do Widgetbook, com o tema da ferramenta.
Widget _withSnackBar(String label, SnackBar Function() snackBar) {
  return ScaffoldMessenger(
    child: Scaffold(
      body: Builder(
        builder: (context) => Center(
          child: ElevatedButton(
            onPressed: () => ScaffoldMessenger.of(context).showSnackBar(snackBar()),
            child: Text(label),
          ),
        ),
      ),
    ),
  );
}

WidgetbookComponent snackbarStory() {
  return WidgetbookComponent(
    name: 'SnackBar',
    useCases: [
      WidgetbookUseCase(
        name: 'Basic',
        builder: (context) => _withSnackBar(
          'Show SnackBar',
          () => const SnackBar(content: Text('This is a snackbar')),
        ),
      ),
      WidgetbookUseCase(
        name: 'With Action',
        builder: (context) => _withSnackBar(
          'Show SnackBar with Action',
          () => SnackBar(
            content: const Text('Message sent'),
            action: SnackBarAction(label: 'Undo', onPressed: () {}),
          ),
        ),
      ),
      WidgetbookUseCase(
        name: 'Floating',
        builder: (context) => _withSnackBar(
          'Show Floating SnackBar',
          () => SnackBar(
            content: const Text('Floating snackbar'),
            behavior: SnackBarBehavior.floating,
            action: SnackBarAction(label: 'OK', onPressed: () {}),
          ),
        ),
      ),
    ],
  );
}

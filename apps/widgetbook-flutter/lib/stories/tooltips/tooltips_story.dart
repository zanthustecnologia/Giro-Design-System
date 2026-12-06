import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent tooltipsStory() {
  return WidgetbookComponent(
    name: 'Tooltip',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final message = context.knobs.string(
            label: 'message',
            initialValue: 'Excluir pedido',
          );
          final preferBelow = context.knobs.boolean(
            label: 'preferBelow',
            initialValue: true,
          );
          final verticalOffset = context.knobs.double.slider(
            label: 'verticalOffset',
            initialValue: 24,
            min: 0,
            max: 48,
            divisions: 12,
          );
          final maxWidth = context.knobs.double.slider(
            label: 'constraints.maxWidth',
            initialValue: 320,
            min: 120,
            max: 480,
            divisions: 12,
          );

          return Tooltip(
            message: message,
            preferBelow: preferBelow,
            verticalOffset: verticalOffset,
            constraints: BoxConstraints(maxWidth: maxWidth),
            child: IconButton(
              icon: const Icon(FluentIcons.delete_24_regular),
              onPressed: () {},
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Texto rico',
        builder: (context) {
          return const Tooltip(
            richMessage: TextSpan(
              children: [
                TextSpan(text: 'Atalho\n', style: TextStyle(fontWeight: FontWeight.bold)),
                TextSpan(text: 'Ctrl + S salva o pedido'),
              ],
            ),
            child: Icon(FluentIcons.question_circle_24_regular),
          );
        },
      ),
    ],
  );
}

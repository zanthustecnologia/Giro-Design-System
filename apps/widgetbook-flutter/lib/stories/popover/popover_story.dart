import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent popoverStory() {
  return WidgetbookComponent(
    name: 'Popover',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final side = context.knobs.object.dropdown<GiroPosition>(
            label: 'Lado',
            options: const [GiroPosition.top, GiroPosition.right, GiroPosition.bottom, GiroPosition.left],
            initialOption: GiroPosition.bottom,
            labelBuilder: (v) => v.name,
          );
          final align = context.knobs.object.dropdown<GiroPopoverAlign>(
            label: 'Alinhamento',
            options: GiroPopoverAlign.values,
            initialOption: GiroPopoverAlign.start,
            labelBuilder: (v) => v.name,
          );
          return Center(
            child: GiroPopover(
              side: side,
              align: align,
              content: SizedBox(
                width: 240,
                child: Padding(
                  padding: const EdgeInsets.all(GiroTokens.spaceInsetMd),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Pedido 1042', style: Theme.of(context).textTheme.titleSmall),
                      const SizedBox(height: GiroTokens.spaceStackXs),
                      const Text('Entrega prevista para amanhã, das 8h às 12h.'),
                    ],
                  ),
                ),
              ),
              builder: (context, popover) => GiroButton.outlined(text: 'Detalhes', onPressed: popover.toggle),
            ),
          );
        },
      ),
    ],
  );
}

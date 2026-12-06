import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// O conteúdo do card, com o recuo do Giro (o Card do Material não tem padding).
Widget _content(BuildContext context, String title, String subtitle) => Padding(
      padding: const EdgeInsets.all(GiroCardSpec.padding),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: Theme.of(context).textTheme.titleMedium),
          const SizedBox(height: GiroTokens.spaceGapXs),
          Text(subtitle),
        ],
      ),
    );

WidgetbookComponent cardsStory() {
  return WidgetbookComponent(
    name: 'Cards',
    useCases: [
      WidgetbookUseCase(
        name: 'Card',
        builder: (context) {
          final title = context.knobs.string(label: 'Título', initialValue: 'Pedido 1042');
          final subtitle = context.knobs.string(label: 'Texto', initialValue: 'Entregue em 12/11');

          return Center(
            child: SizedBox(
              width: 300,
              child: Card(child: _content(context, title, subtitle)),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Clicável',
        builder: (context) {
          return Center(
            child: SizedBox(
              width: 300,
              child: Card(
                clipBehavior: Clip.antiAlias,
                child: InkWell(
                  onTap: () {},
                  child: _content(context, 'Pedido 1042', 'Toque para ver os itens'),
                ),
              ),
            ),
          );
        },
      ),
    ],
  );
}

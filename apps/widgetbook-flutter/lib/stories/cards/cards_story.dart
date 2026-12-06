import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

/// Os raios do `borderRadius` do React, com os tokens do Giro.
const _radii = <String, double>{
  '8 (padrão)': GiroCardSpec.radius,
  'none': 0,
  '4': GiroTokens.radiusXs,
  '12': GiroTokens.radiusMd,
  '16': GiroTokens.radiusLg,
  '24': GiroTokens.radiusXl,
  'pill': GiroTokens.radiusFull,
};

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
    name: 'Card',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final child = context.knobs.string(
            label: 'child',
            description: '${react('children')}. Aqui, a primeira linha é o título e a segunda, o texto.',
            initialValue: 'Pedido 1042\nEntregue em 12/11',
            maxLines: 2,
          );
          final [title, ...rest] = child.split('\n');
          final subtitle = rest.join(' ');
          final clickable = context.knobs.boolean(
            label: 'onTap',
            description: '${react('hoverable')}. No Flutter, o card clicável leva um InkWell com onTap.',
          );
          final radius = context.knobs.object.dropdown<String>(
            label: 'shape',
            description: '${react('borderRadius')}. No Flutter, um RoundedRectangleBorder com o raio do token.',
            options: _radii.keys.toList(),
          );

          final content = _content(context, title, subtitle);
          final theme = CardTheme.of(context);
          final border = theme.shape is OutlinedBorder ? (theme.shape! as OutlinedBorder).side : BorderSide.none;
          return SizedBox(
            width: 300,
            child: Card(
              clipBehavior: clickable ? Clip.antiAlias : null,
              shape: RoundedRectangleBorder(
                side: border,
                borderRadius: BorderRadius.circular(_radii[radius]!),
              ),
              child: clickable ? InkWell(onTap: () {}, child: content) : content,
            ),
          );
        },
      ),
    ],
  );
}

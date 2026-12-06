import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// Os raios do Card, com os tokens do Giro.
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

/// Um exemplo da story Variações, com a legenda acima.
Widget _caption(BuildContext context, String caption, Widget child) => SizedBox(
      width: 300,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(caption, style: Theme.of(context).textTheme.labelMedium),
          const SizedBox(height: GiroTokens.spaceGapXs),
          child,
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
            label: 'Conteúdo do exemplo',
            description: 'O que vai em child: aqui, a primeira linha é o título e a segunda, o texto.',
            initialValue: 'Pedido 1042\nEntregue em 12/11',
            maxLines: 2,
          );
          final [title, ...rest] = child.split('\n');
          final subtitle = rest.join(' ');
          final clickable = context.knobs.boolean(
            label: 'Clicável',
            description: 'Envolve o conteúdo num InkWell com onTap, para o card inteiro responder ao toque.',
          );
          final radius = context.knobs.object.dropdown<String>(
            label: 'Raio do canto',
            description: 'Raio do RoundedRectangleBorder passado em shape. O tema já usa 8; mude só quando o layout pedir.',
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
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => SingleChildScrollView(
          padding: const EdgeInsets.all(GiroTokens.spaceContainerSm),
          child: Wrap(
            spacing: GiroTokens.spaceGapLg,
            runSpacing: GiroTokens.spaceGapLg,
            children: [
              _caption(
                context,
                'Padrão',
                Card(child: _content(context, 'Pedido 1042', 'Entregue em 12/11')),
              ),
              _caption(
                context,
                'Clicável',
                Card(
                  clipBehavior: Clip.antiAlias,
                  child: InkWell(
                    onTap: () {},
                    child: _content(context, 'Pedido 1043', 'Toque para ver os itens'),
                  ),
                ),
              ),
              _caption(
                context,
                'Com ações',
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(GiroCardSpec.padding),
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Pedido 1044', style: Theme.of(context).textTheme.titleMedium),
                        const SizedBox(height: GiroTokens.spaceGapXs),
                        const Text('Aguardando pagamento'),
                        const SizedBox(height: GiroTokens.spaceGapMd),
                        Wrap(
                          spacing: GiroTokens.spaceGapXs,
                          children: [
                            GiroButton(text: 'Cobrar', size: GiroSize.sm, onPressed: () {}),
                            GiroButton(
                              text: 'Cancelar',
                              size: GiroSize.sm,
                              variant: GiroButtonVariant.outlined,
                              onPressed: () {},
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    ],
  );
}

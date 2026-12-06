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

/// O conteúdo de exemplo: um título e uma linha de texto.
Widget _content(BuildContext context, String title, String subtitle) => Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: GiroTokens.spaceGapXs),
        Text(subtitle),
      ],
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
          final variant = context.knobs.object.segmented<GiroCardVariant>(
            label: 'variant',
            description: 'outlined: fundo da superfície, com borda. filled: fundo rebaixado, sem borda.',
            options: GiroCardVariant.values,
            labelBuilder: (value) => value.name,
          );
          final clickable = context.knobs.boolean(
            label: 'onTap',
            description: 'Com uma ação, o card inteiro responde ao toque e a borda fica da marca no hover e no foco.',
          );
          final radius = context.knobs.object.dropdown<String>(
            label: 'radius',
            description: 'O raio do canto, de um token. O padrão é 8; mude só quando o layout pedir.',
            options: _radii.keys.toList(),
          );

          return SizedBox(
            width: 300,
            child: GiroCard(
              variant: variant,
              radius: _radii[radius]!,
              onTap: clickable ? () {} : null,
              child: _content(context, title, subtitle),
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
                GiroCard(child: _content(context, 'Pedido 1042', 'Entregue em 12/11')),
              ),
              _caption(
                context,
                'Clicável: passe o mouse ou o foco',
                GiroCard(onTap: () {}, child: _content(context, 'Pedido 1043', 'Toque para ver os itens')),
              ),
              _caption(
                context,
                'Filled',
                GiroCard(
                  variant: GiroCardVariant.filled,
                  child: _content(context, 'Pedido 1044', 'Fundo rebaixado, sem borda'),
                ),
              ),
              _caption(
                context,
                'Com ações',
                GiroCard(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      _content(context, 'Pedido 1045', 'Aguardando pagamento'),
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
              _caption(
                context,
                'Com uma lista, sem recuo',
                GiroCard(
                  padding: EdgeInsets.zero,
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      for (final pedido in ['Pedido 1046', 'Pedido 1047'])
                        ListTile(title: Text(pedido), onTap: () {}),
                    ],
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

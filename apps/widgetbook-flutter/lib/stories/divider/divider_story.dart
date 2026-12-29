import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// Uma lista com dois grupos, separados pela linha.
Widget _groups({double indent = 0}) => Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        const ListTile(leading: Icon(FluentIcons.receipt_24_regular), title: Text('Pedidos')),
        const ListTile(leading: Icon(FluentIcons.box_24_regular), title: Text('Produtos')),
        Divider(indent: indent, endIndent: indent),
        const ListTile(leading: Icon(FluentIcons.settings_24_regular), title: Text('Ajustes')),
      ],
    );

WidgetbookComponent dividerStory() {
  return WidgetbookComponent(
    name: 'Divider',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final vertical = context.knobs.boolean(
            label: 'VerticalDivider',
            description: 'A linha em pé, entre itens lado a lado.',
          );
          final indent = context.knobs.boolean(
            label: 'indent',
            description: 'Recua a linha dos lados (indent e endIndent) no espaço do Giro.',
          );
          final inset = indent ? GiroTokens.spaceInsetMd : 0.0;

          if (vertical) {
            return Center(
              child: SizedBox(
                height: GiroTokens.sizeComponent2xl,
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    GiroButton.text(text: 'Editar', onPressed: () {}),
                    VerticalDivider(indent: inset, endIndent: inset),
                    GiroButton.text(text: 'Excluir', onPressed: () {}),
                  ],
                ),
              ),
            );
          }
          return Center(child: _groups(indent: inset));
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          Widget caption(String text) => Padding(
                padding: const EdgeInsets.fromLTRB(
                  GiroTokens.spaceInsetMd,
                  GiroTokens.spaceStackLg,
                  GiroTokens.spaceInsetMd,
                  GiroTokens.spaceStackXs,
                ),
                child: Text(text, style: Theme.of(context).textTheme.labelMedium),
              );
          return SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                caption('Entre grupos de uma lista'),
                _groups(),
                caption('Recuada, alinhada ao texto'),
                _groups(indent: GiroTokens.spaceInsetMd),
                caption('Em pé, entre ações'),
                SizedBox(
                  height: GiroTokens.sizeComponent2xl,
                  child: Row(
                    children: [
                      GiroButton.text(text: 'Editar', onPressed: () {}),
                      const VerticalDivider(),
                      GiroButton.text(text: 'Excluir', onPressed: () {}),
                    ],
                  ),
                ),
              ],
            ),
          );
        },
      ),
    ],
  );
}

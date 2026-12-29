import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _items = <(String, IconData)>[
  ('Editar', FluentIcons.edit_16_regular),
  ('Duplicar', FluentIcons.copy_16_regular),
  ('Compartilhar', FluentIcons.share_16_regular),
  ('Arquivar', FluentIcons.archive_16_regular),
  ('Excluir', FluentIcons.delete_16_regular),
];

/// Um [GiroMenu] com as ações de exemplo. Com [disabledLast], o último item fica sem ação.
Widget _menu({
  String text = 'Ações',
  String? title = 'Pedido 1234',
  bool anchored = false,
  bool icons = true,
  bool disabledLast = false,
  bool enabled = true,
}) {
  return GiroMenu(
    title: title,
    anchored: anchored,
    items: [
      for (final (index, (label, icon)) in _items.indexed)
        GiroMenuItem(
          label: label,
          icon: icons ? Icon(icon) : null,
          onPressed: disabledLast && index == _items.length - 1 ? null : () {},
        ),
    ],
    builder: (context, open) => GiroButton.outlined(text: text, enabled: enabled, onPressed: open),
  );
}

Widget _trigger(MenuController controller, {String text = 'Ações'}) {
  return GiroButton.outlined(
    text: text,
    onPressed: () => controller.isOpen ? controller.close() : controller.open(),
  );
}

/// Itens que marcam e desmarcam sem fechar o menu, com o `MenuAnchor` direto.
class _CheckboxMenu extends StatefulWidget {
  const _CheckboxMenu();

  @override
  State<_CheckboxMenu> createState() => _CheckboxMenuState();
}

class _CheckboxMenuState extends State<_CheckboxMenu> {
  final _selected = <int>{0};

  @override
  Widget build(BuildContext context) {
    return MenuAnchor(
      crossAxisUnconstrained: false,
      menuChildren: [
        for (final (index, (label, _)) in _items.indexed)
          CheckboxMenuButton(
            value: _selected.contains(index),
            closeOnActivate: false,
            onChanged: (checked) => setState(() => checked! ? _selected.add(index) : _selected.remove(index)),
            child: Text(label),
          ),
      ],
      builder: (context, controller, _) => _trigger(controller, text: 'Colunas'),
    );
  }
}

WidgetbookComponent menuStory() {
  return WidgetbookComponent(
    name: 'Menu',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.string(
            label: 'title',
            description: 'O título da folha de baixo. Vazio, a folha fica sem cabeçalho; preso ao botão, não aparece.',
            initialValue: 'Pedido 1234',
          );
          final anchored = context.knobs.boolean(
            label: 'anchored',
            description: 'Com true, o menu abre preso ao botão, em vez de na folha de baixo.',
          );
          final icons = context.knobs.boolean(
            label: 'Itens com ícone',
            description: 'O icon de cada GiroMenuItem, à esquerda do texto.',
            initialValue: true,
          );
          final disabledLast = context.knobs.boolean(
            label: 'Último item sem ação',
            description: 'Tira o onPressed do item "Excluir": sem ação, o item fica desabilitado.',
          );
          final enabled = context.knobs.boolean(
            label: 'Gatilho habilitado',
            description: 'Com false, o botão que abre o menu fica desabilitado.',
            initialValue: true,
          );

          return _menu(
            title: title.isEmpty ? null : title,
            anchored: anchored,
            icons: icons,
            disabledLast: disabledLast,
            enabled: enabled,
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return Padding(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Text('Toque num botão para abrir o menu de cada variação.'),
                const SizedBox(height: GiroTokens.spaceStackLg),
                Wrap(
                  spacing: GiroTokens.spaceGapSm,
                  runSpacing: GiroTokens.spaceGapSm,
                  alignment: WrapAlignment.center,
                  children: [
                    _menu(text: 'Na folha de baixo'),
                    _menu(text: 'Preso ao botão', anchored: true),
                    _menu(text: 'Sem ícones', icons: false),
                    _menu(text: 'Item sem ação', disabledLast: true),
                    _menu(text: 'Sem título', title: null),
                    _menu(text: 'Desabilitado', enabled: false),
                  ],
                ),
              ],
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Com submenu',
        builder: (context) {
          return MenuAnchor(
            crossAxisUnconstrained: false,
            menuChildren: [
              MenuItemButton(
                leadingIcon: const Icon(FluentIcons.add_16_regular),
                onPressed: () {},
                child: const Text('Novo'),
              ),
              SubmenuButton(
                leadingIcon: const Icon(FluentIcons.arrow_export_16_regular),
                menuChildren: [
                  MenuItemButton(onPressed: () {}, child: const Text('PDF')),
                  MenuItemButton(onPressed: () {}, child: const Text('Planilha')),
                  MenuItemButton(onPressed: () {}, child: const Text('Imagem')),
                ],
                child: const Text('Exportar'),
              ),
              MenuItemButton(
                leadingIcon: const Icon(FluentIcons.settings_16_regular),
                onPressed: () {},
                child: const Text('Ajustes'),
              ),
            ],
            builder: (context, controller, _) => _trigger(controller),
          );
        },
      ),
      WidgetbookUseCase(name: 'Com seleção', builder: (context) => const _CheckboxMenu()),
    ],
  );
}

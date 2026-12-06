import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

const _items = <(String, IconData)>[
  ('Editar', FluentIcons.edit_16_regular),
  ('Duplicar', FluentIcons.copy_16_regular),
  ('Compartilhar', FluentIcons.share_16_regular),
  ('Arquivar', FluentIcons.archive_16_regular),
  ('Excluir', FluentIcons.delete_16_regular),
];

Widget _trigger(MenuController controller, {String text = 'Ações', bool enabled = true}) {
  return GiroButton.outlined(
    text: text,
    enabled: enabled,
    onPressed: () => controller.isOpen ? controller.close() : controller.open(),
  );
}

/// O Menu com estado: guarda os itens marcados quando o knob de seleção está ligado.
class _MenuPlayground extends StatefulWidget {
  const _MenuPlayground({
    required this.enabled,
    required this.iconOnly,
    required this.selectable,
    required this.maxHeight,
  });

  final bool enabled;
  final bool iconOnly;
  final bool selectable;
  final double maxHeight;

  @override
  State<_MenuPlayground> createState() => _MenuPlaygroundState();
}

class _MenuPlaygroundState extends State<_MenuPlayground> {
  final _selected = <int>{};

  @override
  Widget build(BuildContext context) {
    return MenuAnchor(
      crossAxisUnconstrained: false,
      style: MenuStyle(maximumSize: WidgetStatePropertyAll(Size(double.infinity, widget.maxHeight))),
      menuChildren: [
        for (final (index, (label, icon)) in _items.indexed)
          if (widget.selectable)
            CheckboxMenuButton(
              value: _selected.contains(index),
              closeOnActivate: false,
              onChanged: (checked) => setState(() => checked! ? _selected.add(index) : _selected.remove(index)),
              child: widget.iconOnly ? Icon(icon, semanticLabel: label) : Text(label),
            )
          else
            MenuItemButton(
              leadingIcon: Icon(icon),
              onPressed: () {},
              child: widget.iconOnly ? const SizedBox.shrink() : Text(label),
            ),
      ],
      builder: (context, controller, _) => _trigger(controller, enabled: widget.enabled),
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
          final iconOnly = context.knobs.object.segmented<bool>(
            label: 'menuChildren',
            description: react("type ('text' ou 'icon')"),
            options: const [false, true],
            labelBuilder: (value) => value ? 'só ícone' : 'ícone e texto',
          );
          final selectable = context.knobs.boolean(
            label: 'CheckboxMenuButton',
            description: react('selectedItems'),
          );
          final maxHeight = context.knobs.double.slider(
            label: 'style.maximumSize',
            description: react('maxHeight'),
            initialValue: 320,
            min: 96,
            max: 480,
            divisions: 12,
          );
          final enabled = context.knobs.boolean(
            label: 'enabled (gatilho)',
            description: react('disabled'),
            initialValue: true,
          );

          return _MenuPlayground(enabled: enabled, iconOnly: iconOnly, selectable: selectable, maxHeight: maxHeight);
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
      WidgetbookUseCase(
        name: 'Item desabilitado',
        builder: (context) {
          return MenuAnchor(
            crossAxisUnconstrained: false,
            menuChildren: [
              MenuItemButton(
                leadingIcon: const Icon(FluentIcons.edit_16_regular),
                onPressed: () {},
                child: const Text('Editar'),
              ),
              const MenuItemButton(
                leadingIcon: Icon(FluentIcons.delete_16_regular),
                onPressed: null,
                child: Text('Excluir'),
              ),
            ],
            builder: (context, controller, _) => _trigger(controller),
          );
        },
      ),
    ],
  );
}

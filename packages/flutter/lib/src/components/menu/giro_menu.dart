import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../bottom_sheet/giro_bottom_sheet.dart';

/// Uma ação do [GiroMenu].
class GiroMenuItem {
  const GiroMenuItem({required this.label, this.icon, this.onPressed});

  /// O texto da ação.
  final String label;

  /// O ícone à esquerda (`FluentIcons.*`).
  final Widget? icon;

  /// A ação. Sem ela, o item fica desabilitado.
  final VoidCallback? onPressed;
}

/// O Menu do Giro: uma lista de ações ligada a um botão. Por padrão abre numa folha de baixo,
/// com o [title] no topo; com [anchored], abre preso ao botão, como o `MenuAnchor`.
///
/// ```dart
/// GiroMenu(
///   title: 'Pedido 1234',
///   items: [
///     GiroMenuItem(label: 'Editar', icon: const Icon(FluentIcons.edit_16_regular), onPressed: editar),
///     GiroMenuItem(label: 'Excluir', icon: const Icon(FluentIcons.delete_16_regular), onPressed: excluir),
///   ],
///   builder: (context, open) => GiroButton.outlined(text: 'Ações', onPressed: open),
/// )
/// ```
///
/// O item fecha o menu e depois chama a ação. Os itens têm o visual do Menu do Giro nas duas
/// formas (`MenuItemButton` com o tema que o `applyGiroTheme` aplica). Para submenus e itens de
/// seleção, use o `MenuAnchor` direto.
class GiroMenu extends StatefulWidget {
  const GiroMenu({required this.items, required this.builder, this.title, this.anchored = false, super.key});

  /// As ações, na ordem.
  final List<GiroMenuItem> items;

  /// O botão que abre o menu: recebe a função que abre (e, preso ao botão, também fecha).
  final Widget Function(BuildContext context, VoidCallback open) builder;

  /// O título da folha de baixo. Preso ao botão, não aparece.
  final String? title;

  /// Com `true`, abre preso ao botão, em vez de na folha de baixo.
  final bool anchored;

  @override
  State<GiroMenu> createState() => _GiroMenuState();
}

class _GiroMenuState extends State<GiroMenu> {
  Widget _item(GiroMenuItem item, {required VoidCallback? onPressed}) {
    return MenuItemButton(leadingIcon: item.icon, onPressed: onPressed, child: Text(item.label));
  }

  Future<void> _openSheet() async {
    VoidCallback? chosen;
    await showGiroBottomSheet<void>(
      context: context,
      builder:
          (context) => GiroBottomSheet(
            title: widget.title,
            scrollable: false,
            child: ListView(
              shrinkWrap: true,
              padding: EdgeInsets.fromLTRB(
                GiroMenuSpec.padding,
                widget.title != null ? GiroMenuSpec.padding : 0,
                GiroMenuSpec.padding,
                GiroMenuSpec.padding,
              ),
              children: [
                for (final item in widget.items)
                  _item(
                    item,
                    onPressed:
                        item.onPressed == null
                            ? null
                            : () {
                              chosen = item.onPressed;
                              Navigator.of(context).pop();
                            },
                  ),
              ],
            ),
          ),
    );
    // A ação roda depois que a folha sai da navegação: ela pode abrir um diálogo ou navegar.
    chosen?.call();
  }

  @override
  Widget build(BuildContext context) {
    if (!widget.anchored) return widget.builder(context, _openSheet);

    return MenuAnchor(
      crossAxisUnconstrained: false,
      menuChildren: [for (final item in widget.items) _item(item, onPressed: item.onPressed)],
      builder:
          (context, controller, _) =>
              widget.builder(context, () => controller.isOpen ? controller.close() : controller.open()),
    );
  }
}

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../tokens/giro_tokens.dart';

/// O item do ListItem com filhos: a linha abre e fecha a sub-lista, com a seta do Giro, que
/// gira ao abrir. É o `ExpansionTile` do Material com o tema do `applyGiroTheme` (a linha do
/// `ListTile`, os filhos recuados em `GiroListItemSpec.childrenIndent`).
///
/// ```dart
/// GiroExpansionTile(
///   leading: const Icon(FluentIcons.folder_24_regular),
///   title: const Text('Pedidos'),
///   children: [
///     ListTile(title: const Text('Abertos'), onTap: abrirAbertos),
///     ListTile(title: const Text('Entregues'), onTap: abrirEntregues),
///   ],
/// )
/// ```
class GiroExpansionTile extends StatefulWidget {
  const GiroExpansionTile({
    required this.title,
    required this.children,
    this.leading,
    this.subtitle,
    this.initiallyExpanded = false,
    this.enabled = true,
    this.onExpansionChanged,
    this.controller,
    super.key,
  });

  /// O texto principal do item.
  final Widget title;

  /// A segunda linha, abaixo do título.
  final Widget? subtitle;

  /// O ícone à esquerda (`FluentIcons.*`).
  final Widget? leading;

  /// Os filhos, em geral `ListTile`, que aparecem abaixo quando o item abre.
  final List<Widget> children;

  /// Abre os filhos ao montar.
  final bool initiallyExpanded;

  /// Com `false`, o item não abre nem fecha e fica esmaecido.
  final bool enabled;

  /// Chamada quando o item abre (`true`) ou fecha (`false`).
  final ValueChanged<bool>? onExpansionChanged;

  /// Abre e fecha o item pelo código (`expand()`, `collapse()`).
  final ExpansibleController? controller;

  @override
  State<GiroExpansionTile> createState() => _GiroExpansionTileState();
}

class _GiroExpansionTileState extends State<GiroExpansionTile> {
  ExpansibleController? _own;

  ExpansibleController get _controller => widget.controller ?? (_own ??= ExpansibleController());

  @override
  void dispose() {
    _own?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final still = MediaQuery.disableAnimationsOf(context);
    return ExpansionTile(
      controller: _controller,
      leading: widget.leading,
      title: widget.title,
      subtitle: widget.subtitle,
      initiallyExpanded: widget.initiallyExpanded,
      enabled: widget.enabled,
      onExpansionChanged: widget.onExpansionChanged,
      expansionAnimationStyle: still ? AnimationStyle.noAnimation : null,
      trailing: ListenableBuilder(
        listenable: _controller,
        builder: (context, _) {
          final open = _controller.isExpanded;
          return AnimatedRotation(
            turns: open ? 0.5 : 0,
            duration:
                still ? Duration.zero : (open ? GiroTokens.motionDurationExpand : GiroTokens.motionDurationCollapse),
            curve: open ? GiroTokens.motionEasingEnter : GiroTokens.motionEasingExit,
            child: const Icon(FluentIcons.chevron_down_16_regular),
          );
        },
      ),
      children: widget.children,
    );
  }
}

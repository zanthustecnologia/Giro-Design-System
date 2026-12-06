import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../src/giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// O tipo do Toast, que escolhe o ícone e a cor dele (o `iconType` do React).
enum GiroToastType { info, success, alert }

/// O Toast do Giro: um [SnackBar] com o ícone do tipo, o título e o botão de fechar, como o
/// Toast do React. Mostre com o `ScaffoldMessenger`:
///
/// ```dart
/// ScaffoldMessenger.of(context).showSnackBar(
///   const GiroToast(title: 'Pedido salvo', type: GiroToastType.success),
/// );
/// ```
///
/// A caixa (cor, canto, posição) vem do tema do SnackBar que o `applyGiroTheme` aplica.
class GiroToast extends SnackBar {
  GiroToast({
    required String title,
    super.key,
    GiroToastType type = GiroToastType.info,
    IconData? icon,
    Duration duration = _defaultDuration,
    bool automaticClose = true,
    super.onVisible,
  }) : super(
          content: _GiroToastContent(title: title, type: type, icon: icon),
          // Sem fechar sozinho, fica até a pessoa fechar: um dia é "para sempre" para um aviso
          // (o `persist` do SnackBar só existe a partir do Flutter 3.38).
          duration: automaticClose ? duration : const Duration(days: 1),
          padding: const EdgeInsets.symmetric(
            vertical: GiroToastSpec.paddingBlock,
            horizontal: GiroToastSpec.paddingInline,
          ),
        );

  /// O tempo do React (`duration = 5000`).
  static const Duration _defaultDuration = Duration(seconds: 5);
}

class _GiroToastContent extends StatelessWidget {
  const _GiroToastContent({required this.title, required this.type, this.icon});

  final String title;
  final GiroToastType type;
  final IconData? icon;

  @override
  Widget build(BuildContext context) {
    final s = GiroToastSpec.of(context);
    final (IconData typeIcon, Color iconColor) = switch (type) {
      GiroToastType.info => (FluentIcons.info_20_filled, s.iconInfo),
      GiroToastType.success => (FluentIcons.checkmark_circle_20_filled, s.iconSuccess),
      GiroToastType.alert => (FluentIcons.warning_20_filled, s.iconAlert),
    };

    return ConstrainedBox(
      constraints: const BoxConstraints(minHeight: GiroToastSpec.minHeight - 2 * GiroToastSpec.paddingBlock),
      child: Row(
        children: [
          ExcludeSemantics(child: Icon(icon ?? typeIcon, size: GiroTokens.sizeIconMd, color: iconColor)),
          const SizedBox(width: GiroToastSpec.iconGap),
          Expanded(
            child: Text(
              title,
              style: giroFont(context).copyWith(
                fontSize: GiroToastSpec.titleFontSize,
                fontWeight: GiroToastSpec.titleFontWeight,
                color: s.color,
              ),
            ),
          ),
          const SizedBox(width: GiroToastSpec.titleGap),
          IconButton(
            onPressed: () => ScaffoldMessenger.of(context).hideCurrentSnackBar(reason: SnackBarClosedReason.dismiss),
            icon: const Icon(FluentIcons.dismiss_16_filled),
            iconSize: GiroTokens.sizeIconSm,
            color: s.closeColor,
            padding: EdgeInsets.zero,
            constraints: const BoxConstraints.tightFor(
              width: GiroTokens.sizeComponentXs,
              height: GiroTokens.sizeComponentXs,
            ),
            tooltip: MaterialLocalizations.of(context).closeButtonTooltip,
          ),
        ],
      ),
    );
  }
}

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../buttons/giro_button.dart';

/// Abre uma folha de baixo do Giro: sobe da parte de baixo da janela, com a alça de arrastar, e vai até a
/// fração da altura do token ([GiroBottomSheetSpec.maxHeight]). O [builder] costuma devolver um
/// [GiroBottomSheet]. Fecha ao arrastar para baixo, tocar fora ou `Navigator.pop(context, valor)`,
/// e o valor volta no `Future`.
///
/// ```dart
/// final ok = await showGiroBottomSheet<bool>(
///   context: context,
///   builder: (context) => GiroBottomSheet(
///     title: 'Cancelar pedido?',
///     actions: [
///       GiroButton.outlined(text: 'Voltar', fullWidth: true, onPressed: () => Navigator.pop(context, false)),
///       GiroButton.filled(text: 'Cancelar', fullWidth: true, onPressed: () => Navigator.pop(context, true)),
///     ],
///     child: const Text('O cliente recebe um aviso.'),
///   ),
/// );
/// ```
Future<T?> showGiroBottomSheet<T>({
  required BuildContext context,
  required WidgetBuilder builder,
  bool isDismissible = true,
  bool enableDrag = true,
  bool useRootNavigator = false,
}) {
  return showModalBottomSheet<T>(
    context: context,
    builder: builder,
    isScrollControlled: true,
    useSafeArea: true,
    showDragHandle: true,
    isDismissible: isDismissible,
    enableDrag: enableDrag,
    useRootNavigator: useRootNavigator,
    constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * GiroBottomSheetSpec.maxHeight),
  );
}

/// O conteúdo de uma folha de baixo do Giro: título com o botão de fechar, o conteúdo e as ações
/// fixas embaixo. Abra com [showGiroBottomSheet]. A caixa (fundo, véu, cantos, alça) vem do tema
/// que o `applyGiroTheme` aplica.
///
/// A folha acompanha o tamanho do conteúdo e, passando do teto, o conteúdo rola. O teclado
/// virtual empurra a folha para cima.
class GiroBottomSheet extends StatelessWidget {
  const GiroBottomSheet({
    required this.child,
    this.title,
    this.headerContent,
    this.actions,
    this.onClose,
    this.scrollable = true,
    super.key,
  });

  /// O conteúdo.
  final Widget child;

  /// O título, no topo, com o botão de fechar ao lado. Sem ele, não há cabeçalho: a folha fecha
  /// pela alça ou tocando fora.
  final String? title;

  /// Algo entre o título e o fechar, como um botão de texto "Limpar".
  final Widget? headerContent;

  /// Os botões fixos embaixo do conteúdo, lado a lado e com a mesma largura.
  final List<Widget>? actions;

  /// Chamado no fechar. Sem ele, o botão fecha a folha.
  final VoidCallback? onClose;

  /// Com `true`, o conteúdo ganha o recuo do Giro e rola. Com `false`, o [child] cuida da própria
  /// rolagem e do recuo, como uma `ListView`.
  final bool scrollable;

  @override
  Widget build(BuildContext context) {
    final s = GiroBottomSheetSpec.of(context);
    final font = giroFont(context);
    final actions = this.actions;

    final content = DefaultTextStyle.merge(
      style: font.copyWith(
        fontSize: GiroBottomSheetSpec.contentFontSize,
        fontWeight: GiroBottomSheetSpec.contentFontWeight,
        color: s.contentColor,
      ),
      child: child,
    );

    return Padding(
      // O teclado virtual não cobre o conteúdo nem as ações.
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (title != null)
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: GiroBottomSheetSpec.padding),
              child: Row(
                spacing: GiroBottomSheetSpec.headerGap,
                children: [
                  Expanded(
                    child: Semantics(
                      header: true,
                      child: Text(
                        title!,
                        style: font.copyWith(
                          fontSize: GiroBottomSheetSpec.titleFontSize,
                          fontWeight: GiroBottomSheetSpec.titleFontWeight,
                          color: s.titleColor,
                        ),
                      ),
                    ),
                  ),
                  if (headerContent != null) headerContent!,
                  GiroButton.outlined(
                    text: MaterialLocalizations.of(context).closeButtonLabel,
                    iconOnly: true,
                    icon: const Icon(FluentIcons.dismiss_16_regular),
                    onPressed: onClose ?? () => Navigator.of(context).maybePop(),
                  ),
                ],
              ),
            ),
          Flexible(
            child:
                scrollable
                    ? SingleChildScrollView(
                      padding: EdgeInsets.fromLTRB(
                        GiroBottomSheetSpec.padding,
                        title != null ? GiroBottomSheetSpec.padding : 0,
                        GiroBottomSheetSpec.padding,
                        GiroBottomSheetSpec.padding,
                      ),
                      child: content,
                    )
                    : content,
          ),
          if (actions != null && actions.isNotEmpty)
            Padding(
              padding: const EdgeInsets.all(GiroBottomSheetSpec.padding),
              child: Row(
                spacing: GiroBottomSheetSpec.footerGap,
                children: [for (final action in actions) Expanded(child: action)],
              ),
            ),
        ],
      ),
    );
  }
}

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../src/giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../../types/giro_types.dart';
import '../buttons/giro_button.dart';

/// O Drawer do Giro: o painel lateral do React, com título, botão de fechar, conteúdo com
/// rolagem e rodapé. Use como `endDrawer` do Scaffold, que abre pela direita, como no React:
///
/// ```dart
/// Scaffold(
///   endDrawer: GiroDrawer(
///     title: 'Filtros',
///     footer: GiroButton.filled(text: 'Aplicar', onPressed: aplicar, fullWidth: true),
///     child: filtros,
///   ),
/// )
/// // Abrir: Scaffold.of(context).openEndDrawer()
/// ```
///
/// Até [compactBreakpoint] de largura, ocupa a tela inteira, como no React. A caixa (cor, borda,
/// véu) vem do tema do Drawer que o `applyGiroTheme` aplica.
class GiroDrawer extends StatelessWidget {
  const GiroDrawer({
    required this.title,
    required this.child,
    this.headerContent,
    this.footer,
    this.onClose,
    this.width,
    super.key,
  });

  /// O título, no topo, ao lado do botão de fechar.
  final String title;

  /// O conteúdo, com o recuo do Giro e rolagem.
  final Widget child;

  /// Algo entre o título e o fechar (o `headerContent` do React).
  final Widget? headerContent;

  /// O rodapé, fixo embaixo do conteúdo.
  final Widget? footer;

  /// Chamado no fechar. Sem ele, o botão fecha o drawer aberto pelo Scaffold.
  final VoidCallback? onClose;

  /// A largura (o `customWidth` do React). Sem ela, a do token ([GiroDrawerSpec.width]).
  final double? width;

  /// Até esta largura de tela, o drawer ocupa a tela inteira (o `max-width: 768px` do React).
  static const double compactBreakpoint = 768;

  @override
  Widget build(BuildContext context) {
    final s = GiroDrawerSpec.of(context);
    final font = giroFont(context);
    final screen = MediaQuery.sizeOf(context).width;

    return Drawer(
      width: screen <= compactBreakpoint ? screen : width,
      child: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(
                GiroDrawerSpec.padding,
                GiroDrawerSpec.padding,
                GiroDrawerSpec.padding,
                0,
              ),
              child: Row(
                spacing: GiroDrawerSpec.headerGap,
                children: [
                  Expanded(
                    child: Semantics(
                      header: true,
                      child: Text(
                        title,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: font.copyWith(
                          fontSize: GiroDrawerSpec.titleFontSize,
                          fontWeight: GiroDrawerSpec.titleFontWeight,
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
                    size: GiroSize.lg,
                    onPressed: onClose ?? () => Navigator.of(context).maybePop(),
                  ),
                ],
              ),
            ),
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(GiroDrawerSpec.padding),
                child: DefaultTextStyle.merge(
                  style: font.copyWith(
                    fontSize: GiroDrawerSpec.contentFontSize,
                    fontWeight: GiroDrawerSpec.contentFontWeight,
                    color: s.contentColor,
                  ),
                  child: child,
                ),
              ),
            ),
            if (footer != null) footer!,
          ],
        ),
      ),
    );
  }
}

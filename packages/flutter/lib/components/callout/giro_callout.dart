import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../src/giro_font.dart';
import '../../tokens/giro_specs.dart';

/// A variante do Callout, que escolhe a cor do fundo (o `variant` do React).
enum GiroCalloutVariant { neutral, brand, success, alert }

/// O Callout do Giro: uma caixa de aviso no fluxo da página, com ícone, título, texto e botão de
/// fechar opcionais, como o Callout do React.
///
/// ```dart
/// GiroCallout(
///   variant: GiroCalloutVariant.alert,
///   icon: FluentIcons.warning_24_regular,
///   title: 'Atenção',
///   text: 'Confira os campos obrigatórios.',
///   onDismiss: () => setState(() => _aviso = false),
/// )
/// ```
///
/// O leitor de tela anuncia o Callout quando ele aparece ou muda (região viva).
class GiroCallout extends StatelessWidget {
  const GiroCallout({
    required this.text,
    this.title,
    this.variant = GiroCalloutVariant.neutral,
    this.icon,
    this.onDismiss,
    this.backgroundColor,
    this.textColor,
    super.key,
  });

  /// O texto do aviso.
  final String text;

  /// O título, acima do texto.
  final String? title;

  /// A variante, que escolhe a cor do fundo.
  final GiroCalloutVariant variant;

  /// O ícone, à esquerda, na cor do texto.
  final IconData? icon;

  /// Chamado no botão de fechar. Com ele, o botão aparece (o `dismiss` e o `onDismiss` do React).
  final VoidCallback? onDismiss;

  /// Troca a cor do fundo da variante.
  final Color? backgroundColor;

  /// Troca a cor do texto e do ícone.
  final Color? textColor;

  @override
  Widget build(BuildContext context) {
    final s = GiroCalloutSpec.of(context);
    final font = giroFont(context);
    final color = textColor ?? s.color;
    final background = backgroundColor ??
        switch (variant) {
          GiroCalloutVariant.neutral => s.backgroundDefault,
          GiroCalloutVariant.brand => s.backgroundBrand,
          GiroCalloutVariant.success => s.backgroundSuccess,
          GiroCalloutVariant.alert => s.backgroundAlert,
        };

    return Semantics(
      container: true,
      liveRegion: true,
      child: Container(
        width: double.infinity,
        constraints: BoxConstraints(
          minHeight: title == null ? GiroCalloutSpec.minHeight : GiroCalloutSpec.minHeightWithTitle,
        ),
        padding: const EdgeInsets.all(GiroCalloutSpec.padding),
        decoration: BoxDecoration(
          color: background,
          borderRadius: BorderRadius.circular(GiroCalloutSpec.radius),
        ),
        child: Row(
          children: [
            if (icon != null) ...[
              ExcludeSemantics(child: Icon(icon, size: GiroCalloutSpec.iconSize, color: color)),
              const SizedBox(width: GiroCalloutSpec.iconGap),
            ],
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (title != null) ...[
                    Text(
                      title!,
                      style: font.copyWith(
                        fontSize: GiroCalloutSpec.titleFontSize,
                        fontWeight: GiroCalloutSpec.titleFontWeight,
                        color: color,
                      ),
                    ),
                    const SizedBox(height: GiroCalloutSpec.gap),
                  ],
                  Text(
                    text,
                    style: font.copyWith(
                      fontSize: GiroCalloutSpec.textFontSize,
                      fontWeight: GiroCalloutSpec.textFontWeight,
                      color: color,
                    ),
                  ),
                ],
              ),
            ),
            if (onDismiss != null)
              IconButton(
                onPressed: onDismiss,
                icon: const Icon(FluentIcons.dismiss_24_regular),
                iconSize: GiroCalloutSpec.iconSize,
                tooltip: MaterialLocalizations.of(context).closeButtonTooltip,
                style: ButtonStyle(
                  foregroundColor: WidgetStatePropertyAll(color),
                  overlayColor: const WidgetStatePropertyAll(Colors.transparent),
                  padding: const WidgetStatePropertyAll(EdgeInsets.zero),
                  minimumSize: const WidgetStatePropertyAll(Size.square(GiroCalloutSpec.iconSize)),
                  tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                  shape: const WidgetStatePropertyAll(
                    RoundedRectangleBorder(
                      borderRadius: BorderRadius.all(Radius.circular(GiroCalloutSpec.dismissRadius)),
                    ),
                  ),
                  side: WidgetStateProperty.resolveWith(
                    (states) => states.contains(WidgetState.focused)
                        ? BorderSide(color: s.focusOutlineColor, width: GiroCalloutSpec.focusOutlineWidth)
                        : null,
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

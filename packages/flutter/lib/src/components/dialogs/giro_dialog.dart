import 'package:flutter/material.dart';
import '../../giro_font.dart';
import '../buttons/giro_button.dart';
import '../../types/giro_types.dart';
import '../../tokens/giro_specs.dart';
import 'dialog_theme.dart';

/// Dialog do Design System: título + descrição + até 2 ações (primária/secundária).
///
/// Regras do Dialog do Giro: ação secundária (outlined) só aparece
/// quando [textSecondaryAction] é informado; a primária (filled) é sempre exibida.
/// O corpo é o texto de [bodyContent] e, abaixo dele, o widget de [content] (um campo,
/// uma lista), os dois na mesma área com rolagem.
class GiroDialog extends StatelessWidget {
  const GiroDialog({
    required this.textPrimaryAction,
    required this.onPrimaryAction,
    super.key,
    this.title,
    this.bodyContent,
    this.content,
    this.textSecondaryAction,
    this.onSecondaryAction,
  });

  final String? title;
  final String? bodyContent;
  final Widget? content;
  final String textPrimaryAction;
  final String? textSecondaryAction;
  final VoidCallback onPrimaryAction;
  final VoidCallback? onSecondaryAction;

  bool get _hasSecondaryAction =>
      textSecondaryAction != null && textSecondaryAction!.trim().isNotEmpty;

  @override
  Widget build(BuildContext context) {
    final spec = GiroDialogSpec.of(context);
    final font = giroFont(context);
    final screen = MediaQuery.sizeOf(context);
    // A largura e a altura máxima são as do conteúdo: o espaço interno e a borda
    // ficam por fora (400 + 2 × 24 + 2 × 1 = 450 px).
    const chrome = 2 * (GiroDialogSpec.padding + GiroDialogSpec.borderWidth);
    final width = (screen.width <= _compactBreakpoint ? GiroDialogSpec.widthCompact : GiroDialogSpec.width) + chrome;

    return Dialog(
      // Sem a margem do Material (40 px dos lados): a largura vem só do token.
      insetPadding: EdgeInsets.zero,
      backgroundColor: spec.background,
      surfaceTintColor: Colors.transparent,
      shape: RoundedRectangleBorder(
        borderRadius: const BorderRadius.all(Radius.circular(GiroDialogSpec.radius)),
        side: BorderSide(color: spec.border, width: GiroDialogSpec.borderWidth),
      ),
      child: ConstrainedBox(
        constraints: BoxConstraints(
          minWidth: width,
          maxWidth: width,
          maxHeight: screen.height * _maxHeightFactor + chrome,
        ),
        child: Padding(
          padding: const EdgeInsets.all(GiroDialogSpec.padding),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              if (title != null) ...[
                // O título dá nome à janela, como o do AlertDialog.
                Semantics(
                  header: true,
                  namesRoute: true,
                  child: Text(title!, style: giroDialogTitleStyle(spec, font)),
                ),
                const SizedBox(height: GiroDialogSpec.titleMarginBottom),
              ],
              if (bodyContent != null || content != null) ...[
                Flexible(
                  child: SingleChildScrollView(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        if (bodyContent != null) Text(bodyContent!, style: giroDialogDescriptionStyle(spec, font)),
                        if (bodyContent != null && content != null)
                          const SizedBox(height: GiroDialogSpec.descriptionMarginBottom),
                        if (content != null) content!,
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: GiroDialogSpec.descriptionMarginBottom),
              ],
              // Lado a lado; sem espaço (texto grande, rótulo longo), um sobre o outro.
              OverflowBar(
                alignment: MainAxisAlignment.end,
                overflowAlignment: OverflowBarAlignment.end,
                spacing: GiroDialogSpec.gap,
                overflowSpacing: GiroDialogSpec.gap,
                children: [
                  if (_hasSecondaryAction)
                    GiroButton.outlined(text: textSecondaryAction!, size: GiroSize.lg, onPressed: onSecondaryAction),
                  GiroButton.filled(text: textPrimaryAction, size: GiroSize.lg, onPressed: onPrimaryAction),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// Até 1024 px de largura, o diálogo compacto; altura até metade da tela.
// Exceções do Flutter: o CSS usa esses valores em media query e em vh, que não viram token.
const double _compactBreakpoint = 1024;
const double _maxHeightFactor = 0.5;

/// Exibe o [GiroDialog] via `showDialog`, aplicando o overlay do Design System.
Future<T?> showGiroDialog<T>({
  required BuildContext context,
  required String textPrimaryAction,
  String? title,
  String? bodyContent,
  Widget? content,
  String? textSecondaryAction,
  VoidCallback? onPrimaryAction,
  VoidCallback? onSecondaryAction,
  bool barrierDismissible = true,
  bool useRootNavigator = true,
}) {
  return showDialog<T>(
    context: context,
    barrierDismissible: barrierDismissible,
    useRootNavigator: useRootNavigator,
    barrierColor: giroDialogBarrier(GiroDialogSpec.of(context)),
    builder: (dialogContext) => GiroDialog(
      title: title,
      bodyContent: bodyContent,
      content: content,
      textPrimaryAction: textPrimaryAction,
      textSecondaryAction: textSecondaryAction,
      onPrimaryAction:
          onPrimaryAction ?? () => Navigator.of(dialogContext).pop(),
      onSecondaryAction:
          onSecondaryAction ?? () => Navigator.of(dialogContext).pop(),
    ),
  );
}

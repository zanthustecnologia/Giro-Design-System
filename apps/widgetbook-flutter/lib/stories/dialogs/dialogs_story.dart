import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

WidgetbookComponent dialogsStory() {
  return WidgetbookComponent(
    name: 'Dialog',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.stringOrNull(
            label: 'title',
            description: react('title'),
            initialValue: 'Excluir item?',
          );
          final bodyContent = context.knobs.stringOrNull(
            label: 'bodyContent',
            description: react('bodyContent'),
            initialValue: 'Esta ação não pode ser desfeita.',
          );
          final textPrimaryAction = context.knobs.string(
            label: 'textPrimaryAction',
            description: react('textPrimaryAction'),
            initialValue: 'Excluir',
          );
          final textSecondaryAction = context.knobs.stringOrNull(
            label: 'textSecondaryAction',
            description: react('textSecondaryAction'),
            initialValue: 'Cancelar',
          );

          // O diálogo aparece no lugar, para os knobs mudarem na hora; o botão abre de verdade,
          // com o véu (o `show` do React é o `showGiroDialog`).
          return SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                GiroDialog(
                  title: title,
                  bodyContent: bodyContent,
                  textPrimaryAction: textPrimaryAction,
                  textSecondaryAction: textSecondaryAction,
                  onPrimaryAction: () {},
                  onSecondaryAction: () {},
                ),
                const SizedBox(height: 24),
                GiroButton.outlined(
                  text: 'Abrir como diálogo',
                  onPressed: () => showGiroDialog<void>(
                    context: context,
                    title: title,
                    bodyContent: bodyContent,
                    textPrimaryAction: textPrimaryAction,
                    textSecondaryAction: textSecondaryAction,
                  ),
                ),
              ],
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Conteúdo longo',
        builder: (context) {
          return GiroButton.filled(
            text: 'Abrir diálogo',
            onPressed: () => showGiroDialog<void>(
              context: context,
              title: 'Termos de uso',
              bodyContent: List.filled(
                8,
                'Ao continuar, você concorda com os termos de uso e a política de privacidade. '
                'Leia com atenção antes de seguir.',
              ).join('\n\n'),
              textPrimaryAction: 'Aceitar',
              textSecondaryAction: 'Recusar',
            ),
          );
        },
      ),
    ],
  );
}

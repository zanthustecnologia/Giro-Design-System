import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// Um exemplo da story Variações, com a legenda acima.
Widget _caption(BuildContext context, String caption, Widget child) => Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(caption, style: Theme.of(context).textTheme.labelMedium),
        const SizedBox(height: GiroTokens.spaceGapXs),
        child,
      ],
    );

WidgetbookComponent dialogsStory() {
  return WidgetbookComponent(
    name: 'Dialog',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.stringOrNull(
            label: 'title',
            description: 'Título: a pergunta ou a decisão, em poucas palavras.',
            initialValue: 'Excluir item?',
          );
          final bodyContent = context.knobs.stringOrNull(
            label: 'bodyContent',
            description: 'Texto abaixo do título, com a consequência da decisão.',
            initialValue: 'Esta ação não pode ser desfeita.',
          );
          final textPrimaryAction = context.knobs.string(
            label: 'textPrimaryAction',
            description: 'Rótulo da ação principal, com o verbo do que acontece (Excluir, Salvar).',
            initialValue: 'Excluir',
          );
          final textSecondaryAction = context.knobs.stringOrNull(
            label: 'textSecondaryAction',
            description: 'Rótulo da ação secundária, que fecha sem fazer nada. Sem ele, só a principal aparece.',
            initialValue: 'Cancelar',
          );

          // O diálogo aparece no lugar, para os knobs mudarem na hora; o botão abre de verdade,
          // com o véu, pelo `showGiroDialog`.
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
                    useRootNavigator: false,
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
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerSm),
            child: Wrap(
              spacing: GiroTokens.spaceGapLg,
              runSpacing: GiroTokens.spaceGapLg,
              alignment: WrapAlignment.center,
              children: [
                _caption(
                  context,
                  'Confirmação',
                  GiroDialog(
                    title: 'Excluir item?',
                    bodyContent: 'Esta ação não pode ser desfeita.',
                    textPrimaryAction: 'Excluir',
                    textSecondaryAction: 'Cancelar',
                    onPrimaryAction: () {},
                    onSecondaryAction: () {},
                  ),
                ),
                _caption(
                  context,
                  'Só a ação principal',
                  GiroDialog(
                    title: 'Pedido enviado',
                    bodyContent: 'Você recebe um aviso quando ele for aprovado.',
                    textPrimaryAction: 'Entendi',
                    onPrimaryAction: () {},
                  ),
                ),
                _caption(
                  context,
                  'Com conteúdo',
                  GiroDialog(
                    title: 'Renomear lista',
                    content: const GiroTextField(label: 'Nome', hintText: 'Compras do mês'),
                    textPrimaryAction: 'Salvar',
                    textSecondaryAction: 'Cancelar',
                    onPrimaryAction: () {},
                    onSecondaryAction: () {},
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
              useRootNavigator: false,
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

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _estados = ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Paraná', 'Bahia'];

/// A folha desenhada na página, sem abrir: a caixa do tema (fundo, cantos de cima e alça) e o
/// conteúdo. O fechar não faz nada.
Widget _inline(String caption, GiroBottomSheet sheet) {
  return Builder(
    builder: (context) {
      final s = GiroBottomSheetSpec.of(context);
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(caption, style: Theme.of(context).textTheme.labelMedium),
          const SizedBox(height: GiroTokens.spaceStackXs),
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 340, maxHeight: 300),
            child: Material(
              color: s.background,
              shape: Theme.of(context).bottomSheetTheme.shape,
              clipBehavior: Clip.antiAlias,
              elevation: 2,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  SizedBox(
                    height: 48,
                    child: Center(
                      child: Container(
                        width: 32,
                        height: 4,
                        decoration: BoxDecoration(
                          color: s.handleColor,
                          borderRadius: BorderRadius.circular(GiroTokens.radiusRound),
                        ),
                      ),
                    ),
                  ),
                  Flexible(child: sheet),
                ],
              ),
            ),
          ),
        ],
      );
    },
  );
}

List<Widget> _actions(BuildContext context) => [
      GiroButton.outlined(text: 'Voltar', fullWidth: true, onPressed: () => Navigator.pop(context)),
      GiroButton.filled(text: 'Confirmar', fullWidth: true, onPressed: () => Navigator.pop(context)),
    ];

Widget _list() => ListView(
      shrinkWrap: true,
      padding: const EdgeInsets.only(bottom: GiroBottomSheetSpec.padding),
      children: [
        for (final estado in _estados) ListTile(title: Text(estado), onTap: () {}),
      ],
    );

WidgetbookComponent bottomSheetStory() {
  return WidgetbookComponent(
    name: 'BottomSheet',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.string(
            label: 'title',
            description: 'O título, com o botão de fechar ao lado. Vazio, a folha fica sem cabeçalho.',
            initialValue: 'Cancelar pedido?',
          );
          final content = context.knobs.string(
            label: 'Conteúdo do exemplo',
            description: 'O texto do conteúdo (child).',
            initialValue: 'O cliente recebe um aviso por e-mail.',
          );
          final actions = context.knobs.boolean(
            label: 'actions',
            description: 'Botões fixos embaixo do conteúdo, lado a lado e com a mesma largura.',
            initialValue: true,
          );
          final headerContent = context.knobs.boolean(
            label: 'headerContent',
            description: 'Algo entre o título e o fechar, como um botão de texto "Limpar".',
            initialValue: false,
          );
          final isDismissible = context.knobs.boolean(
            label: 'isDismissible',
            description: 'Fecha ao tocar fora da folha (parâmetro do showGiroBottomSheet).',
            initialValue: true,
          );
          final enableDrag = context.knobs.boolean(
            label: 'enableDrag',
            description: 'Fecha ao arrastar a alça para baixo (parâmetro do showGiroBottomSheet).',
            initialValue: true,
          );

          return GiroButton(
            text: 'Abrir',
            icon: const Icon(FluentIcons.panel_bottom_20_regular),
            onPressed: () => showGiroBottomSheet<void>(
              context: context,
              isDismissible: isDismissible,
              enableDrag: enableDrag,
              builder: (context) => GiroBottomSheet(
                title: title.isEmpty ? null : title,
                headerContent:
                    headerContent ? GiroButton.text(text: 'Limpar', size: GiroSize.sm, onPressed: () {}) : null,
                actions: actions ? _actions(context) : null,
                child: Text(content),
              ),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: Wrap(
              spacing: GiroTokens.spaceGapLg,
              runSpacing: GiroTokens.spaceGapLg,
              children: [
                _inline(
                  'Com título e ações',
                  GiroBottomSheet(
                    title: 'Cancelar pedido?',
                    onClose: () {},
                    actions: [
                      GiroButton.outlined(text: 'Voltar', fullWidth: true, onPressed: () {}),
                      GiroButton.filled(text: 'Cancelar', fullWidth: true, onPressed: () {}),
                    ],
                    child: const Text('O cliente recebe um aviso por e-mail.'),
                  ),
                ),
                _inline(
                  'Sem título, com uma lista',
                  GiroBottomSheet(scrollable: false, child: _list()),
                ),
                _inline(
                  'Com ação no cabeçalho',
                  GiroBottomSheet(
                    title: 'Filtros',
                    onClose: () {},
                    headerContent: GiroButton.text(text: 'Limpar', size: GiroSize.sm, onPressed: () {}),
                    actions: [GiroButton.filled(text: 'Aplicar', fullWidth: true, onPressed: () {})],
                    child: const Text('Escolha os filtros da lista.'),
                  ),
                ),
                _inline(
                  'Conteúdo longo: rola, e o título e as ações ficam',
                  GiroBottomSheet(
                    title: 'Termos de uso',
                    onClose: () {},
                    actions: [GiroButton.filled(text: 'Aceitar', fullWidth: true, onPressed: () {})],
                    child: Text(List.filled(12, 'Texto dos termos de uso, com várias linhas.').join(' ')),
                  ),
                ),
              ],
            ),
          );
        },
      ),
    ],
  );
}

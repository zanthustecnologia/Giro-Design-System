import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent tooltipsStory() {
  return WidgetbookComponent(
    name: 'Tooltip',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final message = context.knobs.string(
            label: 'message',
            description: 'O texto de apoio. Aparece ao passar o mouse, focar ou tocar e segurar.',
            initialValue: 'Excluir pedido',
          );
          final preferBelow = context.knobs.boolean(
            label: 'preferBelow',
            description: 'Abre abaixo do elemento. Sem espaço na tela, abre do outro lado.',
            initialValue: true,
          );
          final verticalOffset = context.knobs.double.slider(
            label: 'verticalOffset',
            description: 'Distância entre o centro do elemento e o balão, em pixels.',
            initialValue: 24,
            min: 0,
            max: 48,
            divisions: 12,
          );
          final maxWidth = context.knobs.double.slider(
            label: 'Largura máxima',
            description: 'Largura máxima do balão (constraints); o texto quebra a linha ao passar dela.',
            initialValue: 320,
            min: 120,
            max: 480,
            divisions: 12,
          );

          return Tooltip(
            message: message,
            preferBelow: preferBelow,
            verticalOffset: verticalOffset,
            constraints: BoxConstraints(maxWidth: maxWidth),
            child: GiroButton(
              text: 'Excluir',
              icon: const Icon(FluentIcons.delete_20_regular),
              iconOnly: true,
              variant: GiroButtonVariant.text,
              onPressed: () {},
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  'Passe o mouse ou toque e segure em cada botão.',
                  style: Theme.of(context).textTheme.labelMedium,
                ),
                const SizedBox(height: GiroTokens.spaceStackMd),
                Wrap(
                  spacing: GiroTokens.spaceGapSm,
                  runSpacing: GiroTokens.spaceGapSm,
                  alignment: WrapAlignment.center,
                  children: [
                    Tooltip(
                      message: 'Abre abaixo do botão',
                      child: GiroButton.outlined(text: 'Abaixo', onPressed: () {}),
                    ),
                    Tooltip(
                      message: 'Abre acima do botão',
                      preferBelow: false,
                      child: GiroButton.outlined(text: 'Acima', onPressed: () {}),
                    ),
                    Tooltip(
                      message: 'Um texto de apoio mais longo quebra a linha na largura máxima do balão.',
                      constraints: const BoxConstraints(maxWidth: 240),
                      child: GiroButton.outlined(text: 'Texto longo', onPressed: () {}),
                    ),
                  ],
                ),
              ],
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Texto rico',
        builder: (context) {
          return const Tooltip(
            richMessage: TextSpan(
              children: [
                TextSpan(text: 'Atalho\n', style: TextStyle(fontWeight: FontWeight.bold)),
                TextSpan(text: 'Ctrl + S salva o pedido'),
              ],
            ),
            child: Icon(FluentIcons.question_circle_24_regular),
          );
        },
      ),
    ],
  );
}

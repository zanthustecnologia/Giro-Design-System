import 'package:flutter_giro/flutter_giro.dart';
import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:widgetbook/widgetbook.dart';

const _icons = <String, IconData?>{
  'nenhum': null,
  'add': FluentIcons.add_20_regular,
  'arrow_right': FluentIcons.arrow_right_20_regular,
  'delete': FluentIcons.delete_20_regular,
};

WidgetbookComponent buttonsStory() {
  return WidgetbookComponent(
    name: 'Button',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final text = context.knobs.string(
            label: 'text',
            description: 'Rótulo do botão. Só com ícone, vira o nome lido pelo leitor de tela.',
            initialValue: 'Salvar',
          );
          final variant = context.knobs.object.dropdown<GiroButtonVariant>(
            label: 'variant',
            description: 'filled para a ação principal, outlined para a secundária, text para a de menor peso.',
            options: GiroButtonVariant.values,
            labelBuilder: (value) => value.name,
          );
          final size = context.knobs.object.segmented<GiroSize>(
            label: 'size',
            description: 'Altura do botão: lg (padrão) ou sm, para áreas densas.',
            options: const [GiroSize.lg, GiroSize.sm],
            labelBuilder: (value) => value.name,
          );
          final icon = context.knobs.object.dropdown<String>(
            label: 'icon',
            description: 'Ícone ao lado do rótulo.',
            options: _icons.keys.toList(),
          );
          final iconPosition = context.knobs.object.segmented<GiroPosition>(
            label: 'iconPosition',
            description: 'Lado do ícone em relação ao rótulo.',
            options: const [GiroPosition.left, GiroPosition.right],
            labelBuilder: (value) => value.name,
          );
          final iconOnly = context.knobs.boolean(
            label: 'iconOnly',
            description: 'Mostra só o ícone; o texto continua como nome acessível. Precisa de icon.',
          );
          final fullWidth = context.knobs.boolean(
            label: 'fullWidth',
            description: 'Ocupa toda a largura disponível.',
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Desligado, o botão fica desabilitado e não responde ao toque.',
            initialValue: true,
          );
          final loading = context.knobs.boolean(
            label: 'loading',
            description: 'Carregando: o spinner toma o lugar do conteúdo, e o botão mantém a largura e não responde ao toque.',
          );

          final iconData = _icons[icon];
          return Padding(
            padding: const EdgeInsets.all(24),
            child: GiroButton(
              text: text,
              onPressed: () {},
              variant: variant,
              size: size,
              icon: iconData == null ? null : Icon(iconData),
              iconPosition: iconData == null ? GiroPosition.none : iconPosition,
              iconOnly: iconOnly && iconData != null,
              fullWidth: fullWidth,
              enabled: enabled,
              loading: loading,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                for (final size in const [GiroSize.lg, GiroSize.sm])
                  Padding(
                    padding: const EdgeInsets.only(bottom: 16),
                    child: Wrap(
                      spacing: 16,
                      runSpacing: 16,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        for (final variant in GiroButtonVariant.values) ...[
                          GiroButton(text: variant.name, onPressed: () {}, variant: variant, size: size),
                          GiroButton(
                            text: variant.name,
                            onPressed: () {},
                            variant: variant,
                            size: size,
                            icon: const Icon(FluentIcons.add_20_regular),
                          ),
                          GiroButton(
                            text: 'desabilitado',
                            onPressed: () {},
                            variant: variant,
                            size: size,
                            enabled: false,
                          ),
                          GiroButton(
                            text: 'carregando',
                            onPressed: () {},
                            variant: variant,
                            size: size,
                            loading: true,
                          ),
                        ],
                      ],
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

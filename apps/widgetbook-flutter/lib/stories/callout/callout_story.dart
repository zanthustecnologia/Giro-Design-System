import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _icons = {
  GiroCalloutVariant.neutral: FluentIcons.info_24_regular,
  GiroCalloutVariant.brand: FluentIcons.lightbulb_24_regular,
  GiroCalloutVariant.success: FluentIcons.checkmark_circle_24_regular,
  GiroCalloutVariant.alert: FluentIcons.warning_24_regular,
};

Widget _frame(Widget child) => Padding(
      padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
      child: Align(alignment: Alignment.topCenter, child: child),
    );

WidgetbookComponent calloutStory() {
  return WidgetbookComponent(
    name: 'Callout',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final variant = context.knobs.object.dropdown<GiroCalloutVariant>(
            label: 'variant',
            description: 'Cor do aviso conforme o sentido: neutral, brand, success ou alert.',
            options: GiroCalloutVariant.values,
            initialOption: GiroCalloutVariant.alert,
            labelBuilder: (value) => value.name,
          );
          final title = context.knobs.string(
            label: 'title',
            description: 'Título acima do texto. Opcional.',
            initialValue: 'Atenção',
          );
          final text = context.knobs.string(
            label: 'text',
            description: 'Texto do aviso.',
            initialValue: 'Confira os campos obrigatórios.',
          );
          final icon = context.knobs.boolean(
            label: 'icon',
            description: 'Ícone à esquerda, na cor do texto. Aqui, o ícone que combina com a variante.',
            initialValue: true,
          );
          final dismiss = context.knobs.boolean(
            label: 'onDismiss',
            description: 'Chamado ao fechar. Com ele, aparece o botão de fechar.',
          );
          final backgroundColor = context.knobs.colorOrNull(
            label: 'backgroundColor',
            description: 'Troca a cor do fundo da variante. Use só quando nenhuma variante serve.',
            initialValue: GiroColorScheme.of(context).surfaceBrandSubtle,
            defaultToNull: true,
          );
          final textColor = context.knobs.colorOrNull(
            label: 'textColor',
            description: 'Troca a cor do texto e do ícone.',
            initialValue: GiroColorScheme.of(context).textPrimary,
            defaultToNull: true,
          );

          return _frame(
            GiroCallout(
              variant: variant,
              title: title.isEmpty ? null : title,
              text: text,
              icon: icon ? _icons[variant] : null,
              onDismiss: dismiss ? () {} : null,
              backgroundColor: backgroundColor,
              textColor: textColor,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => _frame(
          Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              for (final variant in GiroCalloutVariant.values)
                Padding(
                  padding: const EdgeInsets.only(bottom: GiroTokens.spaceGapMd),
                  child: GiroCallout(
                    variant: variant,
                    icon: _icons[variant],
                    title: variant.name,
                    text: 'Texto do aviso.',
                  ),
                ),
            ],
          ),
        ),
      ),
    ],
  );
}

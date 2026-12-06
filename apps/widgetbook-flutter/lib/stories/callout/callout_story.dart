import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _icons = {
  GiroCalloutVariant.neutral: FluentIcons.info_24_regular,
  GiroCalloutVariant.brand: FluentIcons.lightbulb_24_regular,
  GiroCalloutVariant.success: FluentIcons.checkmark_circle_24_regular,
  GiroCalloutVariant.alert: FluentIcons.warning_24_regular,
};

WidgetbookComponent calloutStory() {
  return WidgetbookComponent(
    name: 'Callout',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final variant = context.knobs.object.dropdown<GiroCalloutVariant>(
            label: 'Variante',
            options: GiroCalloutVariant.values,
            initialOption: GiroCalloutVariant.alert,
            labelBuilder: (v) => v.name,
          );
          final title = context.knobs.string(label: 'Título', initialValue: 'Atenção');
          final text = context.knobs.string(label: 'Texto', initialValue: 'Confira os campos obrigatórios.');
          final withIcon = context.knobs.boolean(label: 'Ícone', initialValue: true);
          final dismiss = context.knobs.boolean(label: 'Fechar', initialValue: false);

          return Padding(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: Align(
              alignment: Alignment.topCenter,
              child: GiroCallout(
                variant: variant,
                title: title.isEmpty ? null : title,
                text: text,
                icon: withIcon ? _icons[variant] : null,
                onDismiss: dismiss ? () {} : null,
              ),
            ),
          );
        },
      ),
    ],
  );
}

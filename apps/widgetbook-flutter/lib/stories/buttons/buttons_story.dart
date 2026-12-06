import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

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
          final text = context.knobs.string(label: 'text', description: react('children'), initialValue: 'Salvar');
          final variant = context.knobs.object.dropdown<GiroButtonVariant>(
            label: 'variant',
            description: react('variant'),
            options: GiroButtonVariant.values,
            labelBuilder: (value) => value.name,
          );
          final size = context.knobs.object.segmented<GiroSize>(
            label: 'size',
            description: react('size'),
            options: const [GiroSize.lg, GiroSize.sm],
            labelBuilder: (value) => value.name,
          );
          final icon = context.knobs.object.dropdown<String>(
            label: 'icon',
            description: react('icon'),
            options: _icons.keys.toList(),
          );
          final iconPosition = context.knobs.object.segmented<GiroPosition>(
            label: 'iconPosition',
            description: react('iconPosition'),
            options: const [GiroPosition.left, GiroPosition.right],
            labelBuilder: (value) => value.name,
          );
          final iconOnly = context.knobs.boolean(label: 'iconOnly', description: react('iconOnly'));
          final fullWidth = context.knobs.boolean(label: 'fullWidth', description: react('fullWidth'));
          final enabled = context.knobs.boolean(label: 'enabled', description: react('disabled'), initialValue: true);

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

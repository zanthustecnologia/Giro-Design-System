import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

GiroSize _size(BuildContext context) => context.knobs.object.dropdown<GiroSize>(
      label: 'Tamanho',
      options: const [GiroSize.lg, GiroSize.sm],
      initialOption: GiroSize.lg,
      labelBuilder: (v) => v.name,
    );

WidgetbookComponent avatarsStory() {
  return WidgetbookComponent(
    name: 'Avatars',
    useCases: [
      WidgetbookUseCase(
        name: 'With Initials',
        builder: (context) {
          final initials = context.knobs.string(label: 'Iniciais', initialValue: 'AM');
          return Center(child: GiroAvatar(text: initials, size: _size(context)));
        },
      ),
      WidgetbookUseCase(
        name: 'With Icon',
        builder: (context) => Center(
          child: GiroAvatar(icon: FluentIcons.person_24_regular, size: _size(context), semanticLabel: 'Perfil'),
        ),
      ),
      WidgetbookUseCase(
        name: 'Sizes',
        builder: (context) => const Center(
          child: Wrap(
            spacing: GiroTokens.spaceGapMd,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              GiroAvatar(text: 'LG'),
              GiroAvatar(text: 'SM', size: GiroSize.sm),
            ],
          ),
        ),
      ),
    ],
  );
}

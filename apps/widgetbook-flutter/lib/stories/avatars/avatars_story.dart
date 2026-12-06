import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

const _icons = <String, IconData?>{
  'nenhum': null,
  'person': FluentIcons.person_24_regular,
  'building': FluentIcons.building_24_regular,
};

WidgetbookComponent avatarsStory() {
  return WidgetbookComponent(
    name: 'Avatar',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final text = context.knobs.string(label: 'text', description: react('text'), initialValue: 'AM');
          final icon = context.knobs.object.dropdown<String>(
            label: 'icon',
            description: react('icon'),
            options: _icons.keys.toList(),
          );
          final image = context.knobs.string(
            label: 'image',
            description: '${react('src')}. Cole a URL de uma foto; sem ela, aparecem o texto ou o ícone.',
          );
          final size = context.knobs.object.segmented<GiroSize>(
            label: 'size',
            description: react('size'),
            options: const [GiroSize.lg, GiroSize.sm],
            labelBuilder: (value) => value.name,
          );

          return GiroAvatar(
            text: text.isEmpty ? null : text,
            icon: _icons[icon],
            image: image.isEmpty ? null : NetworkImage(image),
            size: size,
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => const Wrap(
          spacing: GiroTokens.spaceGapMd,
          runSpacing: GiroTokens.spaceGapMd,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            GiroAvatar(text: 'AM'),
            GiroAvatar(icon: FluentIcons.person_24_regular, semanticLabel: 'Perfil'),
            GiroAvatar(text: 'AM', size: GiroSize.sm),
            GiroAvatar(icon: FluentIcons.person_24_regular, size: GiroSize.sm, semanticLabel: 'Perfil'),
          ],
        ),
      ),
    ],
  );
}

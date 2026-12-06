import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent badgesStory() {
  return WidgetbookComponent(
    name: 'Badges',
    useCases: [
      WidgetbookUseCase(
        name: 'With Label',
        builder: (context) {
          final label = context.knobs.string(label: 'Label', initialValue: '3');
          
          return Center(
            child: Badge(
              label: Text(label),
              child: const Icon(FluentIcons.alert_24_regular, size: 32),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Dot Badge',
        builder: (context) {
          return const Center(
            child: Badge(
              child: Icon(FluentIcons.alert_24_regular, size: 32),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Marca',
        builder: (context) {
          final spec = GiroBadgeSpec.of(context);
          return Center(
            child: Badge(
              label: const Text('2'),
              backgroundColor: spec.backgroundBrand,
              textColor: spec.colorBrand,
              child: const Icon(FluentIcons.filter_24_regular, size: GiroTokens.sizeIconLg),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'On IconButton',
        builder: (context) {
          return Center(
            child: Badge(
              label: const Text('99+'),
              child: IconButton(
                icon: const Icon(FluentIcons.mail_24_regular),
                onPressed: () {},
              ),
            ),
          );
        },
      ),
    ],
  );
}

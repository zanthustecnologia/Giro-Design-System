import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent iconButtonsStory() {
  return WidgetbookComponent(
    name: 'Icon Buttons',
    useCases: [
      WidgetbookUseCase(
        name: 'IconButton',
        builder: (context) {
          final disabled = context.knobs.boolean(label: 'Disabled');
          
          return Center(
            child: IconButton(
              onPressed: disabled ? null : () {},
              icon: const Icon(FluentIcons.heart_24_regular),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'IconButton.filled',
        builder: (context) {
          final disabled = context.knobs.boolean(label: 'Disabled');
          
          return Center(
            child: IconButton.filled(
              onPressed: disabled ? null : () {},
              icon: const Icon(FluentIcons.heart_24_regular),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'IconButton.filledTonal',
        builder: (context) {
          final disabled = context.knobs.boolean(label: 'Disabled');
          
          return Center(
            child: IconButton.filledTonal(
              onPressed: disabled ? null : () {},
              icon: const Icon(FluentIcons.heart_24_regular),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'IconButton.outlined',
        builder: (context) {
          final disabled = context.knobs.boolean(label: 'Disabled');
          
          return Center(
            child: IconButton.outlined(
              onPressed: disabled ? null : () {},
              icon: const Icon(FluentIcons.heart_24_regular),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'All Variants',
        builder: (context) {
          return Center(
            child: Wrap(
              spacing: 16,
              runSpacing: 16,
              alignment: WrapAlignment.center,
              children: [
                IconButton(onPressed: () {}, icon: const Icon(FluentIcons.heart_24_regular)),
                IconButton.filled(onPressed: () {}, icon: const Icon(FluentIcons.heart_24_regular)),
                IconButton.filledTonal(onPressed: () {}, icon: const Icon(FluentIcons.heart_24_regular)),
                IconButton.outlined(onPressed: () {}, icon: const Icon(FluentIcons.heart_24_regular)),
              ],
            ),
          );
        },
      ),
    ],
  );
}

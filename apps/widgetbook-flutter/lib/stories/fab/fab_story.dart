import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent fabStory() {
  return WidgetbookComponent(
    name: 'FAB',
    useCases: [
      WidgetbookUseCase(
        name: 'Regular',
        builder: (context) {
          return Center(
            child: FloatingActionButton(
              onPressed: () {},
              child: const Icon(FluentIcons.add_24_regular),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Small',
        builder: (context) {
          return Center(
            child: FloatingActionButton.small(
              onPressed: () {},
              child: const Icon(FluentIcons.add_24_regular),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Large',
        builder: (context) {
          return Center(
            child: FloatingActionButton.large(
              onPressed: () {},
              child: const Icon(FluentIcons.add_24_regular),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Extended',
        builder: (context) {
          final text = context.knobs.string(label: 'Label', initialValue: 'Create');
          
          return Center(
            child: FloatingActionButton.extended(
              onPressed: () {},
              icon: const Icon(FluentIcons.add_24_regular),
              label: Text(text),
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
                FloatingActionButton.small(onPressed: () {}, child: const Icon(FluentIcons.add_24_regular)),
                FloatingActionButton(onPressed: () {}, child: const Icon(FluentIcons.add_24_regular)),
                FloatingActionButton.large(onPressed: () {}, child: const Icon(FluentIcons.add_24_regular)),
                FloatingActionButton.extended(
                  onPressed: () {},
                  icon: const Icon(FluentIcons.add_24_regular),
                  label: const Text('Extended'),
                ),
              ],
            ),
          );
        },
      ),
    ],
  );
}

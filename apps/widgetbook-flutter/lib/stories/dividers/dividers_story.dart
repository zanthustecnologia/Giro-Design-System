import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent dividersStory() {
  return WidgetbookComponent(
    name: 'Dividers',
    useCases: [
      WidgetbookUseCase(
        name: 'Horizontal',
        builder: (context) {
          return const Center(
            child: SizedBox(
              width: 300,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  ListTile(title: Text('Item 1')),
                  Divider(),
                  ListTile(title: Text('Item 2')),
                  Divider(),
                  ListTile(title: Text('Item 3')),
                ],
              ),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Vertical',
        builder: (context) {
          return Center(
            child: SizedBox(
              height: 100,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  IconButton(icon: const Icon(FluentIcons.home_24_regular), onPressed: () {}),
                  const VerticalDivider(),
                  IconButton(icon: const Icon(FluentIcons.search_24_regular), onPressed: () {}),
                  const VerticalDivider(),
                  IconButton(icon: const Icon(FluentIcons.person_24_regular), onPressed: () {}),
                ],
              ),
            ),
          );
        },
      ),
    ],
  );
}

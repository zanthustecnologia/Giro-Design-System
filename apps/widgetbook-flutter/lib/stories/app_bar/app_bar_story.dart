import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent appBarStory() {
  return WidgetbookComponent(
    name: 'AppBar',
    useCases: [
      WidgetbookUseCase(
        name: 'Basic',
        builder: (context) {
          return Scaffold(
            appBar: AppBar(
              title: const Text('App Bar'),
            ),
            body: const Center(
              child: Text('Content'),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'With Actions',
        builder: (context) {
          return Scaffold(
            appBar: AppBar(
              leading: IconButton(
                icon: const Icon(FluentIcons.navigation_24_regular),
                onPressed: () {},
              ),
              title: const Text('App Bar'),
              actions: [
                IconButton(
                  icon: const Icon(FluentIcons.search_24_regular),
                  onPressed: () {},
                ),
                IconButton(
                  icon: const Icon(FluentIcons.more_vertical_24_regular),
                  onPressed: () {},
                ),
              ],
            ),
            body: const Center(
              child: Text('Content'),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Centered Title',
        builder: (context) {
          return Scaffold(
            appBar: AppBar(
              centerTitle: true,
              title: const Text('Centered Title'),
              leading: IconButton(
                icon: const Icon(FluentIcons.arrow_left_24_regular),
                onPressed: () {},
              ),
            ),
            body: const Center(
              child: Text('Content'),
            ),
          );
        },
      ),
    ],
  );
}

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent menuStory() {
  return WidgetbookComponent(
    name: 'Menu',
    useCases: [
      WidgetbookUseCase(
        name: 'MenuAnchor',
        builder: (context) {
          return Center(
            child: MenuAnchor(
              crossAxisUnconstrained: false,
              builder: (context, controller, child) {
                return FilledButton(
                  onPressed: () {
                    if (controller.isOpen) {
                      controller.close();
                    } else {
                      controller.open();
                    }
                  },
                  child: const Text('Open Menu'),
                );
              },
              menuChildren: [
                MenuItemButton(
                  leadingIcon: const Icon(FluentIcons.edit_16_regular),
                  child: const Text('Edit'),
                  onPressed: () {},
                ),
                MenuItemButton(
                  leadingIcon: const Icon(FluentIcons.copy_16_regular),
                  child: const Text('Copy'),
                  onPressed: () {},
                ),
                const Divider(),
                MenuItemButton(
                  leadingIcon: const Icon(FluentIcons.delete_16_regular),
                  child: const Text('Delete'),
                  onPressed: () {},
                ),
              ],
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Submenu',
        builder: (context) {
          return Center(
            child: MenuAnchor(
              crossAxisUnconstrained: false,
              builder: (context, controller, child) {
                return FilledButton(
                  onPressed: () {
                    if (controller.isOpen) {
                      controller.close();
                    } else {
                      controller.open();
                    }
                  },
                  child: const Text('Open Menu with Submenu'),
                );
              },
              menuChildren: [
                MenuItemButton(
                  child: const Text('New'),
                  onPressed: () {},
                ),
                SubmenuButton(
                  menuChildren: [
                    MenuItemButton(
                      child: const Text('Document'),
                      onPressed: () {},
                    ),
                    MenuItemButton(
                      child: const Text('Spreadsheet'),
                      onPressed: () {},
                    ),
                    MenuItemButton(
                      child: const Text('Presentation'),
                      onPressed: () {},
                    ),
                  ],
                  child: const Text('Create'),
                ),
                const Divider(),
                MenuItemButton(
                  child: const Text('Settings'),
                  onPressed: () {},
                ),
              ],
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'MenuBar',
        builder: (context) {
          return Scaffold(
            body: Column(
              children: [
                MenuBar(
                  children: [
                    SubmenuButton(
                      menuChildren: [
                        MenuItemButton(
                          child: const Text('New'),
                          onPressed: () {},
                        ),
                        MenuItemButton(
                          child: const Text('Open'),
                          onPressed: () {},
                        ),
                        const Divider(),
                        MenuItemButton(
                          child: const Text('Exit'),
                          onPressed: () {},
                        ),
                      ],
                      child: const Text('File'),
                    ),
                    SubmenuButton(
                      menuChildren: [
                        MenuItemButton(
                          child: const Text('Undo'),
                          onPressed: () {},
                        ),
                        MenuItemButton(
                          child: const Text('Redo'),
                          onPressed: () {},
                        ),
                      ],
                      child: const Text('Edit'),
                    ),
                    SubmenuButton(
                      menuChildren: [
                        MenuItemButton(
                          child: const Text('About'),
                          onPressed: () {},
                        ),
                      ],
                      child: const Text('Help'),
                    ),
                  ],
                ),
                const Expanded(
                  child: Center(
                    child: Text('MenuBar content area'),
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

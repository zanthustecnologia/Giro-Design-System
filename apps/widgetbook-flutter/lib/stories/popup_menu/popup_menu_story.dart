import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent popupMenuStory() {
  return WidgetbookComponent(
    name: 'PopupMenu',
    useCases: [
      WidgetbookUseCase(
        name: 'Basic',
        builder: (context) {
          return Center(
            child: PopupMenuButton<String>(
              icon: const Icon(FluentIcons.more_vertical_24_regular),
              itemBuilder: (context) => [
                const PopupMenuItem(value: 'edit', child: Text('Edit')),
                const PopupMenuItem(value: 'delete', child: Text('Delete')),
                const PopupMenuItem(value: 'share', child: Text('Share')),
              ],
              onSelected: (value) {},
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'With Icons',
        builder: (context) {
          return Center(
            child: PopupMenuButton<String>(
              icon: const Icon(FluentIcons.more_vertical_24_regular),
              itemBuilder: (context) => [
                const PopupMenuItem(
                  value: 'edit',
                  child: Row(
                    children: [
                      Icon(FluentIcons.edit_16_regular, size: GiroTokens.sizeIconSm),
                      SizedBox(width: 8),
                      Text('Edit'),
                    ],
                  ),
                ),
                const PopupMenuItem(
                  value: 'delete',
                  child: Row(
                    children: [
                      Icon(FluentIcons.delete_16_regular, size: GiroTokens.sizeIconSm),
                      SizedBox(width: 8),
                      Text('Delete'),
                    ],
                  ),
                ),
                const PopupMenuDivider(),
                const PopupMenuItem(
                  value: 'share',
                  child: Row(
                    children: [
                      Icon(FluentIcons.share_16_regular, size: GiroTokens.sizeIconSm),
                      SizedBox(width: 8),
                      Text('Share'),
                    ],
                  ),
                ),
              ],
              onSelected: (value) {},
            ),
          );
        },
      ),
    ],
  );
}

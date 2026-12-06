import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent listTileStory() {
  return WidgetbookComponent(
    name: 'ListTile',
    useCases: [
      WidgetbookUseCase(
        name: 'Basic',
        builder: (context) {
          final title = context.knobs.string(label: 'Title', initialValue: 'Title');
          final subtitle = context.knobs.string(label: 'Subtitle', initialValue: 'Subtitle');
          
          return Center(
            child: SizedBox(
              width: 400,
              child: Card(
                child: ListTile(
                  leading: const Icon(FluentIcons.person_24_regular),
                  title: Text(title),
                  subtitle: Text(subtitle),
                  trailing: const Icon(FluentIcons.arrow_right_24_regular),
                  onTap: () {},
                ),
              ),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Three Line',
        builder: (context) {
          return Center(
            child: SizedBox(
              width: 400,
              child: Card(
                child: ListTile(
                  leading: const GiroAvatar(icon: FluentIcons.person_24_regular, size: GiroSize.sm),
                  title: const Text('Title'),
                  subtitle: const Text('Subtitle line 1\nSubtitle line 2'),
                  isThreeLine: true,
                  trailing: const Icon(FluentIcons.more_vertical_24_regular),
                  onTap: () {},
                ),
              ),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'CheckboxListTile',
        builder: (context) {
          return Center(
            child: SizedBox(
              width: 400,
              child: Card(
                child: CheckboxListTile(
                  title: const Text('Enable notifications'),
                  subtitle: const Text('Receive alerts'),
                  value: true,
                  onChanged: (value) {},
                ),
              ),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'SwitchListTile',
        builder: (context) {
          return Center(
            child: SizedBox(
              width: 400,
              child: Card(
                child: SwitchListTile(
                  title: const Text('Dark Mode'),
                  subtitle: const Text('Use dark theme'),
                  value: false,
                  onChanged: (value) {},
                ),
              ),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'List Example',
        builder: (context) {
          return Center(
            child: SizedBox(
              width: 400,
              child: Card(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: List.generate(5, (index) {
                    return ListTile(
                      leading: GiroAvatar(text: '${index + 1}', size: GiroSize.sm),
                      title: Text('Item ${index + 1}'),
                      subtitle: Text('Description ${index + 1}'),
                      trailing: const Icon(FluentIcons.chevron_right_24_regular),
                      onTap: () {},
                    );
                  }),
                ),
              ),
            ),
          );
        },
      ),
    ],
  );
}

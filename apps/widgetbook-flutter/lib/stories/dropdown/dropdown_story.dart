import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent dropdownStory() {
  return WidgetbookComponent(
    name: 'Dropdown',
    useCases: [
      WidgetbookUseCase(
        name: 'DropdownButton',
        builder: (context) {
          return Center(
            child: DropdownButton<String>(
              icon: const Icon(FluentIcons.chevron_down_16_regular),
              value: 'one',
              items: const [
                DropdownMenuItem(value: 'one', child: Text('Option One')),
                DropdownMenuItem(value: 'two', child: Text('Option Two')),
                DropdownMenuItem(value: 'three', child: Text('Option Three')),
              ],
              onChanged: (value) {},
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'DropdownButtonFormField',
        builder: (context) {
          return Center(
            child: SizedBox(
              width: 300,
              child: DropdownButtonFormField<String>(
                icon: const Icon(FluentIcons.chevron_down_16_regular),
                decoration: const InputDecoration(
                  labelText: 'Select Option',
                  border: OutlineInputBorder(),
                ),
                initialValue: 'one',
                items: const [
                  DropdownMenuItem(value: 'one', child: Text('Option One')),
                  DropdownMenuItem(value: 'two', child: Text('Option Two')),
                  DropdownMenuItem(value: 'three', child: Text('Option Three')),
                ],
                onChanged: (value) {},
              ),
            ),
          );
        },
      ),
    ],
  );
}

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

String _date(DateTime date) =>
    '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';

/// Um botão que abre o seletor e mostra o que foi escolhido.
class _Opener extends StatefulWidget {
  const _Opener({required this.label, required this.open});

  final String label;
  final Future<String?> Function(BuildContext context) open;

  @override
  State<_Opener> createState() => _OpenerState();
}

class _OpenerState extends State<_Opener> {
  String? _result;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        GiroButton.outlined(
          text: widget.label,
          icon: const Icon(FluentIcons.calendar_20_regular),
          onPressed: () async {
            final result = await widget.open(context);
            if (result != null && mounted) setState(() => _result = result);
          },
        ),
        const SizedBox(height: 16),
        Text(_result == null ? 'Nada escolhido' : 'Escolhido: $_result'),
      ],
    );
  }
}

WidgetbookComponent datePickerStory() {
  return WidgetbookComponent(
    name: 'DatePicker',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final today = DateUtils.dateOnly(DateTime.now());
          final helpText = context.knobs.stringOrNull(
            label: 'helpText',
            description: react('label'),
            initialValue: 'Data de entrega',
          );
          final initialDate = context.knobs.dateTimeOrNull(
            label: 'initialDate',
            description: react('value / defaultValue'),
            initialValue: today,
            start: DateTime(today.year - 5),
            end: DateTime(today.year + 5),
          );
          final firstDate = context.knobs.dateTime(
            label: 'firstDate',
            description: react('minDate'),
            initialValue: DateTime(today.year - 1),
            start: DateTime(today.year - 10),
            end: today,
          );
          final lastDate = context.knobs.dateTime(
            label: 'lastDate',
            description: react('maxDate'),
            initialValue: DateTime(today.year + 1, 12, 31),
            start: today,
            end: DateTime(today.year + 10),
          );
          final entryMode = context.knobs.object.dropdown<DatePickerEntryMode>(
            label: 'initialEntryMode',
            description: react('showCalendar (false = inputOnly)'),
            options: DatePickerEntryMode.values,
            labelBuilder: (value) => value.name,
          );

          final clamped = initialDate == null || initialDate.isBefore(firstDate) || initialDate.isAfter(lastDate)
              ? null
              : initialDate;
          return _Opener(
            label: 'Escolher data',
            open: (context) async {
              final date = await showDatePicker(
                context: context,
                helpText: helpText,
                initialDate: clamped,
                firstDate: firstDate,
                lastDate: lastDate,
                initialEntryMode: entryMode,
                switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
                switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
              );
              return date == null ? null : _date(date);
            },
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Intervalo de datas',
        builder: (context) {
          return _Opener(
            label: 'Escolher período',
            open: (context) async {
              final today = DateUtils.dateOnly(DateTime.now());
              final range = await showDateRangePicker(
                context: context,
                firstDate: DateTime(today.year - 1),
                lastDate: DateTime(today.year + 1, 12, 31),
                switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
                switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
              );
              return range == null ? null : '${_date(range.start)} a ${_date(range.end)}';
            },
          );
        },
      ),
    ],
  );
}

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

String _date(DateTime date) =>
    '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';

/// Um botão que abre o seletor e mostra o que foi escolhido.
class _Opener extends StatefulWidget {
  const _Opener({required this.label, required this.open, super.key});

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
          final range = context.knobs.object.segmented<bool>(
            label: 'Modo',
            description: 'Uma data (showDatePicker) ou um período, com início e fim (showDateRangePicker).',
            options: const [false, true],
            labelBuilder: (value) => value ? 'período' : 'data',
          );
          final helpText = context.knobs.stringOrNull(
            label: 'helpText',
            description: 'Título no topo do seletor: diga qual data se escolhe.',
            initialValue: 'Data de entrega',
          );
          final initialDate = context.knobs.dateTimeOrNull(
            label: 'initialDate',
            description: 'Data já marcada ao abrir; no período, o início, com o fim uma semana depois. '
                'Precisa estar entre firstDate e lastDate.',
            initialValue: today,
            start: DateTime(today.year - 5),
            end: DateTime(today.year + 5),
          );
          final firstDate = context.knobs.dateTime(
            label: 'firstDate',
            description: 'Primeira data que se pode escolher.',
            initialValue: DateTime(today.year - 1),
            start: DateTime(today.year - 10),
            end: today,
          );
          final lastDate = context.knobs.dateTime(
            label: 'lastDate',
            description: 'Última data que se pode escolher.',
            initialValue: DateTime(today.year + 1, 12, 31),
            start: today,
            end: DateTime(today.year + 10),
          );
          final entryMode = context.knobs.object.dropdown<DatePickerEntryMode>(
            label: 'initialEntryMode',
            description: 'Como o seletor abre: calendar (calendário) ou input (digitação). '
                'As versões Only não deixam trocar.',
            options: DatePickerEntryMode.values,
            labelBuilder: (value) => value.name,
          );

          final clamped = initialDate == null || initialDate.isBefore(firstDate) || initialDate.isAfter(lastDate)
              ? null
              : initialDate;
          return Center(
            child: _Opener(
              key: ValueKey(range),
              label: range ? 'Escolher período' : 'Escolher data',
              open: (context) async {
                if (range) {
                  final end = clamped?.add(const Duration(days: 7));
                  final period = await showDateRangePicker(
                    context: context,
                    useRootNavigator: false,
                    helpText: helpText,
                    initialDateRange:
                        clamped == null || end!.isAfter(lastDate) ? null : DateTimeRange(start: clamped, end: end),
                    firstDate: firstDate,
                    lastDate: lastDate,
                    initialEntryMode: entryMode,
                    switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
                    switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
                  );
                  return period == null ? null : '${_date(period.start)} a ${_date(period.end)}';
                }
                final date = await showDatePicker(
                  context: context,
                  useRootNavigator: false,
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
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          final today = DateUtils.dateOnly(DateTime.now());
          Future<String?> open(BuildContext context, DatePickerEntryMode mode) async {
            final date = await showDatePicker(
              context: context,
              useRootNavigator: false,
              initialDate: today,
              firstDate: DateTime(today.year - 1),
              lastDate: DateTime(today.year + 1, 12, 31),
              initialEntryMode: mode,
              switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
              switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
            );
            return date == null ? null : _date(date);
          }

          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerSm),
            child: Wrap(
              spacing: GiroTokens.spaceGapLg,
              runSpacing: GiroTokens.spaceGapLg,
              alignment: WrapAlignment.center,
              children: [
                _Opener(
                  label: 'Calendário',
                  open: (context) => open(context, DatePickerEntryMode.calendar),
                ),
                _Opener(
                  label: 'Digitação',
                  open: (context) => open(context, DatePickerEntryMode.input),
                ),
                _Opener(
                  label: 'Período',
                  open: (context) async {
                    final range = await showDateRangePicker(
                      context: context,
                      useRootNavigator: false,
                      firstDate: DateTime(today.year - 1),
                      lastDate: DateTime(today.year + 1, 12, 31),
                      switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
                      switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
                    );
                    return range == null ? null : '${_date(range.start)} a ${_date(range.end)}';
                  },
                ),
              ],
            ),
          );
        },
      ),
    ],
  );
}

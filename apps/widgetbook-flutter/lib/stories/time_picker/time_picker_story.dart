import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// Um botão que abre o seletor de hora e mostra a hora escolhida.
class _Opener extends StatefulWidget {
  const _Opener({
    required this.label,
    this.helpText,
    this.mode = TimePickerEntryMode.dial,
    this.use24h = true,
    super.key,
  });

  final String label;
  final String? helpText;
  final TimePickerEntryMode mode;
  final bool use24h;

  @override
  State<_Opener> createState() => _OpenerState();
}

class _OpenerState extends State<_Opener> {
  TimeOfDay? _time;

  String _format(TimeOfDay time) => '${time.hour.toString().padLeft(2, '0')}:${time.minute.toString().padLeft(2, '0')}';

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        GiroButton.outlined(
          text: widget.label,
          icon: const Icon(FluentIcons.clock_20_regular),
          onPressed: () async {
            final time = await showTimePicker(
              context: context,
              useRootNavigator: false,
              helpText: widget.helpText,
              initialTime: _time ?? const TimeOfDay(hour: 14, minute: 30),
              initialEntryMode: widget.mode,
              switchToInputEntryModeIcon: const Icon(FluentIcons.keyboard_24_regular),
              switchToTimerEntryModeIcon: const Icon(FluentIcons.clock_24_regular),
              builder: (context, child) => MediaQuery(
                data: MediaQuery.of(context).copyWith(alwaysUse24HourFormat: widget.use24h),
                child: child!,
              ),
            );
            if (time != null && mounted) setState(() => _time = time);
          },
        ),
        const SizedBox(height: GiroTokens.spaceStackMd),
        Text(_time == null ? 'Nada escolhido' : 'Escolhido: ${_format(_time!)}'),
      ],
    );
  }
}

WidgetbookComponent timePickerStory() {
  return WidgetbookComponent(
    name: 'TimePicker',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final helpText = context.knobs.stringOrNull(
            label: 'helpText',
            description: 'Título no topo do seletor: diga qual hora se escolhe.',
            initialValue: 'Horário de entrega',
          );
          final mode = context.knobs.object.dropdown<TimePickerEntryMode>(
            label: 'initialEntryMode',
            description: 'Como o seletor abre: dial (relógio) ou input (digitação). As versões Only não deixam trocar.',
            options: TimePickerEntryMode.values,
            labelBuilder: (value) => value.name,
          );
          final use24h = context.knobs.boolean(
            label: '24 horas',
            description: 'O alwaysUse24HourFormat, pelo builder. No app em pt-BR, já é o padrão.',
            initialValue: true,
          );
          return Center(
            child: _Opener(
              key: ValueKey((helpText, mode, use24h)),
              label: 'Escolher hora',
              helpText: helpText,
              mode: mode,
              use24h: use24h,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => const Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            spacing: GiroTokens.spaceStackXl,
            children: [
              _Opener(label: 'Relógio'),
              _Opener(label: 'Digitação', mode: TimePickerEntryMode.input),
            ],
          ),
        ),
      ),
    ],
  );
}

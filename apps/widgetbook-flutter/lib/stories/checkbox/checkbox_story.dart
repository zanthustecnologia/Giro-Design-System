import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// Checkbox que se marca no clique e volta ao valor do knob quando ele muda.
class _Checkbox extends StatefulWidget {
  const _Checkbox({required this.value, this.title, this.enabled = true});

  final bool? value;
  final String? title;
  final bool enabled;

  @override
  State<_Checkbox> createState() => _CheckboxState();
}

class _CheckboxState extends State<_Checkbox> {
  late bool? _value = widget.value;

  @override
  void didUpdateWidget(_Checkbox old) {
    super.didUpdateWidget(old);
    if (old.value != widget.value) _value = widget.value;
  }

  void _change(bool? value) => setState(() => _value = value);

  @override
  Widget build(BuildContext context) {
    final onChanged = widget.enabled ? _change : null;
    final title = widget.title;
    if (title == null) return Checkbox(tristate: widget.value == null, value: _value, onChanged: onChanged);
    return SizedBox(
      width: 320,
      child: CheckboxListTile(
        tristate: widget.value == null,
        value: _value,
        onChanged: onChanged,
        title: Text(title),
        controlAffinity: ListTileControlAffinity.leading,
      ),
    );
  }
}

/// Legenda de um grupo da story Variações.
class _Caption extends StatelessWidget {
  const _Caption(this.text);

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(top: GiroTokens.spaceStackMd, bottom: GiroTokens.spaceStackXs),
        child: Text(text, style: Theme.of(context).textTheme.labelMedium),
      );
}

WidgetbookComponent checkboxStory() {
  return WidgetbookComponent(
    name: 'Checkbox',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final value = context.knobs.object.dropdown<bool?>(
            label: 'value',
            description: 'Marcado, desmarcado ou indeterminado (value null, com tristate: true).',
            options: const [false, true, null],
            labelBuilder: (value) => value == null ? 'indeterminado' : '$value',
          );
          final title = context.knobs.string(
            label: 'title',
            description: 'Rótulo ao lado. Com rótulo, use CheckboxListTile: a linha inteira fica clicável.',
            initialValue: 'Aceito os termos',
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Desligado, o checkbox fica desabilitado: onChanged: null no código.',
            initialValue: true,
          );

          return _Checkbox(value: value, title: title.isEmpty ? null : title, enabled: enabled);
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => const SingleChildScrollView(
          padding: EdgeInsets.all(GiroTokens.spaceContainerSm),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _Caption('Desmarcado, marcado e indeterminado'),
              Wrap(
                spacing: GiroTokens.spaceGapMd,
                children: [
                  _Checkbox(value: false),
                  _Checkbox(value: true),
                  _Checkbox(value: null),
                ],
              ),
              _Caption('Desabilitado'),
              Wrap(
                spacing: GiroTokens.spaceGapMd,
                children: [
                  _Checkbox(value: false, enabled: false),
                  _Checkbox(value: true, enabled: false),
                  _Checkbox(value: null, enabled: false),
                ],
              ),
              _Caption('Com rótulo'),
              _Checkbox(value: true, title: 'Aceito os termos'),
              _Checkbox(value: false, title: 'Receber novidades por e-mail', enabled: false),
            ],
          ),
        ),
      ),
    ],
  );
}

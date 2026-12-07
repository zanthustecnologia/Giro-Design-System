import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// Um slider com estado e o valor escrito ao lado.
class _Single extends StatefulWidget {
  const _Single({this.divisions, this.enabled = true, super.key});

  final int? divisions;
  final bool enabled;

  @override
  State<_Single> createState() => _SingleState();
}

class _SingleState extends State<_Single> {
  var _value = 20.0;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: Slider(
            value: _value,
            max: 50,
            divisions: widget.divisions,
            label: '${_value.round()}%',
            semanticFormatterCallback: (value) => '${value.round()} por cento',
            onChanged: widget.enabled ? (value) => setState(() => _value = value) : null,
          ),
        ),
        SizedBox(
          width: GiroTokens.sizeComponent2xl,
          child: Text('${_value.round()}%', style: Theme.of(context).textTheme.bodyMedium),
        ),
      ],
    );
  }
}

/// Uma faixa com estado e os dois valores escritos embaixo.
class _Range extends StatefulWidget {
  const _Range();

  @override
  State<_Range> createState() => _RangeState();
}

class _RangeState extends State<_Range> {
  var _values = const RangeValues(50, 300);

  @override
  Widget build(BuildContext context) {
    String money(double value) => 'R\$ ${value.round()}';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        RangeSlider(
          values: _values,
          max: 500,
          divisions: 50,
          labels: RangeLabels(money(_values.start), money(_values.end)),
          onChanged: (values) => setState(() => _values = values),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: GiroTokens.spaceInsetLg),
          child: Text(
            'De ${money(_values.start)} a ${money(_values.end)}',
            style: Theme.of(context).textTheme.bodyMedium,
          ),
        ),
      ],
    );
  }
}

WidgetbookComponent sliderStory() {
  return WidgetbookComponent(
    name: 'Slider',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final divisions = context.knobs.intOrNull.slider(
            label: 'divisions',
            description: 'Em quantos passos a trilha se divide. Com passos, aparecem as marcas e o balão do valor.',
            initialValue: 10,
            min: 2,
            max: 25,
          );
          final enabled = context.knobs.boolean(
            label: 'Habilitado',
            description: 'Com onChanged: null, o slider fica desabilitado.',
            initialValue: true,
          );
          return Center(
            child: Padding(
              padding: const EdgeInsets.all(GiroTokens.spaceInsetMd),
              child: _Single(key: ValueKey((divisions, enabled)), divisions: divisions, enabled: enabled),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          Widget caption(String text) => Padding(
                padding: const EdgeInsets.fromLTRB(
                  GiroTokens.spaceInsetMd,
                  GiroTokens.spaceStackLg,
                  GiroTokens.spaceInsetMd,
                  GiroTokens.spaceStackXs,
                ),
                child: Text(text, style: Theme.of(context).textTheme.labelMedium),
              );
          return SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                caption('Contínuo'),
                const _Single(),
                caption('Em passos, com marcas e balão'),
                const _Single(divisions: 10),
                caption('Desabilitado'),
                const _Single(enabled: false),
                caption('Faixa (RangeSlider)'),
                const _Range(),
              ],
            ),
          );
        },
      ),
    ],
  );
}

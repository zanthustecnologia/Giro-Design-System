import 'package:flutter_giro/flutter_giro.dart';
import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:widgetbook/widgetbook.dart';

/// As variantes do Chips e o fundo de cada uma.
enum _Variant { neutral, brand, success, alert }

Color _background(GiroChipsSpec spec, _Variant variant) => switch (variant) {
      _Variant.neutral => spec.backgroundDefault,
      _Variant.brand => spec.backgroundBrand,
      _Variant.success => spec.backgroundSuccess,
      _Variant.alert => spec.backgroundAlert,
    };

const _deleteIcon = Icon(FluentIcons.dismiss_circle_16_regular);

class _ChoiceChips extends StatefulWidget {
  const _ChoiceChips();

  @override
  State<_ChoiceChips> createState() => _ChoiceChipsState();
}

class _ChoiceChipsState extends State<_ChoiceChips> {
  int _selected = 0;
  bool _filter = false;

  @override
  Widget build(BuildContext context) {
    return Wrap(
      spacing: GiroTokens.spaceGapSm,
      runSpacing: GiroTokens.spaceGapSm,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        for (var index = 0; index < 3; index++)
          ChoiceChip(
            label: Text('Opção ${index + 1}'),
            selected: _selected == index,
            onSelected: (_) => setState(() => _selected = index),
          ),
        FilterChip(
          label: const Text('Filtro'),
          selected: _filter,
          onSelected: (value) => setState(() => _filter = value),
        ),
      ],
    );
  }
}

WidgetbookComponent chipsStory() {
  return WidgetbookComponent(
    name: 'Chips',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final spec = GiroChipsSpec.of(context);
          final label = context.knobs.string(
            label: 'label',
            description: 'Texto do chip: curto, uma ou duas palavras.',
            initialValue: 'Etiqueta',
          );
          final variant = context.knobs.object.dropdown<_Variant>(
            label: 'backgroundColor',
            description: 'Cor do fundo conforme o sentido: neutral, brand, success ou alert, '
                'do GiroChipsSpec.',
            options: _Variant.values,
            labelBuilder: (value) => value.name,
          );
          final textColor = context.knobs.colorOrNull(
            label: 'labelStyle',
            description: 'Troca a cor do texto e dos ícones. Sem ela, vale a cor do tema.',
            initialValue: GiroColorScheme.of(context).textPrimary,
            defaultToNull: true,
          );
          final avatar = context.knobs.boolean(
            label: 'avatar',
            description: 'Ícone à esquerda do texto.',
          );
          final deleteIcon = context.knobs.boolean(
            label: 'deleteIcon',
            description: 'Ícone de remover à direita. Aparece junto com onDeleted.',
          );
          final enabled = context.knobs.boolean(
            label: 'isEnabled',
            description: 'Desligado, o chip fica desabilitado. Só o InputChip tem isEnabled.',
            initialValue: true,
          );

          final color = enabled ? textColor : null;
          return InputChip(
            label: Text(label),
            isEnabled: enabled,
            backgroundColor: _background(spec, variant),
            labelStyle: color == null ? null : TextStyle(color: color),
            avatar: avatar ? Icon(FluentIcons.tag_16_regular, color: color) : null,
            deleteIcon: deleteIcon ? Icon(FluentIcons.dismiss_circle_16_regular, color: color) : null,
            onDeleted: deleteIcon ? () {} : null,
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          final spec = GiroChipsSpec.of(context);
          return Wrap(
            spacing: GiroTokens.spaceGapSm,
            runSpacing: GiroTokens.spaceGapMd,
            alignment: WrapAlignment.center,
            children: [
              for (final variant in _Variant.values)
                Chip(label: Text(variant.name), backgroundColor: _background(spec, variant)),
              const InputChip(label: Text('disabled'), isEnabled: false),
              const Chip(avatar: Icon(FluentIcons.tag_16_regular), label: Text('Com ícone')),
              Chip(label: const Text('Com remover'), deleteIcon: _deleteIcon, onDeleted: () {}),
              Chip(
                avatar: const Icon(FluentIcons.tag_16_regular),
                label: const Text('Ícone e remover'),
                deleteIcon: _deleteIcon,
                onDeleted: () {},
              ),
            ],
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Selecionável',
        builder: (context) => const _ChoiceChips(),
      ),
    ],
  );
}

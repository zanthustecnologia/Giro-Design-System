import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// As variantes do ListItem e o widget de cada uma.
enum _Variant { text, icon, checkbox, toggle, radio, children }

const _widgets = {
  _Variant.text: 'ListTile',
  _Variant.icon: 'ListTile + leading',
  _Variant.checkbox: 'CheckboxListTile',
  _Variant.toggle: 'SwitchListTile',
  _Variant.radio: 'RadioListTile',
  _Variant.children: 'GiroExpansionTile',
};

/// O Playground com estado: o toque liga e desliga o checkbox e a seleção.
class _Playground extends StatefulWidget {
  const _Playground({
    required this.variant,
    required this.title,
    required this.subtitle,
    required this.checked,
    required this.selected,
    required this.enabled,
    required this.initiallyExpanded,
    super.key,
  });

  final _Variant variant;
  final String title;
  final String? subtitle;
  final bool checked;
  final bool selected;
  final bool enabled;
  final bool initiallyExpanded;

  @override
  State<_Playground> createState() => _PlaygroundState();
}

class _PlaygroundState extends State<_Playground> {
  late bool _checked = widget.checked;
  late bool _selected = widget.selected;

  @override
  Widget build(BuildContext context) {
    final title = Text(widget.title);
    final subtitle = widget.subtitle == null ? null : Text(widget.subtitle!);
    return switch (widget.variant) {
      _Variant.checkbox => CheckboxListTile(
          title: title,
          subtitle: subtitle,
          value: _checked,
          enabled: widget.enabled,
          controlAffinity: ListTileControlAffinity.leading,
          onChanged: (value) => setState(() => _checked = value ?? false),
        ),
      _Variant.toggle => SwitchListTile(
          title: title,
          subtitle: subtitle,
          value: _checked,
          onChanged: widget.enabled ? (value) => setState(() => _checked = value) : null,
        ),
      _Variant.radio => RadioGroup<bool>(
          groupValue: _checked,
          onChanged: (value) => setState(() => _checked = value ?? false),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              RadioListTile(title: title, subtitle: subtitle, value: true, enabled: widget.enabled),
              RadioListTile(title: const Text('Outra opção'), value: false, enabled: widget.enabled),
            ],
          ),
        ),
      _Variant.children => GiroExpansionTile(
          title: title,
          subtitle: subtitle,
          enabled: widget.enabled,
          initiallyExpanded: widget.initiallyExpanded,
          children: [
            for (final filho in const ['Item filho 1', 'Item filho 2'])
              ListTile(title: Text(filho), enabled: widget.enabled, onTap: () {}),
          ],
        ),
      _ => ListTile(
          leading: widget.variant == _Variant.icon ? const Icon(FluentIcons.box_24_regular) : null,
          title: title,
          subtitle: subtitle,
          selected: _selected,
          enabled: widget.enabled,
          onTap: () => setState(() => _selected = !_selected),
        ),
    };
  }
}

WidgetbookComponent listTileStory() {
  return WidgetbookComponent(
    name: 'ListItem',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final variant = context.knobs.object.dropdown<_Variant>(
            label: 'Variante',
            description: 'O widget de cada variante: só texto, com ícone (leading), com checkbox, switch ou radio, ou com filhos.',
            options: _Variant.values,
            labelBuilder: (value) => _widgets[value]!,
          );
          final title = context.knobs.string(
            label: 'title',
            description: 'O texto principal do item.',
            initialValue: 'Pedido 1042',
          );
          final subtitle = context.knobs.stringOrNull(
            label: 'subtitle',
            description: 'A segunda linha, abaixo do título. Sem valor, o item tem uma linha só.',
            initialValue: 'Entregue em 12/11',
          );
          final checked = context.knobs.boolean(
            label: 'value',
            description: 'Liga o checkbox, o switch ou o radio do item. Nas variantes com controle.',
          );
          final selected = context.knobs.boolean(
            label: 'selected',
            description: 'Destaca o item como o escolhido. Nas variantes ListTile; o toque também alterna.',
          );
          final initiallyExpanded = context.knobs.boolean(
            label: 'initiallyExpanded',
            description: 'Abre os filhos ao montar. Só na variante GiroExpansionTile.',
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Com false, o item não responde ao toque e fica esmaecido.',
            initialValue: true,
          );
          final width = context.knobs.double.slider(
            label: 'Largura do exemplo',
            description: 'A largura da caixa em volta do item, para ver o texto quebrar.',
            initialValue: 400,
            min: 240,
            max: 640,
          );

          return Padding(
            padding: const EdgeInsets.all(24),
            child: SizedBox(
              width: width,
              child: GiroCard(
                padding: EdgeInsets.zero,
                child: _Playground(
                  key: ValueKey((variant, checked, selected, initiallyExpanded)),
                  variant: variant,
                  title: title,
                  subtitle: subtitle,
                  checked: checked,
                  selected: selected,
                  enabled: enabled,
                  initiallyExpanded: initiallyExpanded,
                ),
              ),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: SizedBox(
              width: 400,
              child: GiroCard(
                padding: EdgeInsets.zero,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    ListTile(title: const Text('Só texto'), onTap: () {}),
                    ListTile(
                      leading: const Icon(FluentIcons.box_24_regular),
                      title: const Text('Com ícone'),
                      subtitle: const Text('E segunda linha'),
                      onTap: () {},
                    ),
                    ListTile(title: const Text('Selecionado'), selected: true, onTap: () {}),
                    const ListTile(title: Text('Desabilitado'), enabled: false),
                    CheckboxListTile(
                      title: const Text('Com checkbox'),
                      value: true,
                      controlAffinity: ListTileControlAffinity.leading,
                      onChanged: (_) {},
                    ),
                    SwitchListTile(title: const Text('Com switch'), value: true, onChanged: (_) {}),
                    RadioGroup<int>(
                      groupValue: 0,
                      onChanged: (_) {},
                      child: const RadioListTile(title: Text('Com radio'), value: 0),
                    ),
                    GiroExpansionTile(
                      leading: const Icon(FluentIcons.folder_24_regular),
                      title: const Text('Com filhos'),
                      initiallyExpanded: true,
                      children: [
                        ListTile(title: const Text('Item filho'), onTap: () {}),
                        ListTile(title: const Text('Outro filho'), onTap: () {}),
                      ],
                    ),
                    const GiroExpansionTile(
                      title: Text('Com filhos, desabilitado'),
                      enabled: false,
                      children: [ListTile(title: Text('Item filho'))],
                    ),
                  ],
                ),
              ),
            ),
          );
        },
      ),
    ],
  );
}

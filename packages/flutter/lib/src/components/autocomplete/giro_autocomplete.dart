import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';

import '../../giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';
import '../text_field/giro_text_field.dart';

/// Campo de texto que sugere opções enquanto a pessoa digita: o [GiroTextField] com a lista de
/// sugestões embaixo, na superfície do Menu do Giro. As setas andam pela lista, o Enter escolhe a
/// sugestão marcada e o Esc fecha a lista. Por baixo é o `RawAutocomplete` do Flutter, com a mesma
/// API do `Autocomplete` do Material para as opções. Só no Flutter.
///
/// ```dart
/// GiroAutocomplete<String>(
///   label: 'Cidade',
///   optionsBuilder: (value) => cidades.where((c) => c.toLowerCase().contains(value.text.toLowerCase())),
///   onSelected: (cidade) => setState(() => escolhida = cidade),
/// )
/// ```
class GiroAutocomplete<T extends Object> extends StatefulWidget {
  const GiroAutocomplete({
    required this.optionsBuilder,
    this.displayStringForOption = RawAutocomplete.defaultStringForOption,
    this.onSelected,
    this.controller,
    this.label,
    this.hintText,
    this.helperText,
    this.errorText,
    this.required = false,
    this.enabled = true,
    this.suffixIcon,
    this.validator,
    this.onSaved,
    super.key,
  });

  /// As sugestões para o texto digitado. Vazio, a lista não abre.
  final AutocompleteOptionsBuilder<T> optionsBuilder;

  /// O texto de uma opção, na lista e no campo depois de escolhida.
  final AutocompleteOptionToString<T> displayStringForOption;

  /// Chamado com a opção escolhida (toque ou Enter).
  final AutocompleteOnSelected<T>? onSelected;

  /// O texto do campo, para o app ler ou mudar. Sem ele, o campo cria o seu.
  final TextEditingController? controller;

  final String? label;
  final String? hintText;
  final String? helperText;
  final String? errorText;
  final bool required;
  final bool enabled;
  final Widget? suffixIcon;

  /// Dentro de um [Form], `validate()` chama com o texto; o que voltar é o erro abaixo do campo.
  final FormFieldValidator<String>? validator;

  /// Dentro de um [Form], `save()` chama com o texto.
  final FormFieldSetter<String>? onSaved;

  @override
  State<GiroAutocomplete<T>> createState() => _GiroAutocompleteState<T>();
}

class _GiroAutocompleteState<T extends Object> extends State<GiroAutocomplete<T>> {
  final _focusNode = FocusNode();
  TextEditingController? _own;

  TextEditingController get _controller => widget.controller ?? (_own ??= TextEditingController());

  @override
  void dispose() {
    _focusNode.dispose();
    _own?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return RawAutocomplete<T>(
      textEditingController: _controller,
      focusNode: _focusNode,
      optionsBuilder: widget.optionsBuilder,
      displayStringForOption: widget.displayStringForOption,
      onSelected: widget.onSelected,
      fieldViewBuilder:
          (context, controller, focusNode, onFieldSubmitted) => GiroTextField(
            controller: controller,
            focusNode: focusNode,
            onSubmitted: (_) => onFieldSubmitted(),
            label: widget.label,
            hintText: widget.hintText,
            helperText: widget.helperText,
            errorText: widget.errorText,
            required: widget.required,
            enabled: widget.enabled,
            suffixIcon: widget.suffixIcon,
            validator: widget.validator,
            onSaved: widget.onSaved,
          ),
      optionsViewBuilder:
          (context, onSelected, options) =>
              _Options<T>(options: options.toList(), onSelected: onSelected, display: widget.displayStringForOption),
    );
  }
}

/// A lista de sugestões: a superfície do Menu (fundo, borda, canto e sombra `shadow.overlay`), com
/// rolagem até `listMaxHeight`, e a sugestão marcada pelas setas no fundo de hover.
class _Options<T extends Object> extends StatelessWidget {
  const _Options({required this.options, required this.onSelected, required this.display});

  final List<T> options;
  final AutocompleteOnSelected<T> onSelected;
  final AutocompleteOptionToString<T> display;

  @override
  Widget build(BuildContext context) {
    final s = GiroMenuSpec.of(context);
    final style = giroFont(context).copyWith(fontSize: GiroMenuSpec.itemFontSize, color: s.itemColor);
    final highlighted = AutocompleteHighlightedOption.of(context);
    const radius = BorderRadius.all(Radius.circular(GiroMenuSpec.radius));

    return Padding(
      padding: const EdgeInsets.only(top: GiroAutocompleteSpec.offset),
      child: DecoratedBox(
        decoration: const BoxDecoration(borderRadius: radius, boxShadow: GiroTokens.shadowOverlay),
        child: Material(
          color: s.background,
          shape: RoundedRectangleBorder(
            borderRadius: radius,
            side: BorderSide(color: s.border, width: GiroMenuSpec.borderWidth),
          ),
          clipBehavior: Clip.antiAlias,
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxHeight: GiroAutocompleteSpec.listMaxHeight),
            child: ListView.builder(
              padding: EdgeInsets.zero,
              shrinkWrap: true,
              itemCount: options.length,
              // O Builder dá a cada sugestão o seu contexto: o do itemBuilder é o da lista inteira.
              itemBuilder:
                  (_, index) => Builder(
                    builder: (context) {
                      final option = options[index];
                      final marked = index == highlighted;
                      if (marked) {
                        // A sugestão marcada pelas setas fica à vista, como no Autocomplete do Material.
                        SchedulerBinding.instance.addPostFrameCallback((_) {
                          if (context.mounted) Scrollable.ensureVisible(context, alignment: 0.5);
                        });
                      }
                      return Semantics(
                        selected: marked,
                        child: InkWell(
                          onTap: () => onSelected(option),
                          hoverColor: s.itemBackgroundHover,
                          highlightColor: Colors.transparent,
                          splashFactory: NoSplash.splashFactory,
                          child: Container(
                            constraints: const BoxConstraints(minHeight: GiroMenuSpec.itemHeight),
                            color: marked ? s.itemBackgroundHover : null,
                            alignment: AlignmentDirectional.centerStart,
                            padding: const EdgeInsets.symmetric(horizontal: GiroMenuSpec.padding),
                            child: Text(display(option), maxLines: 1, overflow: TextOverflow.ellipsis, style: style),
                          ),
                        ),
                      );
                    },
                  ),
            ),
          ),
        ),
      ),
    );
  }
}

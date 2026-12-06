import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// Quando o [GiroSearch] chama o `onSearch`: a cada letra ou só no Enter (o `searchMode` do React).
enum GiroSearchMode { instant, onEnter }

/// O Search do Giro: um [SearchBar] com o ícone de busca, o botão de limpar e o modo de busca do
/// React.
///
/// ```dart
/// GiroSearch(
///   placeholder: 'Buscar pedido',
///   onSearch: (texto) => filtrar(texto),
/// )
/// ```
///
/// A caixa (borda de cada estado, canto, altura) vem do tema do SearchBar que o `applyGiroTheme`
/// aplica.
class GiroSearch extends StatefulWidget {
  const GiroSearch({
    this.placeholder,
    this.controller,
    this.focusNode,
    this.onChanged,
    this.onSearch,
    this.onClear,
    this.searchMode = GiroSearchMode.instant,
    this.enabled = true,
    super.key,
  });

  /// O texto de ajuda dentro do campo. Também é o nome do campo para o leitor de tela.
  final String? placeholder;

  /// O texto do campo. Sem ele, o GiroSearch cria o seu.
  final TextEditingController? controller;

  final FocusNode? focusNode;

  /// Chamado a cada mudança do texto.
  final ValueChanged<String>? onChanged;

  /// A busca: a cada letra ([GiroSearchMode.instant]) ou no Enter ([GiroSearchMode.onEnter]).
  final ValueChanged<String>? onSearch;

  /// Chamado ao limpar o campo pelo botão.
  final VoidCallback? onClear;

  final GiroSearchMode searchMode;

  /// Com `false`, o campo fica desabilitado (o `disabled` do React).
  final bool enabled;

  @override
  State<GiroSearch> createState() => _GiroSearchState();
}

class _GiroSearchState extends State<GiroSearch> {
  TextEditingController? _own;
  TextEditingController get _controller => widget.controller ?? (_own ??= TextEditingController());

  @override
  void dispose() {
    _own?.dispose();
    super.dispose();
  }

  void _changed(String value) {
    setState(() {});
    widget.onChanged?.call(value);
    if (widget.searchMode == GiroSearchMode.instant) widget.onSearch?.call(value);
  }

  void _clear() {
    _controller.clear();
    _changed('');
    widget.onClear?.call();
  }

  @override
  Widget build(BuildContext context) {
    final s = GiroSearchSpec.of(context);
    final hasText = _controller.text.isNotEmpty;

    return SearchBar(
      controller: _controller,
      focusNode: widget.focusNode,
      enabled: widget.enabled,
      hintText: widget.placeholder,
      onChanged: _changed,
      onSubmitted: (value) {
        if (widget.searchMode == GiroSearchMode.onEnter) widget.onSearch?.call(value);
      },
      // O SearchBar repete o recuo dos lados (paddingInline) em volta do texto: entre o ícone e o
      // texto fica o mesmo espaço, que é o gap do React.
      leading: Icon(
        FluentIcons.search_16_regular,
        size: GiroSearchSpec.iconSize,
        color: widget.enabled ? s.iconColorDefault : s.iconColorDisabled,
      ),
      trailing: [
        if (hasText && widget.enabled)
          IconButton(
            onPressed: _clear,
            icon: const Icon(FluentIcons.dismiss_16_regular),
            iconSize: GiroSearchSpec.iconSize,
            color: s.colorDefault,
            tooltip: MaterialLocalizations.of(context).clearButtonTooltip,
            style: IconButton.styleFrom(
              fixedSize: const Size.square(GiroSearchSpec.clearSize),
              minimumSize: const Size.square(GiroSearchSpec.clearSize),
              padding: EdgeInsets.zero,
              hoverColor: s.clearBackgroundHover,
              shape: const CircleBorder(),
            ),
          ),
      ],
    );
  }
}

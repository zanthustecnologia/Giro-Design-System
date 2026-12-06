import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// A busca com o texto num controller: `value` é o texto de partida. Com [showResult], a última
/// busca aparece embaixo.
class _Search extends StatefulWidget {
  const _Search({
    required this.value,
    required this.placeholder,
    required this.searchMode,
    required this.enabled,
    this.showResult = true,
    super.key,
  });

  final String value;
  final String placeholder;
  final GiroSearchMode searchMode;
  final bool enabled;
  final bool showResult;

  @override
  State<_Search> createState() => _SearchState();
}

class _SearchState extends State<_Search> {
  late final _controller = TextEditingController(text: widget.value);
  String? _searched;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        GiroSearch(
          controller: _controller,
          placeholder: widget.placeholder,
          searchMode: widget.searchMode,
          enabled: widget.enabled,
          onSearch: (v) => setState(() => _searched = v),
        ),
        if (widget.showResult) ...[
          const SizedBox(height: GiroTokens.spaceStackMd),
          Text('Busca: ${_searched ?? '—'}'),
        ],
      ],
    );
  }
}

/// Um exemplo com a legenda em cima.
Widget _sample(String caption, Widget child) {
  return Padding(
    padding: const EdgeInsets.only(bottom: GiroTokens.spaceStackLg),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(caption),
        const SizedBox(height: GiroTokens.spaceStackXs),
        child,
      ],
    ),
  );
}

WidgetbookComponent searchStory() {
  return WidgetbookComponent(
    name: 'Search',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final value = context.knobs.string(
            label: 'Texto inicial',
            description: 'O texto que o campo já traz, posto no controller.',
          );
          final placeholder = context.knobs.string(
            label: 'placeholder',
            description: 'O texto de ajuda dentro do campo. Também é o nome do campo para o leitor de tela.',
            initialValue: 'Buscar pedido',
          );
          final searchMode = context.knobs.object.dropdown<GiroSearchMode>(
            label: 'searchMode',
            description: 'Quando a busca roda: a cada letra (instant) ou no Enter (onEnter).',
            options: GiroSearchMode.values,
            labelBuilder: (v) => v.name,
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Com false, o campo fica desabilitado.',
            initialValue: true,
          );
          return SizedBox(
            width: 360,
            child: _Search(
              key: ValueKey(value),
              value: value,
              placeholder: placeholder,
              searchMode: searchMode,
              enabled: enabled,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: SizedBox(
              width: 340,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _sample(
                    'Vazio',
                    const _Search(
                      value: '',
                      placeholder: 'Buscar pedido',
                      searchMode: GiroSearchMode.instant,
                      enabled: true,
                      showResult: false,
                    ),
                  ),
                  _sample(
                    'Com texto (o botão de limpar aparece)',
                    const _Search(
                      value: 'Pedido 1042',
                      placeholder: 'Buscar pedido',
                      searchMode: GiroSearchMode.instant,
                      enabled: true,
                      showResult: false,
                    ),
                  ),
                  _sample(
                    'Busca no Enter',
                    const _Search(
                      value: '',
                      placeholder: 'Buscar e apertar Enter',
                      searchMode: GiroSearchMode.onEnter,
                      enabled: true,
                    ),
                  ),
                  _sample(
                    'Desabilitado',
                    const _Search(
                      value: '',
                      placeholder: 'Buscar pedido',
                      searchMode: GiroSearchMode.instant,
                      enabled: false,
                      showResult: false,
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    ],
  );
}

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _cidades = [
  'Belo Horizonte',
  'Campinas',
  'Curitiba',
  'Florianópolis',
  'Fortaleza',
  'Goiânia',
  'Manaus',
  'Natal',
  'Porto Alegre',
  'Recife',
  'Rio de Janeiro',
  'Salvador',
  'São Paulo',
];

/// Um cliente, para mostrar opções que são objetos.
class _Cliente {
  const _Cliente(this.nome, this.codigo);

  final String nome;
  final String codigo;
}

const _clientes = [
  _Cliente('Ana Souza', '1042'),
  _Cliente('Bruno Lima', '1043'),
  _Cliente('Carla Dias', '1044'),
  _Cliente('Daniel Rocha', '1045'),
];

Iterable<String> _filtrar(TextEditingValue value) {
  final busca = value.text.trim().toLowerCase();
  if (busca.isEmpty) return const [];
  return _cidades.where((cidade) => cidade.toLowerCase().contains(busca));
}

/// O campo com a cidade escolhida embaixo.
class _Cidade extends StatefulWidget {
  const _Cidade({this.label, this.hintText, this.helperText, this.enabled = true, this.icon = false, super.key});

  final String? label;
  final String? hintText;
  final String? helperText;
  final bool enabled;
  final bool icon;

  @override
  State<_Cidade> createState() => _CidadeState();
}

class _CidadeState extends State<_Cidade> {
  String? _escolhida;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      mainAxisSize: MainAxisSize.min,
      children: [
        GiroAutocomplete<String>(
          label: widget.label,
          hintText: widget.hintText,
          helperText: widget.helperText,
          enabled: widget.enabled,
          suffixIcon: widget.icon ? const Icon(FluentIcons.search_16_regular) : null,
          optionsBuilder: _filtrar,
          onSelected: (cidade) => setState(() => _escolhida = cidade),
        ),
        const SizedBox(height: GiroTokens.spaceStackXs),
        Text(_escolhida == null ? 'Nada escolhido' : 'Escolhida: $_escolhida'),
      ],
    );
  }
}

WidgetbookComponent autocompleteStory() {
  return WidgetbookComponent(
    name: 'Autocomplete',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final label = context.knobs.stringOrNull(
            label: 'label',
            description: 'O rótulo acima do campo.',
            initialValue: 'Cidade',
          );
          final hintText = context.knobs.stringOrNull(
            label: 'hintText',
            description: 'O texto de exemplo dentro do campo vazio.',
            initialValue: 'Digite para buscar',
          );
          final helperText = context.knobs.stringOrNull(
            label: 'helperText',
            description: 'A ajuda abaixo do campo.',
          );
          final icon = context.knobs.boolean(
            label: 'suffixIcon',
            description: 'O ícone de busca no fim do campo.',
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Com false, o campo fica desabilitado.',
            initialValue: true,
          );
          return Align(
            alignment: Alignment.topCenter,
            child: Padding(
              padding: const EdgeInsets.all(GiroTokens.spaceInsetLg),
              child: _Cidade(
                key: ValueKey((enabled, icon)),
                label: label,
                hintText: hintText,
                helperText: helperText,
                enabled: enabled,
                icon: icon,
              ),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          Widget caption(String text) => Padding(
                padding: const EdgeInsets.only(top: GiroTokens.spaceStackLg, bottom: GiroTokens.spaceStackXs),
                child: Text(text, style: Theme.of(context).textTheme.labelMedium),
              );
          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceInsetMd),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                caption('Cidades (digite "sa")'),
                const _Cidade(label: 'Cidade', hintText: 'Digite para buscar', icon: true),
                caption('Opções que são objetos, com o código'),
                GiroAutocomplete<_Cliente>(
                  label: 'Cliente',
                  hintText: 'Nome ou código',
                  displayStringForOption: (cliente) => '${cliente.nome} (${cliente.codigo})',
                  optionsBuilder: (value) {
                    final busca = value.text.trim().toLowerCase();
                    if (busca.isEmpty) return const [];
                    return _clientes.where(
                      (c) => c.nome.toLowerCase().contains(busca) || c.codigo.contains(busca),
                    );
                  },
                ),
                caption('Desabilitado'),
                const _Cidade(label: 'Cidade', enabled: false),
              ],
            ),
          );
        },
      ),
    ],
  );
}

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _destinations = <(String, IconData, IconData)>[
  ('Início', FluentIcons.home_24_regular, FluentIcons.home_24_filled),
  ('Pedidos', FluentIcons.receipt_24_regular, FluentIcons.receipt_24_filled),
  ('Produtos', FluentIcons.box_24_regular, FluentIcons.box_24_filled),
  ('Relatórios', FluentIcons.data_bar_vertical_24_regular, FluentIcons.data_bar_vertical_24_filled),
  ('Conta', FluentIcons.person_24_regular, FluentIcons.person_24_filled),
];

const _alignments = <(double, String)>[(-1, 'em cima'), (0, 'no meio'), (1, 'embaixo')];

/// A coluna com estado, ao lado do conteúdo da seção escolhida.
class _Rail extends StatefulWidget {
  const _Rail({required this.count, this.groupAlignment = -1, this.leading = false, super.key});

  final int count;
  final double groupAlignment;
  final bool leading;

  @override
  State<_Rail> createState() => _RailState();
}

class _RailState extends State<_Rail> {
  var _selected = 0;

  @override
  Widget build(BuildContext context) {
    final destinations = _destinations.take(widget.count).toList();
    final selected = _selected.clamp(0, widget.count - 1);
    return Row(
      children: [
        NavigationRail(
          selectedIndex: selected,
          groupAlignment: widget.groupAlignment,
          onDestinationSelected: (index) => setState(() => _selected = index),
          leading: widget.leading
              ? GiroButton.filled(
                  text: 'Novo pedido',
                  icon: const Icon(FluentIcons.add_24_regular),
                  iconOnly: true,
                  onPressed: () {},
                )
              : null,
          destinations: [
            for (final (label, icon, selectedIcon) in destinations)
              NavigationRailDestination(icon: Icon(icon), selectedIcon: Icon(selectedIcon), label: Text(label)),
          ],
        ),
        const VerticalDivider(width: 1),
        Expanded(child: Center(child: Text(destinations[selected].$1))),
      ],
    );
  }
}

WidgetbookComponent navigationRailStory() {
  return WidgetbookComponent(
    name: 'NavigationRail',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final count = context.knobs.int.slider(
            label: 'destinations',
            description: 'Quantos destinos (NavigationRailDestination) a coluna tem.',
            initialValue: 4,
            min: 2,
            max: 5,
          );
          final (groupAlignment, _) = context.knobs.object.segmented<(double, String)>(
            label: 'groupAlignment',
            description: 'Onde os destinos ficam na altura da coluna.',
            options: _alignments,
            labelBuilder: (option) => option.$2,
          );
          final leading = context.knobs.boolean(
            label: 'leading',
            description: 'Um botão acima dos destinos, para a ação principal da página.',
          );

          return SizedBox(
            height: 480,
            child: Material(
              child: _Rail(key: ValueKey(count), count: count, groupAlignment: groupAlignment, leading: leading),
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
          return MediaQuery.removePadding(
            context: context,
            removeTop: true,
            removeBottom: true,
            child: SingleChildScrollView(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  caption('Três destinos, em cima'),
                  const SizedBox(height: 360, child: Material(child: _Rail(count: 3))),
                  caption('Com a ação principal no topo'),
                  const SizedBox(height: 480, child: Material(child: _Rail(count: 4, leading: true))),
                ],
              ),
            ),
          );
        },
      ),
    ],
  );
}

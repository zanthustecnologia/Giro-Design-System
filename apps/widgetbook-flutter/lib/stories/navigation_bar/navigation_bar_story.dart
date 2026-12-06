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

/// A barra com estado: o toque troca o destino escolhido.
class _Bar extends StatefulWidget {
  const _Bar({
    required this.count,
    this.labelBehavior = NavigationDestinationLabelBehavior.alwaysShow,
    this.disabledLast = false,
    this.badge = false,
    super.key,
  });

  final int count;
  final NavigationDestinationLabelBehavior labelBehavior;
  final bool disabledLast;
  final bool badge;

  @override
  State<_Bar> createState() => _BarState();
}

class _BarState extends State<_Bar> {
  var _selected = 0;

  @override
  Widget build(BuildContext context) {
    final destinations = _destinations.take(widget.count).toList();
    return NavigationBar(
      selectedIndex: _selected.clamp(0, widget.count - 1),
      labelBehavior: widget.labelBehavior,
      onDestinationSelected: (index) => setState(() => _selected = index),
      destinations: [
        for (final (index, (label, icon, selectedIcon)) in destinations.indexed)
          NavigationDestination(
            icon: widget.badge && index == 1 ? Badge(label: const Text('3'), child: Icon(icon)) : Icon(icon),
            selectedIcon: widget.badge && index == 1
                ? Badge(label: const Text('3'), child: Icon(selectedIcon))
                : Icon(selectedIcon),
            label: label,
            enabled: !(widget.disabledLast && index == destinations.length - 1),
          ),
      ],
    );
  }
}

/// A barra embaixo de uma página de exemplo.
Widget _screen(Widget bar, {double height = 200}) => SizedBox(
      height: height,
      child: Scaffold(
        body: const Center(child: Text('Conteúdo da seção')),
        bottomNavigationBar: bar,
      ),
    );

const _behaviorLabels = {
  NavigationDestinationLabelBehavior.alwaysShow: 'sempre',
  NavigationDestinationLabelBehavior.onlyShowSelected: 'só o escolhido',
  NavigationDestinationLabelBehavior.alwaysHide: 'nunca',
};

WidgetbookComponent navigationBarStory() {
  return WidgetbookComponent(
    name: 'NavigationBar',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final count = context.knobs.int.slider(
            label: 'destinations',
            description: 'Quantos destinos (NavigationDestination) a barra tem: de três a cinco.',
            initialValue: 4,
            min: 3,
            max: 5,
          );
          final labelBehavior = context.knobs.object.dropdown<NavigationDestinationLabelBehavior>(
            label: 'labelBehavior',
            description: 'Quando o rótulo aparece. No Giro, sempre: o destino não depende só do ícone.',
            options: NavigationDestinationLabelBehavior.values,
            labelBuilder: (value) => _behaviorLabels[value]!,
          );
          final disabledLast = context.knobs.boolean(
            label: 'Último destino desabilitado',
            description: 'O enabled: false no último NavigationDestination.',
          );
          final badge = context.knobs.boolean(
            label: 'Contador no segundo destino',
            description: 'Um Badge em volta do ícone do segundo destino.',
          );

          return _screen(
            _Bar(
              key: ValueKey(count),
              count: count,
              labelBehavior: labelBehavior,
              disabledLast: disabledLast,
              badge: badge,
            ),
            height: 480,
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
                  caption('Três destinos'),
                  _screen(const _Bar(count: 3), height: 140),
                  caption('Cinco destinos, com contador'),
                  _screen(const _Bar(count: 5, badge: true), height: 140),
                  caption('Com um destino desabilitado'),
                  _screen(const _Bar(count: 4, disabledLast: true), height: 140),
                ],
              ),
            ),
          );
        },
      ),
    ],
  );
}

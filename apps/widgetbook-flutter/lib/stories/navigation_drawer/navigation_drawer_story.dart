import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _main = <(String, IconData, IconData)>[
  ('Início', FluentIcons.home_24_regular, FluentIcons.home_24_filled),
  ('Pedidos', FluentIcons.receipt_24_regular, FluentIcons.receipt_24_filled),
  ('Produtos', FluentIcons.box_24_regular, FluentIcons.box_24_filled),
  ('Clientes', FluentIcons.people_24_regular, FluentIcons.people_24_filled),
];

const _more = <(String, IconData, IconData)>[
  ('Relatórios', FluentIcons.data_bar_vertical_24_regular, FluentIcons.data_bar_vertical_24_filled),
  ('Ajustes', FluentIcons.settings_24_regular, FluentIcons.settings_24_filled),
];

/// O conteúdo da gaveta: os destinos, com um grupo separado por linha e título.
List<Widget> _children(BuildContext context, {required bool groups, required bool disabledLast}) {
  NavigationDrawerDestination destination((String, IconData, IconData) item, {bool enabled = true}) =>
      NavigationDrawerDestination(
        icon: Icon(item.$2),
        selectedIcon: Icon(item.$3),
        label: Text(item.$1),
        enabled: enabled,
      );
  final title = Theme.of(context).textTheme.titleSmall;
  return [
    Padding(
      padding: const EdgeInsets.fromLTRB(
        GiroTokens.spaceInsetLg,
        GiroTokens.spaceStackMd,
        GiroTokens.spaceInsetLg,
        GiroTokens.spaceStackXs,
      ),
      child: Text('Loja Centro', style: title),
    ),
    for (final item in _main) destination(item),
    if (groups) ...[
      const Divider(indent: GiroTokens.spaceInsetLg, endIndent: GiroTokens.spaceInsetLg),
      Padding(
        padding: const EdgeInsets.fromLTRB(
          GiroTokens.spaceInsetLg,
          GiroTokens.spaceStackXs,
          GiroTokens.spaceInsetLg,
          GiroTokens.spaceStackXs,
        ),
        child: Text('Mais', style: title),
      ),
    ],
    for (final (index, item) in _more.indexed) destination(item, enabled: !(disabledLast && index == _more.length - 1)),
  ];
}

/// A gaveta aberta ao lado do conteúdo, como fica no app, sem precisar abrir pelo menu.
class _Open extends StatefulWidget {
  const _Open({this.groups = true, this.disabledLast = false});

  final bool groups;
  final bool disabledLast;

  @override
  State<_Open> createState() => _OpenState();
}

class _OpenState extends State<_Open> {
  var _selected = 0;

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: Alignment.centerLeft,
      child: SizedBox(
        height: 520,
        child: NavigationDrawer(
          selectedIndex: _selected,
          onDestinationSelected: (index) => setState(() => _selected = index),
          children: _children(context, groups: widget.groups, disabledLast: widget.disabledLast),
        ),
      ),
    );
  }
}

/// Como no app: a gaveta no drawer do Scaffold, aberta pelo menu do AppBar e fechada ao escolher.
class _WithMenu extends StatefulWidget {
  const _WithMenu({required this.groups, required this.disabledLast});

  final bool groups;
  final bool disabledLast;

  @override
  State<_WithMenu> createState() => _WithMenuState();
}

class _WithMenuState extends State<_WithMenu> {
  final _scaffold = GlobalKey<ScaffoldState>();
  var _selected = 1;

  String get _section => [..._main, ..._more][_selected].$1;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      key: _scaffold,
      appBar: AppBar(title: Text(_section)),
      drawer: NavigationDrawer(
        selectedIndex: _selected,
        onDestinationSelected: (index) {
          setState(() => _selected = index);
          _scaffold.currentState!.closeDrawer();
        },
        children: _children(context, groups: widget.groups, disabledLast: widget.disabledLast),
      ),
      body: const Center(child: Text('Toque no menu, no canto do topo, para abrir a gaveta.')),
    );
  }
}

WidgetbookComponent navigationDrawerStory() {
  return WidgetbookComponent(
    name: 'NavigationDrawer',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final groups = context.knobs.boolean(
            label: 'Grupos',
            description: 'Separa os destinos em grupos, com um Divider e um título entre eles.',
            initialValue: true,
          );
          final disabledLast = context.knobs.boolean(
            label: 'Último destino desabilitado',
            description: 'O enabled: false no último NavigationDrawerDestination.',
          );

          return SizedBox(height: 560, child: _WithMenu(groups: groups, disabledLast: disabledLast));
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
                  caption('Aberta, com grupos'),
                  const _Open(),
                  caption('Sem grupos, com um destino desabilitado'),
                  const _Open(groups: false, disabledLast: true),
                ],
              ),
            ),
          );
        },
      ),
    ],
  );
}

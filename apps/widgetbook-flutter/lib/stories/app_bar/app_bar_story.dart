import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// O que fica à esquerda do título.
enum _Leading { back, menu, none }

const _leadingLabels = {_Leading.back: 'voltar', _Leading.menu: 'menu', _Leading.none: 'nada'};

Widget? _leadingWidget(_Leading leading) => switch (leading) {
      _Leading.back => BackButton(onPressed: () {}),
      _Leading.menu => DrawerButton(onPressed: () {}),
      _Leading.none => null,
    };

const _actions = <(String, IconData)>[
  ('Buscar', FluentIcons.search_24_regular),
  ('Filtrar', FluentIcons.filter_24_regular),
  ('Mais ações', FluentIcons.more_vertical_24_regular),
];

List<Widget> _actionButtons(int count) => [
      for (final (text, icon) in _actions.take(count))
        GiroButton.text(text: text, icon: Icon(icon), iconOnly: true, onPressed: () {}),
    ];

/// O AppBar no topo de uma tela de exemplo, com uma lista que rola por baixo.
Widget _screen(PreferredSizeWidget appBar, {double height = 260}) => SizedBox(
      height: height,
      child: Scaffold(
        appBar: appBar,
        body: ListView(
          children: [for (var i = 1; i <= 20; i++) ListTile(title: Text('Pedido ${1040 + i}'))],
        ),
      ),
    );

WidgetbookComponent appBarStory() {
  return WidgetbookComponent(
    name: 'AppBar',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.string(
            label: 'title',
            description: 'O título da página.',
            initialValue: 'Pedidos',
          );
          final leading = context.knobs.object.segmented<_Leading>(
            label: 'leading',
            description: 'À esquerda do título: o voltar (BackButton), o menu (DrawerButton) ou nada. '
                'No app, o voltar e o menu aparecem sozinhos.',
            options: _Leading.values,
            labelBuilder: (value) => _leadingLabels[value]!,
          );
          final actions = context.knobs.int.slider(
            label: 'actions',
            description: 'Quantos botões de ação, só com ícone, ficam à direita.',
            initialValue: 1,
            min: 0,
            max: 3,
          );
          final centerTitle = context.knobs.boolean(
            label: 'centerTitle',
            description: 'Centraliza o título. No Giro, o título fica à esquerda.',
          );

          return _screen(
            AppBar(
              leading: _leadingWidget(leading),
              automaticallyImplyLeading: false,
              title: Text(title),
              centerTitle: centerTitle,
              actions: _actionButtons(actions),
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
                  caption('Só o título'),
                  _screen(AppBar(automaticallyImplyLeading: false, title: const Text('Início')), height: 120),
                  caption('Voltar e uma ação'),
                  _screen(
                    AppBar(
                      leading: _leadingWidget(_Leading.back),
                      title: const Text('Pedido 1042'),
                      actions: _actionButtons(1),
                    ),
                    height: 120,
                  ),
                  caption('Menu e três ações'),
                  _screen(
                    AppBar(
                      leading: _leadingWidget(_Leading.menu),
                      title: const Text('Pedidos'),
                      actions: _actionButtons(3),
                    ),
                    height: 120,
                  ),
                  caption('Com abas embaixo'),
                  DefaultTabController(
                    length: 3,
                    child: _screen(
                      AppBar(
                        leading: _leadingWidget(_Leading.back),
                        title: const Text('Relatórios'),
                        bottom: const TabBar(tabs: [Tab(text: 'Dia'), Tab(text: 'Semana'), Tab(text: 'Mês')]),
                      ),
                      height: 170,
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

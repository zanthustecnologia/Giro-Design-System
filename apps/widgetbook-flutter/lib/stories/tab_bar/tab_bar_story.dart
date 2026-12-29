import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _tabs = <(String, IconData)>[
  ('Dia', FluentIcons.calendar_day_24_regular),
  ('Semana', FluentIcons.calendar_week_numbers_24_regular),
  ('Mês', FluentIcons.calendar_month_24_regular),
  ('Trimestre', FluentIcons.calendar_ltr_24_regular),
  ('Ano', FluentIcons.calendar_24_regular),
  ('Personalizado', FluentIcons.calendar_edit_24_regular),
];

/// As abas com o conteúdo de cada uma embaixo.
Widget _tabsWithContent(int count, {bool scrollable = false, bool icons = false, double height = 180}) {
  final tabs = _tabs.take(count).toList();
  return SizedBox(
    height: height,
    child: DefaultTabController(
      length: count,
      child: Column(
        children: [
          TabBar(
            isScrollable: scrollable,
            tabAlignment: scrollable ? TabAlignment.start : null,
            tabs: [for (final (label, icon) in tabs) Tab(text: label, icon: icons ? Icon(icon) : null)],
          ),
          Expanded(
            child: TabBarView(
              children: [for (final (label, _) in tabs) Center(child: Text('Relatório: $label'))],
            ),
          ),
        ],
      ),
    ),
  );
}

WidgetbookComponent tabBarStory() {
  return WidgetbookComponent(
    name: 'TabBar',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final count = context.knobs.int.slider(
            label: 'tabs',
            description: 'Quantas abas (Tab) a barra tem.',
            initialValue: 3,
            min: 2,
            max: 6,
          );
          final scrollable = context.knobs.boolean(
            label: 'isScrollable',
            description:
                'As abas rolam de lado, para quando não cabem na largura. Com o tabAlignment start, começam à esquerda.',
          );
          final icons = context.knobs.boolean(
            label: 'Abas com ícone',
            description: 'O icon de cada Tab, acima do texto.',
          );

          return _tabsWithContent(count, scrollable: scrollable, icons: icons, height: 320);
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
                  caption('Três abas'),
                  _tabsWithContent(3, height: 110),
                  caption('Muitas abas, com rolagem'),
                  _tabsWithContent(6, scrollable: true, height: 110),
                  caption('Com ícone'),
                  _tabsWithContent(3, icons: true, height: 140),
                  caption('No AppBar'),
                  SizedBox(
                    height: 160,
                    child: DefaultTabController(
                      length: 3,
                      child: Scaffold(
                        appBar: AppBar(
                          automaticallyImplyLeading: false,
                          title: const Text('Relatórios'),
                          bottom: const TabBar(tabs: [Tab(text: 'Dia'), Tab(text: 'Semana'), Tab(text: 'Mês')]),
                        ),
                        body: const TabBarView(
                          children: [
                            Center(child: Text('Dia')),
                            Center(child: Text('Semana')),
                            Center(child: Text('Mês')),
                          ],
                        ),
                      ),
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

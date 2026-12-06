import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

class _DrawerState extends StatelessWidget {
  const _DrawerState();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      endDrawer: GiroDrawer(
        title: 'Filtros',
        footer: Padding(
          padding: const EdgeInsets.all(GiroDrawerSpec.padding),
          child: Builder(
            builder: (context) => GiroButton.filled(
              text: 'Aplicar',
              fullWidth: true,
              onPressed: () => Navigator.of(context).maybePop(),
            ),
          ),
        ),
        child: const Text('Escolha os filtros da lista de pedidos.'),
      ),
      body: Builder(
        builder: (context) => Center(
          child: GiroButton.outlined(
            text: 'Abrir filtros',
            onPressed: () => Scaffold.of(context).openEndDrawer(),
          ),
        ),
      ),
    );
  }
}

class _NavigationDrawerState extends StatefulWidget {
  const _NavigationDrawerState();

  @override
  State<_NavigationDrawerState> createState() => _NavigationDrawerStateState();
}

class _NavigationDrawerStateState extends State<_NavigationDrawerState> {
  int _selectedIndex = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('NavigationDrawer (M3)'),
      ),
      drawer: NavigationDrawer(
        selectedIndex: _selectedIndex,
        onDestinationSelected: (index) {
          setState(() => _selectedIndex = index);
          Navigator.pop(context);
        },
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(28, 16, 16, 10),
            child: Text(
              'Header',
              style: Theme.of(context).textTheme.titleSmall,
            ),
          ),
          const NavigationDrawerDestination(
            icon: Icon(FluentIcons.home_24_regular),
            selectedIcon: Icon(FluentIcons.home_24_filled),
            label: Text('Home'),
          ),
          const NavigationDrawerDestination(
            icon: Icon(FluentIcons.search_24_regular),
            selectedIcon: Icon(FluentIcons.search_24_filled),
            label: Text('Search'),
          ),
          const Divider(indent: 28, endIndent: 28),
          Padding(
            padding: const EdgeInsets.fromLTRB(28, 16, 16, 10),
            child: Text(
              'Settings',
              style: Theme.of(context).textTheme.titleSmall,
            ),
          ),
          const NavigationDrawerDestination(
            icon: Icon(FluentIcons.settings_24_regular),
            selectedIcon: Icon(FluentIcons.settings_24_filled),
            label: Text('Settings'),
          ),
          const NavigationDrawerDestination(
            icon: Icon(FluentIcons.person_24_regular),
            selectedIcon: Icon(FluentIcons.person_24_filled),
            label: Text('Profile'),
          ),
        ],
      ),
      body: Center(
        child: Text('Selected: $_selectedIndex'),
      ),
    );
  }
}

WidgetbookComponent drawerStory() {
  return WidgetbookComponent(
    name: 'Drawer',
    useCases: [
      WidgetbookUseCase(
        name: 'Drawer',
        builder: (context) => const _DrawerState(),
      ),
      WidgetbookUseCase(
        name: 'NavigationDrawer (M3)',
        builder: (context) => const _NavigationDrawerState(),
      ),
    ],
  );
}

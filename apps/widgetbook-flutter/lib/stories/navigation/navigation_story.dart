import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

class _NavigationBarState extends StatefulWidget {
  const _NavigationBarState();

  @override
  State<_NavigationBarState> createState() => _NavigationBarStateState();
}

class _NavigationBarStateState extends State<_NavigationBarState> {
  int _selectedIndex = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Text('Selected: $_selectedIndex'),
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex,
        onDestinationSelected: (index) => setState(() => _selectedIndex = index),
        destinations: const [
          NavigationDestination(
            icon: Icon(FluentIcons.home_24_regular),
            selectedIcon: Icon(FluentIcons.home_24_filled),
            label: 'Home',
          ),
          NavigationDestination(
            icon: Icon(FluentIcons.search_24_regular),
            selectedIcon: Icon(FluentIcons.search_24_filled),
            label: 'Search',
          ),
          NavigationDestination(
            icon: Icon(FluentIcons.person_24_regular),
            selectedIcon: Icon(FluentIcons.person_24_filled),
            label: 'Profile',
          ),
        ],
      ),
    );
  }
}

class _BottomNavigationBarState extends StatefulWidget {
  const _BottomNavigationBarState();

  @override
  State<_BottomNavigationBarState> createState() => _BottomNavigationBarStateState();
}

class _BottomNavigationBarStateState extends State<_BottomNavigationBarState> {
  int _selectedIndex = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Text('Selected: $_selectedIndex'),
      ),
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _selectedIndex,
        onTap: (index) => setState(() => _selectedIndex = index),
        items: const [
          BottomNavigationBarItem(
            icon: Icon(FluentIcons.home_24_regular),
            label: 'Home',
          ),
          BottomNavigationBarItem(
            icon: Icon(FluentIcons.search_24_regular),
            label: 'Search',
          ),
          BottomNavigationBarItem(
            icon: Icon(FluentIcons.person_24_regular),
            label: 'Profile',
          ),
        ],
      ),
    );
  }
}

WidgetbookComponent navigationStory() {
  return WidgetbookComponent(
    name: 'Navigation',
    useCases: [
      WidgetbookUseCase(
        name: 'NavigationBar (M3)',
        builder: (context) => const _NavigationBarState(),
      ),
      WidgetbookUseCase(
        name: 'BottomNavigationBar',
        builder: (context) => const _BottomNavigationBarState(),
      ),
    ],
  );
}

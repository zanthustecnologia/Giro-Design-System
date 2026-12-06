import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

class _BottomAppBarState extends StatelessWidget {
  const _BottomAppBarState();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('BottomAppBar'),
      ),
      body: const Center(
        child: Text('Content'),
      ),
      bottomNavigationBar: BottomAppBar(
        child: Row(
          children: [
            IconButton(icon: const Icon(FluentIcons.navigation_24_regular), onPressed: () {}),
            IconButton(icon: const Icon(FluentIcons.search_24_regular), onPressed: () {}),
            const Spacer(),
            IconButton(icon: const Icon(FluentIcons.heart_24_regular), onPressed: () {}),
            IconButton(icon: const Icon(FluentIcons.more_vertical_24_regular), onPressed: () {}),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        child: const Icon(FluentIcons.add_24_regular),
      ),
      floatingActionButtonLocation: FloatingActionButtonLocation.endDocked,
    );
  }
}

class _BottomAppBarCenterState extends StatelessWidget {
  const _BottomAppBarCenterState();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('BottomAppBar Centered'),
      ),
      body: const Center(
        child: Text('Content'),
      ),
      bottomNavigationBar: BottomAppBar(
        shape: const CircularNotchedRectangle(),
        notchMargin: 8,
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceAround,
          children: [
            IconButton(icon: const Icon(FluentIcons.home_24_regular), onPressed: () {}),
            IconButton(icon: const Icon(FluentIcons.search_24_regular), onPressed: () {}),
            const SizedBox(width: 48), // Space for FAB
            IconButton(icon: const Icon(FluentIcons.heart_24_regular), onPressed: () {}),
            IconButton(icon: const Icon(FluentIcons.person_24_regular), onPressed: () {}),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        child: const Icon(FluentIcons.add_24_regular),
      ),
      floatingActionButtonLocation: FloatingActionButtonLocation.centerDocked,
    );
  }
}

WidgetbookComponent bottomAppBarStory() {
  return WidgetbookComponent(
    name: 'BottomAppBar',
    useCases: [
      WidgetbookUseCase(
        name: 'Basic',
        builder: (context) => const _BottomAppBarState(),
      ),
      WidgetbookUseCase(
        name: 'Centered with Notch',
        builder: (context) => const _BottomAppBarCenterState(),
      ),
    ],
  );
}

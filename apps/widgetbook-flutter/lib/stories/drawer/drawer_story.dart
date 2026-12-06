import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

WidgetbookComponent drawerStory() {
  return WidgetbookComponent(
    name: 'Drawer',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.string(label: 'title', description: react('title'), initialValue: 'Filtros');
          final headerContent = context.knobs.boolean(label: 'headerContent', description: react('headerContent'));
          final footer = context.knobs.boolean(label: 'footer', description: react('footer'), initialValue: true);
          final width = context.knobs.double.slider(
            label: 'width',
            description: react('customWidth'),
            initialValue: GiroDrawerSpec.width,
            min: 280,
            max: 640,
            divisions: 18,
          );

          // O `isOpen` do React é o Scaffold: o drawer abre com `openEndDrawer`. Aberto, ele
          // acompanha os knobs.
          return Scaffold(
            endDrawer: GiroDrawer(
              title: title,
              width: width,
              headerContent:
                  headerContent ? GiroButton.text(text: 'Limpar', size: GiroSize.sm, onPressed: () {}) : null,
              footer: footer
                  ? Padding(
                      padding: const EdgeInsets.all(GiroDrawerSpec.padding),
                      child: Builder(
                        builder: (context) => GiroButton.filled(
                          text: 'Aplicar',
                          fullWidth: true,
                          onPressed: () => Navigator.of(context).maybePop(),
                        ),
                      ),
                    )
                  : null,
              child: const Text('Escolha os filtros da lista.'),
            ),
            body: Builder(
              builder: (context) => Center(
                child: GiroButton.outlined(
                  text: 'Abrir drawer',
                  onPressed: () => Scaffold.of(context).openEndDrawer(),
                ),
              ),
            ),
          );
        },
      ),
    ],
  );
}

import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// Um exemplo com a legenda em cima.
Widget _sample(String caption, Widget child) {
  return Padding(
    padding: const EdgeInsets.only(bottom: GiroTokens.spaceStackLg),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(caption),
        const SizedBox(height: GiroTokens.spaceStackXs),
        child,
      ],
    ),
  );
}

/// O drawer fora do Scaffold, para ver o painel sem abrir: o fechar não faz nada.
Widget _inline({Widget? headerContent, Widget? footer}) {
  return Builder(
    builder: (context) => SizedBox(
      width: 320,
      height: 240,
      child: DecoratedBox(
        decoration: BoxDecoration(border: Border.all(color: GiroColorScheme.of(context).borderSubtle)),
        // Sem o recuo do aparelho: fora da borda da tela, a SafeArea do drawer só empurraria o painel.
        child: MediaQuery.removePadding(
          context: context,
          removeTop: true,
          removeBottom: true,
          child: GiroDrawer(
            title: 'Filtros',
            onClose: () {},
            headerContent: headerContent,
            footer: footer,
            child: const Text('Escolha os filtros da lista.'),
          ),
        ),
      ),
    ),
  );
}

WidgetbookComponent drawerStory() {
  return WidgetbookComponent(
    name: 'Drawer',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.string(
            label: 'title',
            description: 'O título no topo, ao lado do botão de fechar.',
            initialValue: 'Filtros',
          );
          final headerContent = context.knobs.boolean(
            label: 'headerContent',
            description: 'Algo entre o título e o fechar; aqui, um botão "Limpar".',
          );
          final footer = context.knobs.boolean(
            label: 'footer',
            description: 'O rodapé fixo embaixo do conteúdo; aqui, o botão "Aplicar".',
            initialValue: true,
          );
          final width = context.knobs.double.slider(
            label: 'width',
            description: 'A largura do painel. Em telas de até 768 px, o drawer ocupa a tela inteira.',
            initialValue: GiroDrawerSpec.width,
            min: 280,
            max: 640,
            divisions: 18,
          );

          // Quem abre é o Scaffold: o drawer abre com `openEndDrawer`. Aberto, ele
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
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _sample('Só título e conteúdo', _inline()),
                _sample(
                  'Com ação no cabeçalho e rodapé',
                  _inline(
                    headerContent: GiroButton.text(text: 'Limpar', size: GiroSize.sm, onPressed: () {}),
                    footer: Padding(
                      padding: const EdgeInsets.all(GiroDrawerSpec.padding),
                      child: GiroButton.filled(text: 'Aplicar', fullWidth: true, onPressed: () {}),
                    ),
                  ),
                ),
              ],
            ),
          );
        },
      ),
    ],
  );
}

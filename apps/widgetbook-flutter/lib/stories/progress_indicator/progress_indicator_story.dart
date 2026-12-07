import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

enum _Kind { linear, circular }

const _kindLabels = {_Kind.linear: 'barra', _Kind.circular: 'círculo'};

WidgetbookComponent progressIndicatorStory() {
  return WidgetbookComponent(
    name: 'ProgressIndicator',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final kind = context.knobs.object.segmented<_Kind>(
            label: 'Tipo',
            description: 'A barra (LinearProgressIndicator) ou o círculo (CircularProgressIndicator).',
            options: _Kind.values,
            labelBuilder: (value) => _kindLabels[value]!,
          );
          final determinate = context.knobs.boolean(
            label: 'Com andamento',
            description: 'Com o value, mostra quanto já foi; sem ele, o indicador corre sem parar.',
          );
          final value = context.knobs.double.slider(
            label: 'value',
            description: 'O andamento, de 0 a 1 (só com andamento).',
            initialValue: 0.4,
            min: 0,
            max: 1,
          );

          final v = determinate ? value : null;
          return Center(
            child: Padding(
              padding: const EdgeInsets.all(GiroTokens.spaceInsetLg),
              child: switch (kind) {
                _Kind.linear => LinearProgressIndicator(value: v, semanticsLabel: 'Carregando'),
                _Kind.circular => CircularProgressIndicator(value: v, semanticsLabel: 'Carregando'),
              },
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
          Widget inset(Widget child) =>
              Padding(padding: const EdgeInsets.symmetric(horizontal: GiroTokens.spaceInsetMd), child: child);
          return SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                caption('Barra, sem saber quanto falta'),
                inset(const LinearProgressIndicator(semanticsLabel: 'Carregando pedidos')),
                caption('Barra com andamento'),
                inset(const LinearProgressIndicator(value: 0.6, semanticsLabel: 'Enviando arquivos')),
                caption('Círculo, sem saber quanto falta'),
                const Center(child: CircularProgressIndicator(semanticsLabel: 'Carregando')),
                caption('Círculo com andamento'),
                const Center(child: CircularProgressIndicator(value: 0.7, semanticsLabel: 'Importando')),
                caption('No topo de um painel que carrega'),
                inset(
                  GiroCard(
                    padding: EdgeInsets.zero,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        const LinearProgressIndicator(semanticsLabel: 'Atualizando pedidos'),
                        Padding(
                          padding: const EdgeInsets.all(GiroTokens.spaceInsetMd),
                          child: Text('Pedidos do dia', style: Theme.of(context).textTheme.titleSmall),
                        ),
                      ],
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

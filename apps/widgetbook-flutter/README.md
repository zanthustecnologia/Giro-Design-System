# Widgetbook do Giro

Catálogo interativo do `flutter_giro`, o par do Storybook do React. Publicado no Hub em `/widgetbook/`.

## Como está organizado

Em **Componentes** ficam os componentes do Giro, com os mesmos nomes do Figma, do React e do [`components.json`](../../packages/flutter/components.json). A primeira story de cada um é o **Playground**. Widget do Material que não é componente do Giro não entra.

Na barra lateral dá para trocar o tema (Giro claro e escuro, marca de exemplo), o aparelho e a escala do texto.

## Playground

O Playground tem um knob para cada prop do React que existe no Flutter:

- o rótulo é o nome do parâmetro no Flutter, que é o que se escreve no código;
- a descrição diz o nome da prop no React (`react('disabled')`, de [`lib/knobs.dart`](lib/knobs.dart)).

Props só da web (`href`, `className`, `data-testid`…) ficam de fora. Prop do React sem equivalente no Flutter fica listada em "Diferenças do React", no README do componente.

As outras stories mostram variações e exemplos de uso.

## Adicionar um componente

1. Crie a story em `lib/stories/<componente>/`, com o nome do catálogo e o Playground primeiro.
2. Coloque-a em `giroDirectories()`, em [`lib/main.dart`](lib/main.dart).
3. No `components.json`, aponte `widgetbook` para `componentes/<nome em minúsculas>/playground`.

O teste [`test/catalog_test.dart`](test/catalog_test.dart) confere os três passos: o Hub e o MCP abrem o Widgetbook por esse caminho.

## Comandos

Da raiz do monorepo:

```bash
pnpm widgetbook                                   # abre no Chrome
pnpm --filter widgetbook-flutter build-widgetbook # build publicado no Hub
```

Na pasta do app: `flutter analyze` e `flutter test`.

# Widgetbook do Giro

Catálogo interativo do `flutter_giro`. Publicado no Hub em `/widgetbook/`.

## Como está organizado

Em **Componentes** ficam os componentes do Giro, com os nomes do catálogo ([`components.json`](../../packages/flutter/components.json)). A primeira story de cada um é o **Playground**. Widget do Material que não foi integrado ao Giro não entra.

Na barra lateral dá para trocar o tema (Giro claro e escuro, marca de exemplo), o aparelho e a escala do texto.

## Playground

O Playground tem um knob para cada parâmetro do componente, com o nome do parâmetro como rótulo: é o que se escreve no código. A descrição, quando há, explica o que o parâmetro faz.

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

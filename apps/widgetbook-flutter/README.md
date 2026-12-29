# Widgetbook do Giro

Catálogo interativo do `flutter_giro`. Publicado no Hub em `/widgetbook/`.

## Como está organizado

Ao abrir, a página inicial ([`lib/docs/home_page.dart`](lib/docs/home_page.dart)) mostra a versão do pacote, o import e o que cada story traz.

Em **Componentes** ficam os componentes do Giro, com os nomes do catálogo ([`components.json`](../../packages/flutter/components.json)). Cada um abre no **Playground**, seguido do **Uso** e das **Variações**. Widget do Material que não foi integrado ao Giro não entra.

Na barra lateral dá para trocar o tema (Giro claro e escuro, marca de exemplo), o aparelho e a escala do texto. Em **Semantics**, o Widgetbook mostra o que o leitor de tela anuncia de cada elemento.

## Playground

O Playground tem um knob para cada parâmetro do componente, com o nome do parâmetro como rótulo: é o que se escreve no código. A descrição, quando há, explica o que o parâmetro faz.

As outras stories mostram variações e exemplos de uso.

## Uso

O Uso mostra para que serve o componente, o código de exemplo (com o botão de copiar) e o link para o componente no Hub. Publicado no Hub, o link é relativo (abre o Hub do mesmo endereço, inclusive em homologação); rodando local, vai para o Hub publicado. Nada ali é escrito à mão: [`scripts/generate-docs.mjs`](scripts/generate-docs.mjs) gera [`lib/generated/catalog.g.dart`](lib/generated/catalog.g.dart) a partir de:

- o resumo do card do Hub ([`apps/hub/src/data/components.json`](../../apps/hub/src/data/components.json));
- os blocos `dart` da seção "Uso" do README do componente;
- a versão do pacote e o endereço do Hub (`HUB_SITE` no Giro MCP).

O gerador roda antes de `lint`, `test` e `build-widgetbook`. Para mudar o texto ou o exemplo, mude a fonte e rode `pnpm --filter widgetbook-flutter generate-docs`; o arquivo gerado vai para o git.

## Adicionar um componente

1. Crie a story em `lib/stories/<componente>/`, com o nome do catálogo e o Playground primeiro.
2. Coloque-a em `giroDirectories()`, em [`lib/main.dart`](lib/main.dart).
3. No `components.json`, aponte `readme` para o README, que precisa de uma seção "Uso" com um bloco `dart`, e `widgetbook` para `componentes/<nome em minúsculas>/playground`.

O teste [`test/catalog_test.dart`](test/catalog_test.dart) confere os três passos e o Uso: o Hub e o MCP abrem o Widgetbook por esse caminho.

## Comandos

Da raiz do monorepo:

```bash
pnpm widgetbook                                   # abre no Chrome
pnpm --filter widgetbook-flutter build-widgetbook # build publicado no Hub
```

Na pasta do app: `flutter analyze` e `flutter test`.

# Flutter no repositório

Guia para quem mexe no `flutter_giro` (`packages/flutter`) e no Widgetbook (`apps/widgetbook-flutter`). Para usar o pacote num app, veja o [README do pacote](../../packages/flutter/README.md). O plano do pacote está no [ROADMAP](../../packages/flutter/ROADMAP.md).

## Regras

- **Um design system só.** Os tokens são um só (`packages/tokens`): o valor de que o Flutter precisa vai ao JSON dos tokens, nunca fica no código do pacote.
- **Tema primeiro.** O widget do Material com o tema do Giro (`applyGiroTheme`) é o padrão. Componente próprio (`Giro*`) só quando a API do Material não expressa a regra do Giro.
- **Sem valor solto.** Cor, medida e raio vêm dos tokens gerados. O teste `no_loose_values_test.dart` barra número e cor soltos no `lib/`.
- **Ícones Fluent** (`FluentIcons`), os do Giro. O mesmo teste barra os `Icons.` do Material.
- **Sem legado.** O pacote ainda não tem quem o use: o que perde uso é apagado, não depreciado.

## Pré-requisitos

Flutter 3.29 ou mais novo (Dart 3.7). Confira com `flutter doctor`.

```bash
cd packages/flutter && flutter pub get
cd apps/widgetbook-flutter && flutter pub get
```

## Estrutura

```text
packages/flutter/
├── lib/
│   ├── flutter_giro.dart   # o que o pacote exporta
│   ├── tokens/             # gerado: GiroTokens, GiroPalette, GiroColorScheme, GiroBrand, Giro<Componente>Spec
│   ├── theme/              # applyGiroTheme e o contraste da marca
│   ├── components/         # componentes do Giro e temas dos widgets do Material, cada um com README
│   ├── src/                # peças internas (moldura dos campos, fonte)
│   └── types/
├── test/
├── fonts/                  # Figtree
├── components.json         # situação de cada componente do Giro no Flutter
├── README.md               # página do pub.dev
├── CHANGELOG.md
└── ROADMAP.md

apps/widgetbook-flutter/lib/stories/   # um exemplo por componente
```

## Tokens

Os tokens do Flutter saem dos JSON do `@giro-ds/tokens` (`packages/tokens/src`), os mesmos de todo o Giro. O gerador é `packages/tokens/scripts/build-dart.mjs`, que roda junto com o build dos tokens:

```bash
pnpm --filter @giro-ds/tokens build
```

Ele escreve:

- `packages/flutter/lib/src/tokens/*.dart`: não edite, mude o JSON;
- `packages/tokens/build/dart/names.json`: o nome no Flutter de cada token. O Hub (páginas de Fundamentos) e o MCP (`list-giro-tokens`, `resolve-giro-token`) leem dele.

O teste `tokens_css_test.dart` confere os valores do Dart com os do CSS.

## Widgetbook

```bash
pnpm widgetbook
```

Abre o Widgetbook no Chrome (`flutter run -d chrome` em `apps/widgetbook-flutter`). Para gerar a versão publicada no Hub (`/widgetbook/`):

```bash
pnpm --filter widgetbook-flutter build-widgetbook
```

O `pnpm build:site` do Hub já roda esse build. O `pnpm lint` e o `pnpm test` da raiz rodam o analyze e o teste do Widgetbook junto com os do pacote.

## Testes

```bash
cd packages/flutter
flutter analyze
flutter test
```

| Teste | O que confere |
| --- | --- |
| `no_loose_values_test.dart` | Nenhuma cor, medida ou ícone do Material solto no `lib/` |
| `tokens_css_test.dart` | Tokens do Dart iguais aos do CSS, no claro, no escuro e com a marca trocada |
| `giro_theme_test.dart` | Tipografia, cores e marca do `applyGiroTheme` |
| `component_themes_test.dart` | Medidas e cores dos widgets do Material com o tema, comparadas aos tokens |
| `giro_field_test.dart` | Semântica (leitor de tela) e texto grande dos campos |
| `giro_button_test.dart` | Nome acessível do `GiroButton` |
| `components_status_test.dart` | A situação de cada componente no `components.json`: `giro` exportado, `theme` com tema no `applyGiroTheme`, `material` sem |
| `version_test.dart` | Versão do `pubspec.yaml` igual à do `package.json`, e no `CHANGELOG.md` |
| `figtree_test.dart` | A Figtree declarada com cada peso |

## Componente novo

1. Tokens do componente no JSON (`packages/tokens/src/components`). Rode o build dos tokens.
2. Se o widget do Material resolve, só o tema: uma função de estilo em `lib/src/components/<nome>/` lendo o `Giro<Componente>Spec`, aplicada no `applyGiroTheme`. Senão, o componente `Giro<Nome>`, exportado em `flutter_giro.dart`.
3. Teste em `test/`, comparando medidas e cores com os tokens.
4. Exemplo no Widgetbook (`apps/widgetbook-flutter/lib/stories`).
5. README do componente e a situação no Flutter em `packages/flutter/components.json` (o Hub e o MCP leem dele; o `components_status_test.dart` confere).

## Versão

O `flutter_giro` segue o fluxo de versão dos outros pacotes: o revisor cria o changeset (`pnpm changeset`, pacote `flutter_giro`), e o `pnpm changeset:version` muda a versão no `package.json` do pacote, escreve o `CHANGELOG.md` e roda o `scripts/sync-flutter-version.mjs`, que copia a versão para o `pubspec.yaml` e põe a data no título. O texto segue [Como escrever o changelog](../changelog.md). Não mude a versão do `pubspec.yaml` à mão: o `version_test.dart` barra versões diferentes.

Uma versão do `flutter_giro` leva junto um patch do `@giro-ds/mcp`, que traz a situação e os exemplos do Flutter (`scripts/ensure-mcp-release.mjs`).

O `package.json` é privado: o `changeset publish` não publica o pacote. A publicação no pub.dev (`flutter pub publish`, em `packages/flutter`) ainda é um passo à parte, feito na `main`, logo depois do `pnpm release`.

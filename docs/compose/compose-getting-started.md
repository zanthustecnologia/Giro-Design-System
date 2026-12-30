# Compose no repositório

Guia para quem mexe no Giro para Compose (`packages/compose`) e no showcase (`apps/showcase-compose`). Para usar o pacote num app, veja o [README do pacote](../../packages/compose/README.md). O plano está no [ROADMAP](../../packages/compose/ROADMAP.md).

## Regras

- **Um design system só.** Os tokens são um só (`packages/tokens`): o valor de que o Compose precisa vai ao JSON dos tokens, nunca fica no código do pacote.
- **Todo componente é `Giro…`.** O tema do Material no Compose não ajusta cada componente, então mesmo um simples, como o Checkbox, tem o do Giro.
- **Sem valor solto.** Cor, medida e raio vêm dos tokens gerados. O `NoLooseValuesTest` barra número, cor e ícone do Material soltos.
- **Ícones Fluent**, os do Giro. Os que um componente desenha por dentro saem do `generate-icons`; os do app, o app escolhe.
- **Sem avisos.** Todo aviso do Kotlin falha a compilação, e a API pública é declarada (`explicitApi`). É o lint do pacote.
- **Sem legado.** O pacote ainda não tem quem o use: o que perde uso é apagado, não depreciado.

## Pré-requisitos

O JDK 17 ou mais novo. O Gradle, o Kotlin e o Compose são baixados no primeiro uso, o que leva alguns minutos.

O SDK do Android é opcional: sem ele, os comandos avisam e rodam só com desktop e web, e a CI confere o Android. Com o Android Studio instalado, ele é achado sozinho.

## Estrutura

```text
packages/compose/
├── src/commonMain/kotlin/com/zanthus/giro/
│   ├── tokens/        # gerado: GiroTokens, GiroPalette, GiroColorScheme, GiroBrand, Giro<Componente>Spec
│   ├── theme/         # GiroTheme, tipografia e o contraste da marca
│   ├── components/    # os componentes e as peças internas (moldura dos campos, foco)
│   └── icons/         # gerado: os ícones que os componentes desenham
├── src/commonMain/composeResources/   # Figtree e os textos para o leitor de tela (pt e en)
├── src/desktopTest/                   # os testes, sem emulador
├── install-test/                      # um app vazio que instala o pacote, com as versões mínimas
├── gradle/libs.versions.toml          # todas as versões
├── components.json                    # situação de cada componente do Giro no Compose
├── package.json                       # a versão do pacote e os comandos do monorepo
└── ROADMAP.md

apps/showcase-compose/src/commonMain/kotlin/com/zanthus/giro/showcase/stories/   # um exemplo por componente
```

A biblioteca e o showcase são um projeto Gradle só, aberto pela pasta `packages/compose`. No Android Studio ou no IntelliJ, abra essa pasta.

## Tokens

Saem dos JSON do `@giro-ds/tokens` (`packages/tokens/src`), os mesmos de todo o Giro. O gerador é `packages/tokens/scripts/build-compose.mjs`, que roda junto com o build dos tokens:

```bash
pnpm --filter @giro-ds/tokens build
```

Não edite a pasta `tokens/`: mude o JSON. O `GiroTokensCssTest` confere os valores do Kotlin com os do CSS.

## Showcase

```bash
pnpm showcase
```

Abre numa janela, sem emulador. Para gerar a versão web, em `apps/showcase-compose/build/dist/wasmJs/productionExecutable`:

```bash
pnpm --filter showcase-compose build-showcase
```

Para ver num celular, baixe o `showcase-android` nos arquivos da CI e instale o APK. Com o SDK do Android na máquina, gere o seu, em `apps/showcase-compose/android/build/outputs/apk/debug`:

```bash
pnpm --filter showcase-compose build-android
```

Cada página tem um endereço, com a aba e o tema: `#/button/variacoes?theme=dark`.

## Testes

```bash
pnpm --filter giro_compose lint
pnpm --filter giro_compose test
pnpm --filter showcase-compose test
```

O `pnpm lint` e o `pnpm test` da raiz também os rodam, em quem já usou o Compose na máquina.

| Teste | O que confere |
| --- | --- |
| `GiroTokensCssTest` | Tokens do Kotlin iguais aos do CSS, no claro, no escuro e com a marca trocada |
| `GiroBrandTest`, `GiroThemeTest` | Cores, tipografia, marca e contraste do `GiroTheme` |
| `NoLooseValuesTest` | Nenhuma cor, medida ou ícone do Material solto |
| `ComponentsJsonTest` | Cada componente pronto no `components.json` existe, e o contrário |
| `LargeTextTest` | Nada corta com o texto do sistema a 200% |
| `Giro<Componente>Test` | Toque, teclado, estados, cores na tela e o que o leitor de tela recebe |
| `ShowcaseTest` | Todo componente pronto tem uma página, que abre no claro e no escuro |
| `ScreenshotTest` | A aba Variações de cada componente, ou a janela que ele abre, igual à imagem guardada, no claro e no escuro |

Mudou o visual de propósito? Grave as imagens de novo, olhe cada uma e faça commit delas:

```bash
pnpm --filter showcase-compose update-screenshots   # grava em apps/showcase-compose/screenshots
```

## Instalação

O `install-test` é um app vazio que instala o Giro como um produto: pelo pacote, e não pelo código. Ele usa as versões mínimas do README, para uma mudança nossa não impedir ninguém de instalar:

```bash
pnpm --filter giro_compose publish-local   # gera o pacote em packages/compose/build/repo
pnpm --filter giro_compose test-install
```

Antes de subir o Compose no `libs.versions.toml`, veja o que ele passa a exigir dos apps. O 1.12, por exemplo, pede o SDK 37 e o plugin do Android 9.1.

## Componente novo

1. Tokens do componente no JSON (`packages/tokens/src/components`), se ainda não existirem. Rode o build dos tokens.
2. O componente em `components/Giro<Nome>.kt`, lendo o `Giro<Nome>Spec`, com a documentação no código e um exemplo de uso.
3. O teste em `src/desktopTest`, com teclado e leitor de tela, e o componente no `LargeTextTest`.
4. A página no showcase (`stories/<Nome>Story.kt`), incluída em `stories/Stories.kt`, e as imagens dela (`update-screenshots`).
5. A situação em `packages/compose/components.json`: `"status": "giro"`.

O comportamento e o visual seguem os do React. Os nomes dos parâmetros seguem o costume do Compose (`enabled`, `onClick`, `onValueChange`).

## Versão

A versão fica no `package.json` do pacote e muda pelo changesets, como nos outros. Ela está em `0.0.0` até o primeiro lançamento. Onde publicar ainda será decidido: veja o ROADMAP.

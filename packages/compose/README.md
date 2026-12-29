# giro_compose

O Giro Design System para Compose. Os tokens são um só (`@giro-ds/tokens`) e o design system é um só: um tema e os componentes do Giro, para Android, desktop e web, com Compose Multiplatform.

> **Em construção.** Ainda não há versão publicada. O que falta está no [ROADMAP](ROADMAP.md).

- **Tema:** o `GiroTheme` aplica cores, tipografia (Figtree) e cantos do Giro, no claro e no escuro. Um componente do Material 3 usado junto também os recebe.
- **Marca:** a marca do produto entra pelo contrato de marca do Giro (`GiroBrand`).
- **Componentes:** `GiroButton`, `GiroCard`, `GiroCheckbox` e `GiroTextField`. A situação de cada um está em [`components.json`](components.json).
- **Tokens:** gerados dos JSON do `@giro-ds/tokens`, com o mesmo nome.

## Requisitos

O mínimo que o app precisa ter:

| | Mínimo |
| --- | --- |
| Kotlin | 2.2 |
| Android (`minSdk`) | 24, o Android 7 |
| SDK de compilação (`compileSdk`) | 35 |
| Plugin do Android (AGP) | 8.6 |

Um app vazio confere o Kotlin e os dois números do Android a cada mudança, instalando o pacote ([`install-test`](install-test)). O do plugin é o que o próprio Compose exige.

## Tema

O tema fica uma vez só, em volta do app. Sem `darkTheme`, segue o sistema:

```kotlin
import com.zanthus.giro.theme.GiroTheme

setContent {
    GiroTheme {
        App()
    }
}
```

## Marca

Sem `brand`, sai a marca Giro. A do produto troca só o que ela define; os tons que faltarem saem das cores dela:

```kotlin
val minhaMarca = GiroBrand(
    brandPrimary500 = Color(0xFF0B7A75),
    fontFamily = minhaFonte,
)

GiroTheme(brand = minhaMarca) { App() }
```

`minhaMarca.contrastIssues()` lista os pares de cor abaixo do contraste mínimo. Ponha num teste do app, para uma cor ilegível não passar.

## Componentes

```kotlin
GiroButton("Salvar", onClick = ::salvar)

GiroTextField(
    value = email,
    onValueChange = { email = it },
    label = "E-mail",
    helperText = "Usado para entrar.",
    required = true,
)
```

Os parâmetros de cada componente estão na documentação dele no código, que o Android Studio e o IntelliJ mostram. Para ver todos ao vivo, rode o showcase: `pnpm showcase`.

## Tokens

O nome é o do CSS em camelCase:

```kotlin
// Cor: segue o claro, o escuro e a marca
GiroTheme.colors.textSecondary                              // --color-text-secondary

// Medida
GiroTokens.spaceInsetMd                                     // --space-inset-md

// Token de componente
GiroButtonSpec(GiroTheme.colors).filledBackgroundDefault    // --button-filled-background-default
GiroButtonSpec.lgHeight                                     // --button-lg-height
```

Para mudar um valor, mude o JSON em `packages/tokens/src` e rode `pnpm --filter @giro-ds/tokens build`: o Kotlin é gerado junto com o CSS.

## Desenvolvimento

O guia de quem mexe no pacote é o [Compose no repositório](../../docs/compose/compose-getting-started.md).

## Licença

© Zanthus. Todos os direitos reservados. Veja o arquivo [LICENSE](LICENSE).

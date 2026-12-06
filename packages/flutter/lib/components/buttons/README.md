# GiroButton

O Button do Giro: preenchido, contornado ou só texto, em dois tamanhos, com ícone opcional. É um componente próprio porque o botão do Material não tem o tamanho, o espaço interno e o ícone do Button do React.

Os botões do Material (`FilledButton`, `OutlinedButton`, `TextButton` e `ElevatedButton`) também recebem o estilo do Giro pelo `applyGiroTheme`, mas prefira o `GiroButton`.

## Tokens e tema

Os valores vêm do `GiroButtonSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. Os estilos são montados em `button_theme.dart` e aplicados também aos botões do Material pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroButton.filled(
  text: 'Salvar',
  onPressed: salvar,
)

GiroButton.outlined(
  text: 'Adicionar item',
  icon: const Icon(FluentIcons.add_20_regular),
  onPressed: adicionar,
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | `String` | obrigatório | Texto do botão. No botão só com ícone, vira o nome acessível. |
| `onPressed` | `VoidCallback?` | obrigatório | Ação. `null` desabilita. |
| `variant` | `GiroButtonVariant` | `filled` | `filled`, `outlined` ou `text`. Os construtores `GiroButton.filled`, `.outlined` e `.text` já escolhem. |
| `size` | `GiroSize` | `lg` | `lg` ou `sm`. |
| `icon` | `Widget?` | `null` | Ícone Fluent. |
| `iconPosition` | `GiroPosition` | `left` | `left`, `right` ou `none`. |
| `iconOnly` | `bool` | `false` | Só o ícone; o `text` fica como nome acessível. |
| `fullWidth` | `bool` | `false` | Ocupa a largura do pai. |
| `disable` | `bool` | `false` | Desabilita, como `onPressed: null`. |

## Diferenças do React

O Flutter ainda não tem `loading`, `tooltipText`, `scale` nem o ícone dos dois lados (`iconPosition: 'both'`). O texto vai em `text`, e não como filho; desabilitar é `disable` (no React, `disabled`). Link (`href`, `to`) fica com a navegação do app.

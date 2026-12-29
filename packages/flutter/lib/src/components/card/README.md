# Card

O `GiroCard` é o Card do Giro: uma caixa com a borda, o canto e o recuo dos tokens. Clicável, o card inteiro responde ao toque e a borda fica da marca no hover e no foco. O `flutter_giro` não exporta o `Card` do Material.

## Tokens e tema

Os valores vêm do `GiroCardSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O `GiroCard` fica em `giro_card.dart`. O tema do `Card` do Material (`card_theme.dart`, `giroCardTheme`) continua no `applyGiroTheme`, para os pacotes que montam um `Card` por dentro. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroCard(
  child: Text('Pedido 1042'),
)

// Clicável
GiroCard(
  onTap: abrirPedido,
  child: Text('Pedido 1042'),
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `child` | `Widget` | — | O conteúdo do card |
| `onTap` | `VoidCallback?` | — | A ação do toque. Sem ela, o card não é clicável |
| `variant` | `GiroCardVariant` | `outlined` | `outlined`, com borda, ou `filled`, com o fundo rebaixado e sem borda |
| `radius` | `double` | `GiroCardSpec.radius` | O raio do canto, de um token (`GiroTokens.radius*`) |
| `padding` | `EdgeInsetsGeometry` | `GiroCardSpec.padding` nos quatro lados | O recuo do conteúdo. `EdgeInsets.zero` para o conteúdo encostar na borda, como numa lista |

## Visual

| Parte | Valor |
| --- | --- |
| Fundo | `backgroundDefault`; `filled`, `backgroundFilled` |
| Borda | `borderDefault`, largura `borderWidth`; `filled`, sem borda |
| Borda no hover e no foco (clicável) | `borderHover` |
| Canto | `radius` |
| Recuo | `padding` |
| Sombra e margem | nenhuma |

## Notas

**Toque.** O card clicável mostra a onda do Material no toque, sem o realce de hover: o hover do Giro é a borda. O leitor de tela anuncia o card como botão, com o texto do conteúdo.

**Filled.** O card `filled` é só do Flutter. A borda dele fica transparente, então a borda da marca aparece no hover sem mudar o tamanho do card.

**Margem.** O card não tem margem: o espaço entre cards fica com o layout (`GiroTokens.spaceGap*`).

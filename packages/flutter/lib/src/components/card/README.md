# Card

Tema do `Card` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroCardSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `card_theme.dart` (`giroCardTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Card(
  child: Padding(
    padding: const EdgeInsets.all(GiroCardSpec.padding),
    child: Text('Pedido 1042'),
  ),
)

// Clicável
Card(
  clipBehavior: Clip.antiAlias,
  child: InkWell(
    onTap: abrirPedido,
    child: Padding(
      padding: const EdgeInsets.all(GiroCardSpec.padding),
      child: Text('Pedido 1042'),
    ),
  ),
)
```

## Visual

| Parte | Valor |
| --- | --- |
| Borda | `borderDefault`, largura `borderWidth` |
| Canto | `radius` |
| Fundo | `surfaceDefault` do tema |
| Sombra e margem | nenhuma |

## Notas

**Recuo.** O Card do Material não tem padding: envolva o conteúdo num `Padding` com `GiroCardSpec.padding`.

**Clicável.** O card clicável usa um `InkWell`, que mostra o realce do Material no hover e no toque.

**Canto.** Para outro raio, passe um `shape` ao `Card`, com um raio dos tokens (`GiroTokens.radius*`).

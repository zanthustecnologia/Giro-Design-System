# Tooltip

Tema do `Tooltip` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroTooltipSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `tooltip_theme.dart` (`giroTooltipTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Tooltip(
  message: 'Excluir pedido',
  child: IconButton(
    icon: const Icon(FluentIcons.delete_24_regular),
    onPressed: excluir,
  ),
)
```

O `IconButton` também recebe o texto direto, em `tooltip: 'Excluir pedido'`, com o mesmo tema.

## Visual

| Parte | Valor |
| --- | --- |
| Fundo | `background` |
| Texto | `color`, tamanho `fontSize` |
| Recuo | `paddingBlock` em cima e embaixo, `paddingInline` dos lados |
| Canto | `radius` |

## Diferenças do React

**Posição.** Como no React, o tooltip sai embaixo do elemento (`preferBelow`). O React alinha pelo início (`align="start"`) e afasta 10 px; o Flutter centraliza e mede a distância do centro do elemento (`verticalOffset`).

**Espera.** O React abre depois da espera padrão do Radix (700 ms); o Flutter abre logo no hover e, no toque, com o toque longo.

**Largura.** O `maxWidth` do React não tem par no tema: no Flutter, o texto quebra na largura da tela.

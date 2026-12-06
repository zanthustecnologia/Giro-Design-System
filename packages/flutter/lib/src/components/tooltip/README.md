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

**Posição.** Como no React, o tooltip sai embaixo do elemento (`preferBelow`); com `preferBelow: false`, em cima. Os lados (`side="left"` e `side="right"`) não têm par. O React alinha pelo início (`align="start"`, com `alignOffset`) e afasta 10 px (`sideOffset`); o Flutter centraliza, sem `align` nem `alignOffset`, e mede a distância do centro do elemento (`verticalOffset`).

**Espera.** O React abre depois da espera padrão do Radix (700 ms); o Flutter abre logo no hover e, no toque, com o toque longo.

**Largura.** O `maxWidth` do React vira `constraints: BoxConstraints(maxWidth: ...)` no widget. O tema não define largura: sem `constraints`, o texto quebra na largura da tela.

**Desabilitado.** O `disabled` do React não tem par: sem tooltip, não envolva o elemento no `Tooltip`.

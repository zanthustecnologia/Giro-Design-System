# Tooltip

Tema do `Tooltip` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroTooltipSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `tooltip_theme.dart` (`giroTooltipTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Tooltip(
  message: 'Excluir pedido',
  child: GiroButton(
    text: 'Excluir pedido',
    icon: const Icon(FluentIcons.delete_20_regular),
    iconOnly: true,
    variant: GiroButtonVariant.text,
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

## Notas

**Posição.** O tooltip sai embaixo do elemento (`preferBelow`); com `preferBelow: false`, em cima. Ele fica centralizado no elemento, e a distância é medida do centro dele (`verticalOffset`).

**Espera.** Abre logo no hover e, no toque, com o toque longo.

**Largura.** Use `constraints: BoxConstraints(maxWidth: ...)` no widget. O tema não define largura: sem `constraints`, o texto quebra na largura da tela.

**Sem tooltip.** Para não mostrar tooltip, não envolva o elemento no `Tooltip`.

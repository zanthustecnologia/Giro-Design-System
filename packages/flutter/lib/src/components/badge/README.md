# Badge

Tema do `Badge` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroBadgeSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `badge_theme.dart` (`giroBadgeTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
// Contador sobre o ícone
Badge(
  label: const Text('5'),
  child: const Icon(FluentIcons.alert_24_regular),
)

// Ponto, sem número
const Badge(child: Icon(FluentIcons.mail_24_regular))

// Na cor da marca
Badge(
  label: const Text('2'),
  backgroundColor: GiroBadgeSpec.of(context).backgroundBrand,
  textColor: GiroBadgeSpec.of(context).colorBrand,
  child: const Icon(FluentIcons.filter_24_regular),
)
```

Sem `child`, o Badge fica sozinho. Para o leitor de tela, ponha o texto completo num `Semantics` em volta ("5 notificações").

## Visual

| Parte | Valor |
| --- | --- |
| Fundo e texto | `backgroundDefault` e `colorDefault`; marca: `backgroundBrand` e `colorBrand` |
| Altura com número | `size` (a largura cresce com o texto, com `paddingInline` dos lados) |
| Ponto sem número | `dotSize` |
| Texto | `fontSize`, `fontWeight` |

## Notas

**Posição.** O badge fica no canto de cima, do lado do fim, na posição do Material.

**Valor.** Sem `label`, o Badge é o ponto. Para números grandes, use `Badge.count`, que corta no `maxCount` (`99+`), ou passe o texto pronto.

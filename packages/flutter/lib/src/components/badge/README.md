# Badge

Tema do `Badge` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroBadgeSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `badge_theme.dart` (`giroBadgeTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
// Contador sobre o ícone
Badge(
  label: const Text('5'),
  child: const Icon(FluentIcons.alert_24_regular),
)

// Ponto, sem número
const Badge(child: Icon(FluentIcons.mail_24_regular))

// Na cor da marca, como o filterVariant do React
Badge(
  label: const Text('2'),
  backgroundColor: GiroBadgeSpec.of(context).backgroundBrand,
  textColor: GiroBadgeSpec.of(context).colorBrand,
  child: const Icon(FluentIcons.filter_24_regular),
)
```

Sem `child`, o Badge fica sozinho, como o modo inline do React. Para o leitor de tela, ponha o texto completo num `Semantics` em volta ("5 notificações"), como o `aria-label` do React.

## Visual

| Parte | Valor |
| --- | --- |
| Fundo e texto | `backgroundDefault` e `colorDefault`; marca: `backgroundBrand` e `colorBrand` |
| Altura com número | `size` (a largura cresce com o texto, com `paddingInline` dos lados) |
| Ponto sem número | `dotSize` |
| Texto | `fontSize`, `fontWeight` |

## Diferenças do React

**Contorno.** O React desenha um anel (`border`, `borderWidth`) em volta do badge, na cor da superfície, para separá-lo do ícone. O Badge do Material não tem borda.

**Posição.** O React desloca o badge 30% para fora do canto de cima; o Flutter usa a posição do Material, também no canto de cima, do lado do fim.

**Valor.** O `badgeValue` do React vira o `label`; sem `label`, o Badge é o ponto. O React mostra `99+` acima de 99 sozinho; no Flutter, use `Badge.count`, que corta no `maxCount`, ou passe o texto pronto.

**Sem par no Flutter.** O `disabled` não tem par; no React, ele também não muda o visual do Badge.

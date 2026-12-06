# Callout

O `GiroCallout` é o Callout do Giro: uma caixa de aviso no fluxo da página, com ícone, título, texto e botão de fechar opcionais. O Material não tem um par direto (o `MaterialBanner` fica no topo, preso ao `ScaffoldMessenger`), então o widget é do Giro.

## Tokens

Os valores vêm do `GiroCalloutSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
const GiroCallout(text: 'O pedido será enviado amanhã.')

GiroCallout(
  variant: GiroCalloutVariant.alert,
  icon: FluentIcons.warning_24_regular,
  title: 'Atenção',
  text: 'Confira os campos obrigatórios.',
  onDismiss: () => setState(() => _aviso = false),
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | `String` | — | O texto do aviso |
| `title` | `String?` | — | O título, acima do texto |
| `variant` | `GiroCalloutVariant` | `neutral` | `neutral`, `brand`, `success` ou `alert`: a cor do fundo |
| `icon` | `IconData?` | — | O ícone à esquerda (Fluent), na cor do texto |
| `onDismiss` | `VoidCallback?` | — | Com ele, aparece o botão de fechar |
| `backgroundColor` | `Color?` | — | Troca a cor do fundo da variante |
| `textColor` | `Color?` | — | Troca a cor do texto e do ícone |

Altura mínima `minHeight`, ou `minHeightWithTitle` com título; recuo `padding`, canto `radius`, ícone `iconSize` com `iconGap`, título e texto com `gap` entre eles.

## Notas

**Fechar.** O botão de fechar aparece quando há `onDismiss`.

**Cores próprias.** O `backgroundColor` e o `textColor` recebem a cor (`GiroColorScheme.of(context).surfaceBrandSubtle`, por exemplo).

**Anúncio.** O Callout é uma região viva: o leitor de tela anuncia todas as variantes da mesma forma.

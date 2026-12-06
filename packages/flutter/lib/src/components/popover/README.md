# Popover

O `GiroPopover` é o Popover do React no Flutter: uma caixa flutuante ao lado de um gatilho, com o fundo, o canto e a sombra do Giro. O `MenuAnchor` do Material é um menu (itens para escolher); para conteúdo livre, o widget é do Giro.

## Tokens

Os valores vêm do `GiroPopoverSpec` e a sombra é `GiroTokens.shadowOverlay`, a mesma do React (gerados de `packages/tokens/src`). As cores seguem o tema claro ou escuro e a marca do produto. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroPopover(
  side: GiroPosition.bottom,
  content: const Padding(
    padding: EdgeInsets.all(GiroTokens.spaceInsetMd),
    child: Text('Entrega prevista para amanhã.'),
  ),
  builder: (context, popover) => GiroButton.outlined(
    text: 'Detalhes',
    onPressed: popover.toggle,
  ),
)

// Aberto pelo app, com o gatilho só como âncora
final popover = GiroPopoverController();

GiroPopover(
  controller: popover,
  asAnchor: true,
  content: dica,
  builder: (context, _) => campo,
)
// popover.open(); popover.close();
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `builder` | `Widget Function(BuildContext, GiroPopoverController)` | — | O gatilho; chame `toggle`, `open` ou `close` (o `trigger` do React) |
| `content` | `Widget` | — | O conteúdo da caixa; o recuo fica com ele |
| `controller` | `GiroPopoverController?` | — | Abre e fecha de fora (o `open` do React) |
| `onOpenChanged` | `ValueChanged<bool>?` | — | Ao abrir e ao fechar (o `onOpenChange` do React) |
| `side` | `GiroPosition` | `left` | `top`, `right`, `bottom` ou `left` |
| `align` | `GiroPopoverAlign` | `start` | `start`, `center` ou `end` |
| `sideOffset` | `double` | `GiroTokens.spaceGapXs` (8 px) | Distância entre o gatilho e a caixa |
| `asAnchor` | `bool` | `false` | Abre e fecha só pelo controle, não fecha com um toque fora e não leva o foco |

Fecha com um toque fora e com Esc. Ao abrir, o foco vai para a caixa, como no React.

## Diferenças do React

**Espaço na tela.** O React troca de lado quando a caixa não cabe; o Flutter abre sempre no lado pedido.

**Seta.** O `showArrow` do React ainda não existe aqui.

**Foco ao fechar.** O React devolve o foco ao gatilho e aceita `onOpenAutoFocus` e `onCloseAutoFocus`; o Flutter devolve o foco ao que estava antes, sem esses ganchos.

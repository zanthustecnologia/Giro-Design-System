# ListItem

Tema do `ListTile` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter. O `CheckboxListTile`, o `SwitchListTile` e o `RadioListTile` também recebem o tema.

## Tokens e tema

Os valores vêm do `GiroListItemSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `list_item_theme.dart` (`giroListTileTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
ListTile(
  leading: const Icon(FluentIcons.box_24_regular),
  title: const Text('Pedido 1042'),
  subtitle: const Text('Entregue em 12/11'),
  onTap: abrirPedido,
)

// Desabilitado
const ListTile(title: Text('Pedido cancelado'), enabled: false)
```

Para o espaço entre itens, separe os itens com `SizedBox(height: GiroListItemSpec.spacing)`, por exemplo no `separatorBuilder` do `ListView.separated`.

## Visual

| Parte | Valor |
| --- | --- |
| Altura mínima | `height` |
| Recuo dos lados | `paddingInline` |
| Entre ícone e texto | `gap` |
| Canto | `radius` |
| Título e subtítulo | `titleFontSize` e `subtextFontSize`, peso `fontWeight` |
| Texto e ícone | `color`; desabilitado, `colorDisabled` |

## Notas

**Hover.** O tema do ListTile não tem cor de hover: o `ListTile` mostra o realce translúcido do Material. Para pintar o fundo de hover do Giro, passe `hoverColor: GiroListItemSpec.of(context).backgroundHover` ao `ListTile`.

**Sub-lista.** Use o `ExpansionTile`, que também recebe o tema, com o recuo `childrenIndent` nos filhos.

**Variantes.** Só texto é o `ListTile`; com ícone, o `ListTile` com `leading`; com checkbox, o `CheckboxListTile` (com `controlAffinity: ListTileControlAffinity.leading`). Desabilitado é `enabled: false`. A largura fica com o pai, num `SizedBox`.

# ListItem

Tema do `ListTile` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter. O `CheckboxListTile`, o `SwitchListTile` e o `RadioListTile` também recebem o tema.

## Tokens e tema

Os valores vêm do `GiroListItemSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `list_item_theme.dart` (`giroListTileTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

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

Para o espaço entre itens do React (`spacing`), separe os itens com `SizedBox(height: GiroListItemSpec.spacing)`, por exemplo no `separatorBuilder` do `ListView.separated`.

## Visual

| Parte | Valor |
| --- | --- |
| Altura mínima | `height` |
| Recuo dos lados | `paddingInline` |
| Entre ícone e texto | `gap` |
| Canto | `radius` |
| Título e subtítulo | `titleFontSize` e `subtextFontSize`, peso `fontWeight` |
| Texto e ícone | `color`; desabilitado, `colorDisabled` |

## Diferenças do React

**Hover.** O React pinta o fundo com `backgroundHover` no hover. O tema do ListTile não tem cor de hover: o Flutter mostra o realce translúcido do Material. Para o mesmo fundo, passe `hoverColor: GiroListItemSpec.of(context).backgroundHover` ao `ListTile`.

**Sub-lista.** O React abre filhos com o chevron. No Flutter, use o `ExpansionTile`, que também recebe o tema, com o recuo `childrenIndent` nos filhos.

**Variantes.** A `variant` do React vira o widget: `text` é o `ListTile`, `icon` é o `ListTile` com `leading` e `checkbox` é o `CheckboxListTile` (com `controlAffinity: ListTileControlAffinity.leading`). `text` e `subText` são `title` e `subtitle`; `checked` é o `value` do `CheckboxListTile`; `disabled` é `enabled: false`. A largura (`customWidth`) fica com o pai, num `SizedBox`.

**Sem par no Flutter.** `scale`.

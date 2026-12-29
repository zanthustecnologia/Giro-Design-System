# ListItem

Tema do `ListTile` do Material: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter. O `CheckboxListTile`, o `SwitchListTile` e o `RadioListTile` também recebem o tema. O item com filhos é o `GiroExpansionTile`, que abre e fecha a sub-lista com a seta do Giro; o `flutter_giro` não exporta o `ExpansionTile` nem o `ExpansionPanelList`.

## Tokens e tema

Os valores vêm do `GiroListItemSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `list_item_theme.dart` (`giroListTileTheme` e `giroExpansionTileTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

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

## Variantes

| Variante | Widget |
| --- | --- |
| Só texto | `ListTile` |
| Com ícone | `ListTile` com `leading` |
| Com checkbox | `CheckboxListTile`, com `controlAffinity: ListTileControlAffinity.leading` |
| Com switch | `SwitchListTile` |
| Com radio | `RadioListTile`, dentro de um `RadioGroup` |
| Com filhos | `GiroExpansionTile` |

Desabilitado é `enabled: false` em todas. A largura fica com o pai, num `SizedBox`.

```dart
SwitchListTile(
  title: const Text('Avisar por e-mail'),
  value: avisar,
  onChanged: (value) => setState(() => avisar = value),
)
```

## Com filhos

```dart
GiroExpansionTile(
  leading: const Icon(FluentIcons.folder_24_regular),
  title: const Text('Pedidos'),
  children: [
    ListTile(title: const Text('Abertos'), onTap: abrirAbertos),
    ListTile(title: const Text('Entregues'), onTap: abrirEntregues),
  ],
)
```

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `title` | `Widget` | — | O texto principal do item |
| `children` | `List<Widget>` | — | Os filhos, em geral `ListTile`, que aparecem quando o item abre |
| `subtitle` | `Widget?` | — | A segunda linha |
| `leading` | `Widget?` | — | O ícone à esquerda (`FluentIcons.*`) |
| `initiallyExpanded` | `bool` | `false` | Abre os filhos ao montar |
| `enabled` | `bool` | `true` | Com `false`, não abre nem fecha e fica esmaecido |
| `onExpansionChanged` | `ValueChanged<bool>?` | — | Chamada ao abrir (`true`) e ao fechar (`false`) |
| `controller` | `ExpansibleController?` | — | Abre e fecha pelo código (`expand()`, `collapse()`) |

Os filhos ficam recuados em `childrenIndent`. A seta gira ao abrir, no tempo dos tokens de movimento; com a redução de movimento do sistema ligada, o item abre sem animação.

## Visual

| Parte | Valor |
| --- | --- |
| Altura mínima | `height` |
| Recuo dos lados | `paddingInline` |
| Entre ícone e texto | `gap` |
| Canto | `radius` |
| Título e subtítulo | `titleFontSize` e `subtextFontSize`, peso `fontWeight` |
| Texto e ícone | `color`; desabilitado, `colorDisabled` |
| Recuo dos filhos | `childrenIndent` |

## Notas

**Hover.** O tema do ListTile não tem cor de hover: o `ListTile` mostra o realce translúcido do Material. Para pintar o fundo de hover do Giro, passe `hoverColor: GiroListItemSpec.of(context).backgroundHover` ao `ListTile`.

**Recuo do checkbox.** O tema tem um recuo só para todas as variantes. A caixa do checkbox já tem um espaço em volta; para o checkbox ficar no recuo do Giro, passe `contentPadding: const EdgeInsetsDirectional.only(start: GiroListItemSpec.checkboxPaddingStart, end: GiroListItemSpec.paddingInline)` ao `CheckboxListTile`.

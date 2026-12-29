# Menu

O `GiroMenu` é o Menu do Giro: uma lista de ações ligada a um botão. No Flutter, ele abre por padrão numa folha de baixo (`GiroBottomSheet`), com um título; com `anchored: true`, abre preso ao botão, como o `MenuAnchor`. O `applyGiroTheme` também dá o visual do Menu a todo `MenuAnchor` e `MenuBar` do app, para submenus e itens de seleção. O `flutter_giro` não exporta o `PopupMenuButton`.

## Tokens e tema

Os valores vêm do `GiroMenuSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/src/components/menu/menu_theme.dart` (`giroMenuStyle`, `giroMenuItemStyle` e `giroPopupMenuTheme`) e aplicado pelo `applyGiroTheme`; o `GiroMenu` (`giro_menu.dart`) usa os mesmos itens nas duas formas. A folha de baixo segue o `GiroBottomSheetSpec`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroMenu(
  title: 'Pedido 1234',
  items: [
    GiroMenuItem(label: 'Editar', icon: const Icon(FluentIcons.edit_16_regular), onPressed: editar),
    GiroMenuItem(label: 'Excluir', icon: const Icon(FluentIcons.delete_16_regular), onPressed: excluir),
  ],
  builder: (context, open) => GiroButton.outlined(text: 'Ações', onPressed: open),
)
```

## Props

`GiroMenu`:

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `items` | `List<GiroMenuItem>` | — | As ações, na ordem |
| `builder` | `Widget Function(BuildContext, VoidCallback open)` | — | O botão que abre o menu; recebe a função que abre |
| `title` | `String?` | — | O título da folha de baixo. Preso ao botão, não aparece |
| `anchored` | `bool` | `false` | Com `true`, abre preso ao botão em vez de na folha de baixo |

`GiroMenuItem`:

| Prop | Tipo | Descrição |
| --- | --- | --- |
| `label` | `String` | O texto da ação |
| `icon` | `Widget?` | O ícone à esquerda (`FluentIcons.*`) |
| `onPressed` | `VoidCallback?` | A ação. Sem ela, o item fica desabilitado |

O item fecha o menu e chama a ação, que pode abrir um diálogo ou navegar.

## Preso ao botão, com submenus

Para submenus (`SubmenuButton`) e itens que marcam (`CheckboxMenuButton`, `RadioMenuButton`), use o `MenuAnchor` direto. Ele sai com o mesmo visual:

```dart
MenuAnchor(
  crossAxisUnconstrained: false, // sem isto, a caixa ignora a largura mínima
  menuChildren: [
    MenuItemButton(
      leadingIcon: const Icon(FluentIcons.edit_16_regular),
      onPressed: () {},
      child: const Text('Editar'),
    ),
  ],
  builder: (context, controller, _) => GiroButton.outlined(
    text: 'Ações',
    onPressed: () => controller.isOpen ? controller.close() : controller.open(),
  ),
)
```

## O que o tema define

| Parte | Token |
| --- | --- |
| Caixa: fundo, borda e raio | `background`, `border`, `borderWidth` e `radius` |
| Espaço interno e largura mínima | `padding` e `minWidth` |
| Item: altura e espaço lateral | `itemHeight` e `itemPaddingInline` |
| Texto do item | `itemFontSize`, `itemFontWeight`, `itemColor` e `itemColorDisabled` |
| Ícone do item | `GiroTokens.sizeIconSm`, `itemIconColor` e `itemIconColorDisabled` |
| Hover, foco e pressionado | `itemBackgroundHover` |

## Notas

**Sombra.** O token é `shadow.overlay`. O Material não desenha um box-shadow nos menus, só a sombra da elevação: a elevação é a metade do desfoque do token, a que mais se aproxima dele.

**Espaço entre os itens.** O `MenuAnchor` empilha os itens sem espaço e não tem como mudar isso pelo tema.

**Largura mínima.** O `MenuAnchor` vem com `crossAxisUnconstrained: true`, que solta a largura da caixa e faz ela ignorar o `minWidth`. Passe `crossAxisUnconstrained: false` para a caixa ter a largura mínima do token. A densidade compacta do desktop e da web não reduz a caixa: o tema fixa `VisualDensity.standard`.

**Escolher um valor.** Lista para escolher um valor de formulário é o `GiroSelect`, não um menu.

**Folha ou preso ao botão.** No celular, a folha de baixo é o padrão: os itens ficam grandes para o dedo e o título diz do que é o menu. Preso ao botão (`anchored: true`) combina com janelas largas, perto do que o abriu.

**Montagem do `MenuAnchor`.** Os itens são os `menuChildren` (`MenuItemButton`, `SubmenuButton`). Item só com ícone é um `MenuItemButton` sem texto; item que marca, o `CheckboxMenuButton` ou o `RadioMenuButton`; a altura máxima vai em `style: MenuStyle(maximumSize: ...)`; para desabilitar, desabilite o gatilho.

# Menu

Tema dos menus do Material. Não há componente próprio: `MenuAnchor` e `MenuBar` saem com o visual do Menu do Giro pelo `applyGiroTheme`, com a API e o comportamento nativos do Flutter. O `flutter_giro` não exporta o `PopupMenuButton`: o menu é o `MenuAnchor`.

## Tokens e tema

Os valores vêm do `GiroMenuSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/src/components/menu/menu_theme.dart` (`giroMenuStyle`, `giroMenuItemStyle` e `giroPopupMenuTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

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

**Montagem.** Os itens são os `menuChildren` (`MenuItemButton`, `SubmenuButton`). Item só com ícone é um `MenuItemButton` sem texto; item que marca, o `CheckboxMenuButton` ou o `RadioMenuButton`; a altura máxima vai em `style: MenuStyle(maximumSize: ...)`; para desabilitar, desabilite o gatilho.

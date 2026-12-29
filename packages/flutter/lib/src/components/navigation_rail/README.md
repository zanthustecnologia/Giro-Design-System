# NavigationRail

A coluna de navegação à esquerda, para janelas largas como tablet e desktop: os mesmos destinos da `NavigationBar`, em pé. É o `NavigationRail` do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

Os valores vêm do `GiroNavigationRailSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `navigation_rail_theme.dart` (`giroNavigationRailTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Scaffold(
  body: Row(
    children: [
      NavigationRail(
        selectedIndex: atual,
        onDestinationSelected: (index) => setState(() => atual = index),
        destinations: const [
          NavigationRailDestination(
            icon: Icon(FluentIcons.home_24_regular),
            selectedIcon: Icon(FluentIcons.home_24_filled),
            label: Text('Início'),
          ),
          NavigationRailDestination(
            icon: Icon(FluentIcons.receipt_24_regular),
            selectedIcon: Icon(FluentIcons.receipt_24_filled),
            label: Text('Pedidos'),
          ),
        ],
      ),
      const VerticalDivider(width: 1),
      Expanded(child: secoes[atual]),
    ],
  ),
)
```

## Visual

| Parte | Valor |
| --- | --- |
| Largura do destino | `minWidth` (a coluna soma o recuo dos lados do Material) |
| Fundo | `background`, sem sombra |
| Indicador do escolhido | `indicatorBackground`, canto `indicatorRadius` |
| Ícone | `iconSize`; cor `iconColor`, escolhido `iconColorSelected` |
| Rótulo | `labelFontSize`, `labelFontWeight`; cor `labelColor`, escolhido `labelColorSelected` |

## Notas

**Quando usar.** Na janela estreita, use a `NavigationBar`; a partir de uma largura de tablet, troque pela coluna, com os mesmos destinos. O app decide a largura, pelo `MediaQuery.sizeOf(context).width`.

**Separação.** A coluna não desenha borda: separe do conteúdo com um `VerticalDivider(width: 1)`, que tem a cor de linha do Giro.

**Ícones e rótulos.** Fluent `_regular` no `icon` e `_filled` no `selectedIcon`; o rótulo aparece sempre.

**Topo e base.** O `leading` (acima dos destinos) recebe, por exemplo, a marca do app ou um `GiroButton`; o `trailing`, ações que não são destinos.

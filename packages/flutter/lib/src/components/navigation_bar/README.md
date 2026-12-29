# NavigationBar

A barra de baixo com as seções principais do app, de três a cinco destinos. É a `NavigationBar` do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

Os valores vêm do `GiroNavigationBarSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `navigation_bar_theme.dart` (`giroNavigationBarTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Scaffold(
  body: secoes[atual],
  bottomNavigationBar: NavigationBar(
    selectedIndex: atual,
    onDestinationSelected: (index) => setState(() => atual = index),
    destinations: const [
      NavigationDestination(
        icon: Icon(FluentIcons.home_24_regular),
        selectedIcon: Icon(FluentIcons.home_24_filled),
        label: 'Início',
      ),
      NavigationDestination(
        icon: Icon(FluentIcons.receipt_24_regular),
        selectedIcon: Icon(FluentIcons.receipt_24_filled),
        label: 'Pedidos',
      ),
      NavigationDestination(
        icon: Icon(FluentIcons.person_24_regular),
        selectedIcon: Icon(FluentIcons.person_24_filled),
        label: 'Conta',
      ),
    ],
  ),
)
```

## Visual

| Parte | Valor |
| --- | --- |
| Altura | `height` |
| Fundo | `background`, sem sombra |
| Indicador do escolhido | `indicatorBackground`, canto `indicatorRadius` |
| Ícone | `iconSize`; cor `iconColor`, escolhido `iconColorSelected`, desabilitado `iconColorDisabled` |
| Rótulo | `labelFontSize`, `labelFontWeight`; cor `labelColor`, escolhido `labelColorSelected`, desabilitado `labelColorDisabled` |

## Notas

**Ícones.** Use o Fluent `_regular` no `icon` e o `_filled` no `selectedIcon`: o destino escolhido fica cheio, além da cor da marca.

**Rótulos.** O rótulo aparece sempre, para o destino não depender só do ícone. O `labelBehavior` ainda troca isso numa barra.

**Quantidade.** De três a cinco destinos. Com mais, use o `NavigationDrawer` no `drawer` do `Scaffold`. Em janelas largas, troque a barra pelo `NavigationRail`.

**Contador.** Para um número sobre o ícone, envolva o ícone num `Badge`, que também tem o tema do Giro.

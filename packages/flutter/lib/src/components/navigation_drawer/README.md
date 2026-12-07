# NavigationDrawer

A gaveta lateral com todas as seções do app, para quando não cabem na barra de baixo. Abre pela esquerda, no `drawer` do `Scaffold`, pelo botão de menu do `AppBar`. É o `NavigationDrawer` do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

Os valores dos destinos e a largura vêm do `GiroNavigationDrawerSpec`, e a caixa (fundo, borda e véu) é a do Drawer do Giro (`GiroDrawerSpec`), gerados de `packages/tokens/src/components`. As cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `navigation_drawer_theme.dart` (`giroNavigationDrawerTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Scaffold(
  appBar: AppBar(title: const Text('Pedidos')),
  drawer: NavigationDrawer(
    selectedIndex: atual,
    onDestinationSelected: (index) {
      setState(() => atual = index);
      Navigator.pop(context);
    },
    children: const [
      NavigationDrawerDestination(
        icon: Icon(FluentIcons.home_24_regular),
        selectedIcon: Icon(FluentIcons.home_24_filled),
        label: Text('Início'),
      ),
      NavigationDrawerDestination(
        icon: Icon(FluentIcons.receipt_24_regular),
        selectedIcon: Icon(FluentIcons.receipt_24_filled),
        label: Text('Pedidos'),
      ),
    ],
  ),
  body: secoes[atual],
)
```

## Visual

| Parte | Valor |
| --- | --- |
| Caixa | a do Drawer do Giro: `GiroDrawerSpec.background`, `border` e o véu |
| Largura | `width`, menor que a do `GiroDrawer`: no celular, sobra uma faixa da página para tocar e fechar |
| Altura do destino | `itemHeight` |
| Indicador do escolhido | `indicatorBackground`, canto `indicatorRadius` |
| Ícone | `iconSize`; cor `iconColor`, escolhido `iconColorSelected`, desabilitado `iconColorDisabled` |
| Rótulo | `labelFontSize`, `labelFontWeight`; cor `labelColor`, escolhido `labelColorSelected`, desabilitado `labelColorDisabled` |

## Notas

**NavigationDrawer ou GiroDrawer.** O `NavigationDrawer` é o menu do app: destinos, um escolhido, abre pela esquerda. O `GiroDrawer` é um painel de conteúdo, com título, fechar e rodapé, como filtros ou detalhes, e abre pela direita (`endDrawer`). Os dois têm a mesma caixa; a gaveta do menu é mais estreita.

**Fechar ao escolher.** Feche a gaveta no `onDestinationSelected` (`Navigator.pop(context)`), depois de trocar a seção.

**Grupos.** Entre os destinos, um `Divider` separa grupos, e um `Padding` com um `Text` dá título a um grupo.

**Desabilitado.** `NavigationDrawerDestination(enabled: false)`.

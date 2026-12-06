# TabBar

Abas que dividem uma página em partes do mesmo assunto, como os períodos de um relatório. É a `TabBar` do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

Os valores vêm do `GiroTabBarSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `tab_bar_theme.dart` (`giroTabBarTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
DefaultTabController(
  length: 3,
  child: Scaffold(
    appBar: AppBar(
      title: const Text('Relatórios'),
      bottom: const TabBar(
        tabs: [Tab(text: 'Dia'), Tab(text: 'Semana'), Tab(text: 'Mês')],
      ),
    ),
    body: const TabBarView(children: [RelatorioDia(), RelatorioSemana(), RelatorioMes()]),
  ),
)
```

## Visual

| Parte | Valor |
| --- | --- |
| Altura da barra | `height` (a aba de texto do Material mais o traço) |
| Rótulo | `labelFontSize`, `labelFontWeight`; cor `labelColor`, escolhida `labelColorSelected` |
| Traço da aba escolhida | `indicatorColor`, espessura `indicatorWidth`, na largura da aba |
| Linha de baixo | `dividerColor`, espessura `dividerWidth` |
| Recuo do rótulo | `paddingInline` |
| Hover e foco; toque | `backgroundHover`; `backgroundPressed` |

## Notas

**Muitas abas.** Com mais abas do que cabem, passe `isScrollable: true` e `tabAlignment: TabAlignment.start`: as abas rolam de lado e começam à esquerda, alinhadas ao conteúdo (sem o `start`, o Material recua a primeira aba).

**Ícones.** A `Tab` aceita `icon` (`FluentIcons.*`) acima do texto. Prefira só o texto; ícone sem texto precisa de um nome acessível.

**Sem aba desabilitada.** A `TabBar` não tem aba desabilitada. Se uma parte não está disponível, tire a aba ou explique no conteúdo dela.

**Fora do AppBar.** No meio da página, use a `TabBar` com um `TabBarView` abaixo, os dois no mesmo `DefaultTabController`.

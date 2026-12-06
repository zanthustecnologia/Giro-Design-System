# Table

Tema do `DataTable` do Material, o par da tabela do React (TableV2). Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroTableSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `table_theme.dart` (`giroDataTableTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
ClipRRect(
  borderRadius: BorderRadius.circular(GiroTableSpec.radius),
  child: DataTable(
    columns: const [
      DataColumn(label: Text('Produto')),
      DataColumn(label: Text('Estoque'), numeric: true),
    ],
    rows: [
      for (final p in produtos)
        DataRow(cells: [DataCell(Text(p.nome)), DataCell(Text('${p.estoque}'))]),
    ],
  ),
)
```

Tabela larga: envolva em `SingleChildScrollView(scrollDirection: Axis.horizontal, child: ...)`, como a rolagem horizontal do React.

## O que o tema dá

| Parte | Tokens |
| --- | --- |
| Moldura | fundo `background`, borda `border` com `borderWidth`, canto `radius` |
| Cabeçalho | fundo `headBackground`, altura `headHeight`, texto `fontSize` com `headFontWeight` |
| Linhas | altura mínima `rowHeight` (cresce com o conteúdo), texto `fontSize` na cor `color`, fundo `rowBackgroundHover` no hover |
| Células | recuo `cellPaddingInline` nas bordas e entre colunas |

## Diferenças do React

**Canto do cabeçalho.** O DataTable não recorta o conteúdo no canto arredondado, e o fundo do cabeçalho passaria por cima da curva. Envolva a tabela num `ClipRRect` com `GiroTableSpec.radius`, como no exemplo.

**Linha entre as linhas.** O DataTable desenha a linha na cor do divisor do tema (`borderSubtle`); o React usa `border`.

**Ordenação.** O DataTable mostra a seta do Material na coluna ordenada (`onSort` e `sortColumnIndex`), e a cor do cabeçalho não muda no hover. O React usa os ícones Fluent e `sortColorHover`.

**Partes do TableV2.** Cabeçalho com título e filtros, paginação, ações em massa e estado vazio não estão no DataTable. Monte com os widgets do Giro (`GiroSearch`, `GiroSelect`, `GiroButton`) e os valores do `GiroTableSpec` (`header*`, `pagination*`, `bulk*`, `empty*`). O `PaginatedDataTable` do Material também recebe este tema.

**Seleção.** A `rowSelection` do React é o `onSelectChanged` de cada `DataRow`; uma linha sem ele não pode ser escolhida (o `rowSelection.disabled`). O `enableSorting` é o `onSort` da coluna com o `sortColumnIndex`.

**Sem par no Flutter.** O carregando (`loading`) e o `disableSelectAll`: o DataTable sempre mostra o checkbox de todas no cabeçalho.

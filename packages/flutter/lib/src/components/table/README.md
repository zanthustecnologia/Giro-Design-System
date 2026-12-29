# Table

Tema do `DataTable` do Material: a Table do Giro. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroTableSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `table_theme.dart` (`giroDataTableTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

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

Tabela larga: envolva em `SingleChildScrollView(scrollDirection: Axis.horizontal, child: ...)`.

## O que o tema dá

| Parte | Tokens |
| --- | --- |
| Moldura | fundo `background`, borda `border` com `borderWidth`, canto `radius` |
| Cabeçalho | fundo `headBackground`, altura `headHeight`, texto `fontSize` com `headFontWeight` |
| Linhas | altura mínima `rowHeight` (cresce com o conteúdo), texto `fontSize` na cor `color`, fundo `rowBackgroundHover` no hover |
| Células | recuo `cellPaddingInline` nas bordas e entre colunas |

## Paginação

O `GiroTablePagination` põe embaixo da tabela o rodapé do TableV2 do React: "Itens por página", "1 de 5" e os botões de anterior e próxima. A paginação é controlada: o app guarda a página (a partir de 1) e os itens por página, e passa na `table` só as linhas da página. O rodapé fica colado na tabela, com a mesma borda, e já recorta o canto de cima: não precisa do `ClipRRect`.

```dart
GiroTablePagination(
  totalItems: produtos.length,
  page: pagina,
  pageSize: porPagina,
  onPageChange: (p) => setState(() => pagina = p),
  onPageSizeChange: (n) => setState(() {
    porPagina = n;
    pagina = 1;
  }),
  table: DataTable(
    columns: const [DataColumn(label: Text('Produto'))],
    rows: [
      for (final p in produtos.skip((pagina - 1) * porPagina).take(porPagina))
        DataRow(cells: [DataCell(Text(p.nome))]),
    ],
  ),
)
```

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `table` | `Widget` | obrigatório | A tabela da página atual, em geral um `DataTable` |
| `totalItems` | `int` | obrigatório | Total de itens, de todas as páginas |
| `page` | `int` | obrigatório | Página atual, a partir de 1 |
| `pageSize` | `int` | obrigatório | Itens por página |
| `onPageChange` | `ValueChanged<int>` | obrigatório | Nova página, nos botões de anterior e próxima |
| `onPageSizeChange` | `ValueChanged<int>?` | `null` | Novo número de itens por página; sem ele, o seletor não aparece |
| `pageSizeOptions` | `List<int>` | `[10, 25, 50, 100]` | As opções do seletor |

Visual: fundo `paginationBackground`, altura `paginationHeight`, texto `paginationFontSize`; seletor com fundo `paginationSelectBackground`; botões com hover `paginationButtonBackgroundHover` e desabilitados em `paginationButtonColorDisabled`. O `PaginatedDataTable` do Material fica oculto: desenha ícones fixos do Material e o rodapé dele não é o do Giro.

## Notas

**Canto do cabeçalho.** O DataTable não recorta o conteúdo no canto arredondado, e o fundo do cabeçalho passaria por cima da curva. Envolva a tabela num `ClipRRect` com `GiroTableSpec.radius`, como no exemplo.

**Linha entre as linhas.** O DataTable desenha a linha na cor do divisor do tema (`borderSubtle`).

**Ordenação.** O DataTable mostra a seta do Material na coluna ordenada (`onSort` e `sortColumnIndex`), e a cor do cabeçalho não muda no hover.

**Cabeçalho, ações em massa e estado vazio.** Não estão no DataTable. Monte com os widgets do Giro (`GiroSearch`, `GiroSelect`, `GiroButton`) e os valores do `GiroTableSpec` (`header*`, `bulk*`, `empty*`).

**Seleção.** Uma `DataRow` com `onSelectChanged` pode ser escolhida; sem ele, não. Ordenar é o `onSort` da coluna com o `sortColumnIndex`. O DataTable sempre mostra o checkbox de todas no cabeçalho.

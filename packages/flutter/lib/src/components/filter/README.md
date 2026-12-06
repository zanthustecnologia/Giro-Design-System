# Filter

O `GiroFilter` é o Filter do React no Flutter: um botão que abre a escolha do filtro. A lista (um ou vários itens) abre num bottom sheet, a data no `showDatePicker` e o modo combinado num bottom sheet com o conteúdo do app.

## Tokens

Os valores vêm do `GiroFilterSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React); o botão usa o estilo do `GiroButton`, o título o do Drawer e o badge o tema do Badge. As cores seguem o tema claro ou escuro e a marca do produto. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
// Vários itens
GiroFilter(
  text: 'Categoria',
  items: const [
    GiroFilterItem(id: 'bebidas', text: 'Bebidas'),
    GiroFilterItem(id: 'mercearia', text: 'Mercearia'),
  ],
  selectedIds: _categorias,
  onApply: (ids) => setState(() => _categorias = ids),
)

// Um item
GiroFilter(
  text: 'Situação',
  type: GiroFilterType.single,
  items: situacoes,
  selectedIds: _situacao,
  onApply: (ids) => setState(() => _situacao = ids),
)

// Data
GiroFilter(
  text: 'Data',
  type: GiroFilterType.calendar,
  selectedDate: _data,
  onDateSelect: (d) => setState(() => _data = d),
  onClearDate: () => setState(() => _data = null),
)

// Vários filtros juntos
GiroFilter.combined(
  appliedCount: _total,
  onApply: aplicar,
  onClear: limpar,
  child: Column(children: [filtroDePreco, filtroDeEstoque]),
)
```

## Props

**`GiroFilter`**

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | `String` | — | O texto do botão (`buttonText` no React) |
| `type` | `GiroFilterType` | `multiple` | `single`, `multiple` ou `calendar` |
| `items` | `List<GiroFilterItem>` | `[]` | Os itens: `id`, `text`, `icon` e `disabled` |
| `selectedIds` | `List<String>` | `[]` | Os escolhidos; o botão mostra o primeiro e "+N" |
| `onApply` | `ValueChanged<List<String>>?` | — | No "Aplicar" e no "Limpar" (`onApplyFilter` no React) |
| `enableSearch` | `bool` | `false` | Mostra a busca; com mais de 4 itens, ela aparece sempre |
| `placeholder` | `String` | "Selecionar..." | Texto da busca vazia |
| `title` | `String?` | — | Título do bottom sheet; sem ele, o `text` |
| `icon` | `IconData?` | — | Ícone antes do texto do botão |
| `variant` | `GiroButtonVariant` | `outlined` | Estilo do botão |
| `selectedDate`, `onDateSelect`, `onClearDate` | | — | A data escolhida, ao escolher e ao limpar |
| `minDate`, `maxDate` | `DateTime?` | — | Limites da data |
| `onOpen`, `onClose` | `VoidCallback?` | — | Ao abrir e ao fechar |
| `enabled` | `bool` | `true` | Com `false`, o botão não abre |

**`GiroFilter.combined`**

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `child` | `Widget` | — | Os filtros do app (`children` no React) |
| `text`, `title` | `String` | "Filtrar" | O texto do botão e o título do bottom sheet |
| `appliedCount` | `int` | `0` | Número no badge do botão (`appliedFilterCount` no React) |
| `onApply`, `onClear` | `VoidCallback?` | — | "Aplicar" (fecha) e "Limpar" |
| `headerContent` | `Widget?` | — | Algo ao lado do título (`drawerHeaderContent` no React) |
| `icon`, `variant`, `onOpen`, `onClose`, `enabled` | | | Como no `GiroFilter` |

Na lista, a escolha só vale no "Aplicar"; fechar sem aplicar descarta. "Limpar" aplica a lista vazia sem fechar, como no React. O bottom sheet acompanha o conteúdo até `sheetMaxHeight` da altura da janela e rola dali em diante. Item com altura `itemHeight`; o escolhido fica na cor `itemColorSelected`.

## Diferenças do React

**Onde abre.** O React abre a lista num Popover e o modo combinado num Drawer; o Flutter abre os dois num bottom sheet, com título e botão de fechar.

**Data.** O React mostra o calendário dentro da caixa; o Flutter abre o `showDatePicker`, com o tema do Giro. Como o diálogo não tem "Limpar", o botão ganha ao lado um "x" que chama o `onClearDate`.

**Largura do painel.** O `drawerWidth` do React não existe: o bottom sheet ocupa a largura da janela.

**Posição.** O `side` e o `align` do React não existem: o bottom sheet sempre sobe da base.

**Idioma.** O `locale` do React não existe: o calendário segue o `Localizations` do app.

**Subtexto.** O `subText` do item não é mostrado no React; o `GiroFilterItem` não o tem.

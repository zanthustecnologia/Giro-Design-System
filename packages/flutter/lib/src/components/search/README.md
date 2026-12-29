# Search

O `GiroSearch` é o Search do Giro: um `SearchBar` com o ícone de busca, o botão de limpar e o modo de busca. O `applyGiroTheme` também dá o tema do Giro a todo `SearchBar` do app (por exemplo, o do `SearchAnchor`), com a mesma caixa.

## Tokens e tema

Os valores vêm do `GiroSearchSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. A caixa é o tema do SearchBar, montado em `search_theme.dart` (`giroSearchBarTheme`) e aplicado pelo `applyGiroTheme`; o ícone, o limpar e o modo de busca são o `giro_search.dart`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroSearch(
  placeholder: 'Buscar pedido',
  onSearch: filtrar,
)

// Busca só no Enter
GiroSearch(
  placeholder: 'Buscar cliente',
  searchMode: GiroSearchMode.onEnter,
  onSearch: buscarCliente,
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `placeholder` | `String?` | — | Texto de ajuda dentro do campo |
| `onSearch` | `ValueChanged<String>?` | — | A busca, conforme o `searchMode` |
| `searchMode` | `GiroSearchMode` | `instant` | `instant` (a cada letra) ou `onEnter` |
| `onChanged` | `ValueChanged<String>?` | — | A cada mudança do texto |
| `onClear` | `VoidCallback?` | — | Ao limpar pelo botão |
| `controller` | `TextEditingController?` | — | O texto do campo |
| `focusNode` | `FocusNode?` | — | O foco do campo |
| `enabled` | `bool` | `true` | Com `false`, desabilitado |

## Notas

**Desabilitado.** Além das cores de desabilitado do Giro, o SearchBar do Material deixa o campo mais claro (opacidade de 38%).

**Teclado.** O teclado é o do sistema.

**Escala.** O tamanho segue o `textScaler` do sistema.

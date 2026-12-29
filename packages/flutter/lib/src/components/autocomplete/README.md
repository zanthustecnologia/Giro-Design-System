# Autocomplete

Campo de texto que sugere opções enquanto a pessoa digita, como cidades, clientes ou produtos. O `GiroAutocomplete` é o `GiroTextField` com a lista de sugestões embaixo, na superfície do Menu do Giro. Substitui o `Autocomplete` do Material, que o `flutter_giro` não exporta. Só existe no Flutter.

## Tokens e tema

O campo é o `GiroTextField` (`GiroTextFieldSpec`). A lista usa a superfície e os itens do Menu (`GiroMenuSpec`: fundo, borda, canto, altura e texto do item, fundo de hover) e a sombra `shadow.overlay`. A altura máxima da lista e o espaço até o campo vêm do `GiroAutocompleteSpec`. Todos são gerados de `packages/tokens/src/components`; para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroAutocomplete<String>(
  label: 'Cidade',
  hintText: 'Digite para buscar',
  optionsBuilder: (value) {
    final busca = value.text.trim().toLowerCase();
    if (busca.isEmpty) return const [];
    return cidades.where((cidade) => cidade.toLowerCase().contains(busca));
  },
  onSelected: (cidade) => setState(() => escolhida = cidade),
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `optionsBuilder` | `AutocompleteOptionsBuilder<T>` | obrigatório | As sugestões para o texto digitado; vazio, a lista não abre |
| `displayStringForOption` | `AutocompleteOptionToString<T>` | `toString()` | O texto da opção, na lista e no campo depois de escolhida |
| `onSelected` | `AutocompleteOnSelected<T>?` | `null` | A opção escolhida, no toque ou no Enter |
| `controller` | `TextEditingController?` | `null` | O texto do campo, para o app ler ou mudar |
| `label`, `hintText`, `helperText`, `errorText`, `required`, `enabled`, `suffixIcon` | | | Os mesmos do `GiroTextField` |
| `validator`, `onSaved` | | `null` | Dentro de um `Form`, como no `GiroTextField` |

## Visual

| Parte | Valor |
| --- | --- |
| Campo | o `GiroTextField` |
| Lista | fundo `GiroMenuSpec.background`, borda `border` com `borderWidth`, canto `radius`, sombra `shadow.overlay`; a `GiroAutocompleteSpec.offset` do campo, até `listMaxHeight` com rolagem |
| Sugestão | altura `GiroMenuSpec.itemHeight`, recuo `padding`, texto `itemFontSize` na cor `itemColor` |
| Sugestão marcada (setas) e hover | fundo `itemBackgroundHover` |

## Notas

**Teclado.** As setas andam pelas sugestões (Page Up e Page Down saltam), o Enter escolhe a marcada e o Esc fecha a lista. O Tab segue para o próximo campo.

**Autocomplete ou Select.** Use o `GiroAutocomplete` quando a lista é grande ou vem de uma busca e a pessoa sabe o que procura. Para escolher entre poucas opções fixas, use o `GiroSelect`, que mostra todas.

**Opções de um objeto.** Com `T` sendo uma classe (um cliente, por exemplo), passe o `displayStringForOption` com o texto a mostrar.

**Busca no servidor.** O `optionsBuilder` pode devolver um `Future`: a lista abre quando ele termina.

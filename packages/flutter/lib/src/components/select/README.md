# GiroSelect

O Select do Giro: um campo que abre a lista de opções numa folha de baixo (`showModalBottomSheet`). Escolha única ou várias, com três aparências de item.

## Tokens e tema

Os valores vêm do `GiroSelectSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O campo usa o tema dos campos, montado em `lib/src/giro_field.dart` (`giroInputDecorationTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroSelect<String>(
  label: 'Estado',
  hintText: 'Escolha um estado',
  items: const [
    GiroSelectItem(value: 'sp', label: 'São Paulo'),
    GiroSelectItem(value: 'rj', label: 'Rio de Janeiro'),
    GiroSelectItem(value: 'mg', label: 'Minas Gerais'),
  ],
  onSelected: (valores) => setState(() => _estado = valores.firstOrNull),
)
```

## Props

### GiroSelect\<T\>

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `items` | `List<GiroSelectItem<T>>` | obrigatório | As opções. |
| `variant` | `GiroSelectVariant` | `text` | Aparência dos itens na folha. |
| `label` | `String?` | `null` | Rótulo acima do campo. Dá nome ao campo para o leitor de tela. |
| `hintText` | `String?` | `null` | Texto do campo sem escolha. |
| `helperText` | `String?` | `null` | Ajuda abaixo do campo, quando não há erro. |
| `errorText` | `String?` | `null` | Erro abaixo do campo. Pinta a borda de erro. |
| `required` | `bool` | `false` | Asterisco no rótulo; o campo se anuncia obrigatório. |
| `enabled` | `bool` | `true` | Sem `enabled`, o campo não abre a folha. |
| `selections` | `List<T>` | `const []` | Valores escolhidos. Como o `value` do React: iniciam o campo e acompanham o pai (outra lista troca a escolha; lista vazia limpa). |
| `onSelected` | `ValueChanged<List<T>>?` | `null` | Chamado a cada mudança, com a lista inteira de valores. |
| `width` | `double?` | `null` | Largura fixa. Sem ela, o campo ocupa a largura do pai. |

### GiroSelectVariant

| Valor | Item |
| --- | --- |
| `text` | Só texto. Escolha única. |
| `icon` | Ícone à esquerda e texto. Escolha única. |
| `checkbox` | Checkbox à esquerda e texto. Várias escolhas; a folha fica aberta. |

### GiroSelectItem\<T\>

| Prop | Tipo | Descrição |
| --- | --- | --- |
| `value` | `T` | Valor que identifica o item (obrigatório). |
| `label` | `String` | Texto do item (obrigatório). |
| `subTitle` | `String?` | Segunda linha, abaixo do texto. Vale nas três variantes. |
| `icon` | `Widget?` | Ícone Fluent (`FluentIcons.*`). Só na variante `icon`. |

## Comportamento

**Campo.** Mostra o texto do item escolhido; na variante `checkbox`, os textos escolhidos separados por vírgula, cortados com reticências se não couberem. A seta aponta para cima com a folha aberta. A borda fica a de foco com a folha aberta e a de erro com `errorText`.

**Folha.** Abre com a alça de arrastar. Nas variantes `text` e `icon`, fecha ao escolher. Na `checkbox`, fica aberta para várias escolhas e fecha ao arrastar para baixo ou tocar fora. Cada item tem no mínimo `GiroSelectSpec.height`, separado do próximo por `itemSpacing`; o escolhido tem o fundo `itemBackgroundHover`. A folha sobe com o teclado virtual.

## Acessibilidade

O campo usa a moldura comum dos campos (`GiroFieldFrame`, em `lib/src/giro_field.dart`), com as regras do React:

- o leitor de tela anuncia um botão, com o rótulo como nome, a escolha atual como valor (ou o `hintText`, sem escolha) e a ajuda como descrição;
- `required` marca o campo como obrigatório, e `errorText` o marca como inválido;
- o erro é anunciado quando aparece (como o `aria-live` do React).

Testes em `test/giro_field_test.dart`.

## Exemplos

```dart
// Ícone e segunda linha
GiroSelect<String>(
  variant: GiroSelectVariant.icon,
  label: 'Loja',
  items: [
    GiroSelectItem(
      value: 'centro',
      label: 'Centro',
      subTitle: 'Rua Direita, 100',
      icon: const Icon(FluentIcons.location_16_regular),
    ),
  ],
)

// Várias escolhas
GiroSelect<String>(
  variant: GiroSelectVariant.checkbox,
  label: 'Categorias',
  items: const [
    GiroSelectItem(value: 'bebidas', label: 'Bebidas'),
    GiroSelectItem(value: 'mercearia', label: 'Mercearia'),
  ],
  onSelected: (valores) => print(valores), // ['bebidas', 'mercearia']
)

// Controlado pelo pai, com erro
GiroSelect<String>(
  label: 'Estado',
  required: true,
  selections: _estado == null ? const [] : [_estado!],
  errorText: _estado == null ? 'Escolha um estado.' : null,
  items: estados,
  onSelected: (valores) => setState(() => _estado = valores.firstOrNull),
)
```

## Diferenças do React

**Nomes.** `placeholder` é `hintText`; `error` e `errorMessage` são um só `errorText`; `value` é `selections`; `disabled` é `enabled: false`. O `maxWidth` do React vira `width`, uma largura fixa.

**Vários.** O React tem `multiple`; no Flutter, a variante `checkbox` é a escolha de vários.

**Sem par no Flutter.** A busca na lista (`search`), o `scale`, a dica no rótulo (`tooltipText`, `tooltipSide`, `tooltipAlign`), a lista que carrega aos poucos (`enableInfiniteScroll`, `onScrollEnd`, `hasMore`, `isLoadingMore`) e a busca no servidor (`enableApiSearch`, `onApiSearch`, `isSearching`).

## Decisões

**Folha de baixo, e não `DropdownButton`.** O `DropdownButton` cobre o campo, é difícil de estilizar e se comporta mal em tela pequena. A folha de baixo é o padrão em celular e deixa o layout e a animação com o Giro.

**Um widget com variante.** Como o Select do React (`SelectVariant`): sempre `GiroSelect`, com `variant:`, em vez de um widget por aparência.

**Checkbox sem toque próprio.** O item inteiro recebe o toque; o checkbox fica dentro de um `IgnorePointer` e só mostra o estado. Sem isso, o checkbox ficaria com o toque e o efeito de toque do item não apareceria.

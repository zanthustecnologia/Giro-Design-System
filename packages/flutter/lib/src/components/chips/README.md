# Chips

Tema dos chips do Material: `Chip`, `InputChip`, `ChoiceChip`, `FilterChip` e `ActionChip`. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro aos widgets, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroChipsSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `chips_theme.dart` (`giroChipsTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
const Chip(label: Text('Novo'))

InputChip(
  label: const Text('Filtro'),
  deleteIcon: const Icon(FluentIcons.dismiss_circle_16_regular),
  onDeleted: () {},
)
```

## Variantes

O tema tem um fundo só (`backgroundColor`) e um fundo de escolhido (`selectedColor`). O tema aplica o `neutral` no fundo e o `brand` nos chips escolhidos. Para `success` e `alert`, passe o fundo no chip:

| Variante do React | Fundo |
| --- | --- |
| `neutral` | `backgroundDefault` (do tema) |
| `brand` | `backgroundBrand` (do tema, no chip escolhido) |
| `success` | `GiroChipsSpec.of(context).backgroundSuccess` |
| `alert` | `GiroChipsSpec.of(context).backgroundAlert` |

```dart
Chip(
  label: const Text('Ativo'),
  backgroundColor: GiroChipsSpec.of(context).backgroundSuccess,
)
```

## Ícone de remover

O tema não alcança o ícone de remover: o Material mostra o `Icons.cancel` em todo chip com `onDeleted`. Passe o ícone do Giro no chip:

```dart
deleteIcon: const Icon(FluentIcons.dismiss_circle_16_regular),
```

É o mesmo ícone do Chips do React. A lista dos widgets com ícone que o tema não troca está em [`lib/src/theme/README.md`](../../theme/README.md#ícones).

## Diferenças do React

**Variante e cores.** O `variant` e o `backgroundColor` do React viram o `backgroundColor` do chip (veja Variantes); o `textColor` vira a cor do `labelStyle` e dos ícones.

**Ícones.** O `leftIcon` é o `avatar`. O `rightIcon` do React aceita qualquer ícone; no Flutter, o ícone da direita é o de remover (`deleteIcon` com `onDeleted`).

**Desabilitado.** O `disabled` do React existe no `InputChip` (`isEnabled: false`) e nos chips de escolha (`onSelected: null`); o `Chip` simples não tem estado desabilitado.

**Sem par no Flutter.** A `scale` (1, 1,5 ou 2) não existe no Flutter.

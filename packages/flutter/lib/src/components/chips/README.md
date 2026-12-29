# Chips

Tema dos chips do Material: `Chip`, `InputChip`, `ChoiceChip`, `FilterChip` e `ActionChip`. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro aos widgets, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroChipsSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `chips_theme.dart` (`giroChipsTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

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

| Variante | Fundo |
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

## Selecionável

Para escolher uma opção entre poucas, use o `ChoiceChip`; para ligar e desligar um filtro, o `FilterChip`. Escolhido, o chip tem o fundo `backgroundBrand` e o sinal de marcado.

```dart
Wrap(
  spacing: GiroTokens.spaceGapSm,
  children: [
    for (final periodo in ['Hoje', 'Semana', 'Mês'])
      ChoiceChip(
        label: Text(periodo),
        selected: escolhido == periodo,
        onSelected: (_) => setState(() => escolhido = periodo),
      ),
  ],
)

FilterChip(
  label: const Text('Só com estoque'),
  selected: comEstoque,
  onSelected: (value) => setState(() => comEstoque = value),
)
```

Com `onSelected: null`, o chip fica desabilitado. O leitor de tela anuncia o chip como botão, selecionado ou não.

## Ícone de remover

O tema não alcança o ícone de remover: o Material mostra o `Icons.cancel` em todo chip com `onDeleted`. Passe o ícone do Giro no chip:

```dart
deleteIcon: const Icon(FluentIcons.dismiss_circle_16_regular),
```

A lista dos widgets com ícone que o tema não troca está em [`lib/src/theme/README.md`](../../theme/README.md#ícones).

## Notas

**Cores.** O fundo de cada variante vai no `backgroundColor` do chip (veja Variantes); a cor do texto, no `labelStyle` e na cor dos ícones.

**Ícones.** O ícone da esquerda é o `avatar`. O da direita é o de remover (`deleteIcon` com `onDeleted`).

**Desabilitado.** O `InputChip` desabilita com `isEnabled: false`, e os chips de escolha com `onSelected: null`; o `Chip` simples não tem estado desabilitado.

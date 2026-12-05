# Chips

## Visao geral

Este diretorio contem o tema do componente Chip do Giro no Flutter. Nenhum wrapper customizado foi criado. A identidade visual do design system e aplicada exclusivamente via `ChipThemeData` dentro de `applyGiroTheme()`, preservando 100% da API e do comportamento nativo dos widgets de chip do Flutter Material 3.

O tema vale para os widgets nativos do Material: `Chip`, `InputChip`, `ChoiceChip`, `FilterChip` e `ActionChip`.

---

## Tokens e tema

Os valores vêm do `GiroChipsSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/components/chips/chips_theme.dart` (`giroChipsTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Variantes semanticas

O `ChipThemeData` define um unico `backgroundColor` e um unico `selectedColor`. As variantes semanticas `neutral`, `brand`, `success` e `alert` do design system nao podem ser configuradas globalmente no tema.

Cada variante tem o fundo dela no `GiroChipsSpec`, que segue o tema e a marca:

```
neutral -> backgroundDefault
brand   -> backgroundBrand
success -> backgroundSuccess
alert   -> backgroundAlert
```

O tema aplica o `neutral` (`backgroundColor`) e o `brand` (`selectedColor`, nos chips selecionados). Para `success` e `alert`, passe o fundo no próprio chip:

```dart
Chip(
  label: const Text('Ativo'),
  backgroundColor: GiroChipsSpec.of(context).backgroundSuccess,
)
```

---

## Limitacao do deleteIcon

O `ChipThemeData` do Flutter nao possui uma propriedade `deleteIcon` global. Todo widget que usa `onDeleted` exibira por padrao o icone `Icons.cancel` do Material, que nao faz parte da biblioteca de icones do design system.

Para manter a consistencia visual, qualquer chip com `onDeleted` deve declarar explicitamente:

```dart
deleteIcon: const Icon(FluentIcons.dismiss_16_regular),
```

Esta e uma limitacao do Flutter que nao pode ser contornada via tema.

---

## Widgetbook

**Localizacao:** `apps/widgetbook-flutter/lib/stories/chips/chips_story.dart`

**Dependencias da story:** `flutter_giro`, `fluentui_system_icons`, `widgetbook`

**Use cases disponiveis:**

`Default` - playground principal com knobs para label, variant (neutral/brand/success/alert), disabled, left icon e right icon. Demonstra a aplicacao manual de cores por variante no ponto de uso.

`Chip` - widget nativo com deleteIcon FluentUI.

`InputChip` - widget nativo com avatar FluentUI (`person_16_regular`) e deleteIcon FluentUI (`dismiss_16_regular`).

`ChoiceChip` - widget nativo com estado gerenciado por `_ChoiceChipState` (StatefulWidget local). Demonstra selecao exclusiva entre 3 opcoes.

`FilterChip` - widget nativo com estado gerenciado por `_FilterChipState` (StatefulWidget local). Demonstra selecao toggle.

`ActionChip` - widget nativo com avatar FluentUI (`add_16_regular`).

`All Variants` - todos os cinco tipos de chip lado a lado sem knobs, para validacao visual rapida do tema.

`Todas as variantes` - as quatro variantes semanticas do design system (neutral, brand, success, alert) e o estado disabled, demonstrando o uso de `backgroundColor` no ponto de instancia.

`Com icones` - tres chips demonstrando as combinacoes de avatar e deleteIcon com icones FluentUI.

---

# Dialog

O `GiroDialog` é o Dialog do React: título, descrição e as ações, com a largura do Giro. É um componente próprio porque o `AlertDialog` do Material não expressa as regras do Giro: largura fixa (`width` e `widthCompact`), espaço fixo entre título, descrição e ações, e os botões certos para cada ação (secundária `GiroButton.outlined`, primária `GiroButton.filled`).

Para o que foge desse padrão, use o `AlertDialog` ou o `SimpleDialog` do Material: o `applyGiroTheme` aplica neles o mesmo tema.

## Tokens e tema

Os valores vêm do `GiroDialogSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `dialog_theme.dart` (`giroDialogTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
showGiroDialog(
  context: context,
  title: 'Excluir item?',
  bodyContent: 'Esta ação não pode ser desfeita.',
  textPrimaryAction: 'Excluir',
  textSecondaryAction: 'Cancelar',
  onPrimaryAction: excluir,
);
```

Sem `onPrimaryAction` ou `onSecondaryAction`, o botão só fecha o diálogo.

## Regras do React

- A ação secundária só aparece com `textSecondaryAction` preenchido (sem ser só espaços). A primária aparece sempre.
- **Largura.** `width` e `widthCompact` são a largura do conteúdo: o espaço interno e a borda ficam por fora (400 + 2 × 24 + 2 × 1 = 450 px; no compacto, 362 px). O `GiroDialog` não usa a margem lateral do Material, que apertaria o compacto num celular.
- **Entrelinha da descrição.** 1,3, como no SCSS do React. A escala de entrelinha dos tokens é em px e não tem esse valor.

## Diferenças do React

**Abrir.** O React mostra com `show`; o Flutter, com `showGiroDialog`, que devolve um `Future` e fecha com o `Navigator`.

**Corpo.** O `bodyContent` do React aceita qualquer conteúdo; o do Flutter é texto. Para conteúdo livre, use o `AlertDialog` do Material, que sai com o mesmo tema.

**Desabilitado.** O `disabled` do React não tem par.

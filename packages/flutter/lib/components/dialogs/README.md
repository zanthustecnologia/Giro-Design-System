# Dialog

## Visao geral

Este diretorio contem a implementacao do `GiroDialog` para o Giro Design System no
Flutter, alinhado ao componente `Dialog` do React (baseado em Radix UI `AlertDialog`).
Diferente de Chip (sem wrapper) e semelhante a Button/Select, o Dialog precisa de um
wrapper porque a API nativa do Flutter (`AlertDialog`/`Dialog`) nao expressa sozinha
as regras do Design System: largura responsiva (`GiroDialogSpec.width` e `widthCompact`), gap fixo entre
titulo/descricao/acoes e o mapeamento automatico de botoes (secundaria = outlined,
primaria = filled).

Para casos que fogem do padrao, use o `AlertDialog` ou o `SimpleDialog` do Material: o
`applyGiroTheme` aplica neles o mesmo tema (`giroDialogTheme`).

---

## Tokens e tema

Os valores vêm do `GiroDialogSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/components/dialogs/dialog_theme.dart` (`giroDialogTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

**Largura.** Como no React, `width` e `widthCompact` são a largura do conteúdo: o espaço interno e a borda ficam por fora (400 + 2 × 24 + 2 × 1 = 450 px; no compacto, 362 px). O `GiroDialog` não usa a margem lateral do Material, que apertaria o compacto numa tela de celular.

**Entrelinha da descrição.** 1,3, como no SCSS do React. A escala de entrelinha dos tokens é em px e não tem esse valor.

## Regra de negocio (paridade com React)

A acao secundaria (`GiroButton.outlined`) so e renderizada quando
`textSecondaryAction` e informado e nao-vazio — mesma logica do
`!!(textSecondaryAction && textSecondaryAction.trim())` do React. A acao
primaria (`GiroButton.filled`) e sempre exibida.

## API

```dart
showGiroDialog(
  context: context,
  title: 'Confirmar ação',
  bodyContent: 'Tem certeza que deseja continuar?',
  textPrimaryAction: 'Confirmar',
  textSecondaryAction: 'Cancelar',
);
```

Sem `onPrimaryAction`/`onSecondaryAction`, o dialog apenas fecha (`Navigator.pop`),
igual ao comportamento padrao esperado em um dialog de confirmacao simples.

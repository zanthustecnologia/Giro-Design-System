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

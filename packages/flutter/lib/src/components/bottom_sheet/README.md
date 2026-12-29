# BottomSheet

O `GiroBottomSheet` é a folha de baixo do Giro, com a alça de arrastar, o título com o botão de fechar, o conteúdo e as ações fixas embaixo. É um componente só do Flutter, para escolhas e formulários curtos no celular. O `GiroSelect` e o `GiroFilter` abrem nela.

## Tokens e tema

Os valores vêm do `GiroBottomSheetSpec` (gerado de `packages/tokens/src/components/bottomSheet`) e as cores seguem o tema claro ou escuro e a marca do produto. A caixa (fundo, véu, cantos de cima, alça) é o tema das folhas de baixo, montado em `bottom_sheet_theme.dart` (`giroBottomSheetTheme`) e aplicado pelo `applyGiroTheme`; o conteúdo é o `giro_bottom_sheet.dart`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
final cancelar = await showGiroBottomSheet<bool>(
  context: context,
  builder: (context) => GiroBottomSheet(
    title: 'Cancelar pedido?',
    actions: [
      GiroButton.outlined(text: 'Voltar', fullWidth: true, onPressed: () => Navigator.pop(context, false)),
      GiroButton.filled(text: 'Cancelar', fullWidth: true, onPressed: () => Navigator.pop(context, true)),
    ],
    child: const Text('O cliente recebe um aviso por e-mail.'),
  ),
);
```

## Props

`showGiroBottomSheet<T>` abre a folha e devolve o valor do `Navigator.pop(context, valor)`:

| Parâmetro | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `context` | `BuildContext` | — | De onde abre |
| `builder` | `WidgetBuilder` | — | O conteúdo da folha, em geral um `GiroBottomSheet` |
| `isDismissible` | `bool` | `true` | Fecha ao tocar fora |
| `enableDrag` | `bool` | `true` | Fecha ao arrastar para baixo |
| `useRootNavigator` | `bool` | `false` | Abre acima de todo o app, inclusive da barra de navegação |

`GiroBottomSheet`:

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `child` | `Widget` | — | O conteúdo |
| `title` | `String?` | — | O título, com o fechar ao lado. Sem ele, não há cabeçalho |
| `headerContent` | `Widget?` | — | Algo entre o título e o fechar |
| `actions` | `List<Widget>?` | — | Botões fixos embaixo, lado a lado, com a mesma largura |
| `onClose` | `VoidCallback?` | fecha a folha | O que o botão de fechar faz |
| `scrollable` | `bool` | `true` | Com `false`, o `child` cuida da rolagem e do recuo (uma `ListView`) |

## Notas

**Altura.** A folha acompanha o conteúdo até `GiroBottomSheetSpec.maxHeight` da altura da janela (90%); passando disso, o conteúdo rola e o título e as ações ficam no lugar.

**Teclado.** Com um campo dentro, o teclado virtual empurra a folha para cima.

**Fechar.** Pela alça (arrastando para baixo), tocando fora, pelo botão de fechar (com `title`) ou pelo `Navigator.pop`. Para uma escolha que não pode ser ignorada, use `isDismissible: false` e `enableDrag: false`, com ações que fecham a folha.

**Sem título.** Para uma lista de escolha, como a do `GiroSelect`, deixe o `title` de fora e use `scrollable: false` com uma `ListView`.

**Quando usar.** No celular, para escolher numa lista, filtrar ou um formulário curto sem sair de onde se está. Para uma decisão que bloqueia o fluxo, use o `GiroDialog`; para um painel lateral em janelas largas, o `GiroDrawer`.

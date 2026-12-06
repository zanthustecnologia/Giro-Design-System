# Toast

O `GiroToast` é o Toast do React no Flutter: um `SnackBar` com o ícone do tipo, o título e o botão de fechar. O `applyGiroTheme` também dá o tema do Giro a todo `SnackBar` do app, então um `SnackBar` com ação (por exemplo, "Desfazer") sai com a mesma caixa.

## Tokens e tema

Os valores vêm do `GiroToastSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. A caixa é o tema do SnackBar, montado em `toast_theme.dart` (`giroSnackBarTheme`) e aplicado pelo `applyGiroTheme`; o conteúdo é o `giro_toast.dart`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
ScaffoldMessenger.of(context).showSnackBar(
  GiroToast(title: 'Pedido salvo', type: GiroToastType.success),
);

// Fica até a pessoa fechar
ScaffoldMessenger.of(context).showSnackBar(
  GiroToast(title: 'Sem conexão', type: GiroToastType.alert, automaticClose: false),
);
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `title` | `String` | — | O texto do aviso |
| `type` | `GiroToastType` | `info` | `info`, `success` ou `alert`: o ícone e a cor dele |
| `icon` | `IconData?` | — | Troca o ícone do tipo (Fluent) |
| `duration` | `Duration` | 5 s | Tempo até fechar sozinho |
| `automaticClose` | `bool` | `true` | Com `false`, fica até a pessoa fechar |

## Diferenças do React

**Chamada.** O React mostra com o `useToast()`; o Flutter, com o `ScaffoldMessenger.of(context).showSnackBar`. A fila de avisos é a do `ScaffoldMessenger`: um de cada vez.

**Posição e largura.** O React fica no canto de baixo à esquerda, de 329 a 532 px de largura, com a margem conforme a tela (48, 32 ou 16 px). O SnackBar flutua embaixo, na largura da tela menos a margem do tema (`viewportPaddingMd`, 32 px).

**Animação.** A entrada e a saída são as do SnackBar do Material.

**Fechar sem tempo.** Com `automaticClose: false`, o aviso fica um dia aberto, o que na prática é até a pessoa fechar.

**Tempo.** O `duration` do React é em milissegundos; o do Flutter é um `Duration`.

**Sem par.** O `disabled` e o `iconClosed` (o ícone do botão de fechar) do React ainda não existem aqui.

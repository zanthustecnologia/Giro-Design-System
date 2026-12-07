# GiroButton

O Button do Giro: preenchido, contornado ou só texto, em dois tamanhos, com ícone opcional. É um componente próprio porque o botão do Material não tem o tamanho, o espaço interno e o ícone do Button do Giro.

Todo botão é o `GiroButton`, inclusive o só com ícone (`iconOnly`) e a ação principal da tela. O `flutter_giro` não exporta os botões do Material (`FilledButton`, `OutlinedButton`, `TextButton`, `ElevatedButton`, `IconButton`, `FloatingActionButton`); o `applyGiroTheme` dá o estilo do Giro a eles só para quando um pacote os desenha por dentro.

## Tokens e tema

Os valores vêm do `GiroButtonSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. Os estilos são montados em `button_theme.dart` e aplicados também aos botões do Material pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroButton.filled(
  text: 'Salvar',
  onPressed: salvar,
)

GiroButton.outlined(
  text: 'Adicionar item',
  icon: const Icon(FluentIcons.add_20_regular),
  onPressed: adicionar,
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | `String` | obrigatório | Texto do botão. No botão só com ícone, vira o nome acessível. |
| `onPressed` | `VoidCallback?` | obrigatório | Ação. `null` desabilita. |
| `variant` | `GiroButtonVariant` | `filled` | `filled`, `outlined` ou `text`. Os construtores `GiroButton.filled`, `.outlined` e `.text` já escolhem. |
| `size` | `GiroSize` | `lg` | `lg` ou `sm`. |
| `icon` | `Widget?` | `null` | Ícone Fluent. |
| `iconPosition` | `GiroPosition` | `left` | `left`, `right` ou `none`. |
| `iconOnly` | `bool` | `false` | Só o ícone; o `text` fica como nome acessível. |
| `fullWidth` | `bool` | `false` | Ocupa a largura do pai. |
| `enabled` | `bool` | `true` | Com `false`, desabilita, como `onPressed: null`. |
| `loading` | `bool` | `false` | Carregando: o spinner toma o lugar do conteúdo e o botão não responde ao toque. |

`GiroButton.bar` (só no Flutter) é o botão das barras: recebe só `text`, `icon`, `onPressed` e `enabled`.

## Notas

**Nas barras.** Nas ações do `AppBar` (e de outras barras), use o `GiroButton.bar`: só o ícone, no tamanho e na cor dos ícones da barra, como o voltar e o menu, sem a cor da marca. O `text` é o nome acessível. Só existe no Flutter.

```dart
GiroButton.bar(text: 'Buscar', icon: const Icon(FluentIcons.search_24_regular), onPressed: buscar)
```

**Carregando.** Com `loading: true`, o botão mantém a largura e as cores, mostra o spinner no centro e ignora o toque, para a ação não rodar duas vezes. O leitor de tela continua lendo o texto. Com a redução de movimento do sistema ligada, o spinner fica parado.

```dart
GiroButton(text: 'Salvar', loading: salvando, onPressed: salvar)
```

**Link.** Para navegar, chame a navegação do app no `onPressed`.

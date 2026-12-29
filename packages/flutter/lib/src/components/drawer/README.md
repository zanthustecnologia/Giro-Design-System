# Drawer

O `GiroDrawer` é o painel lateral do Giro, com título, botão de fechar, conteúdo com rolagem e rodapé. O `applyGiroTheme` também dá o tema do Giro a todo `Drawer` do app (por exemplo, o menu de navegação), com a mesma caixa.

## Tokens e tema

Os valores vêm do `GiroDrawerSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. A caixa é o tema do Drawer, montado em `drawer_theme.dart` (`giroDrawerTheme`) e aplicado pelo `applyGiroTheme`; o conteúdo é o `giro_drawer.dart`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Scaffold(
  endDrawer: GiroDrawer(
    title: 'Filtros',
    footer: Padding(
      padding: const EdgeInsets.all(GiroDrawerSpec.padding),
      child: GiroButton.filled(text: 'Aplicar', onPressed: aplicar, fullWidth: true),
    ),
    child: const Text('Escolha os filtros da lista.'),
  ),
  body: lista,
)

// Abrir, de dentro do Scaffold
Scaffold.of(context).openEndDrawer();
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `title` | `String` | — | O título, ao lado do fechar |
| `child` | `Widget` | — | O conteúdo, com recuo e rolagem |
| `headerContent` | `Widget?` | — | Algo entre o título e o fechar |
| `footer` | `Widget?` | — | O rodapé, fixo embaixo |
| `onClose` | `VoidCallback?` | fecha o drawer | O que o botão de fechar faz |
| `width` | `double?` | `GiroDrawerSpec.width` | A largura |

## Notas

**Abrir e fechar.** Quem abre é o Scaffold (`endDrawer` e `openEndDrawer`). O fechar, o toque no véu e o Esc fecham pelo Scaffold; para saber quando abre e fecha, use o `onEndDrawerChanged` do Scaffold.

**Lado.** Como `endDrawer`, abre pela direita. Como `drawer`, abre pela esquerda.

**Desabilitado.** Para bloquear o conteúdo, use um `IgnorePointer`.

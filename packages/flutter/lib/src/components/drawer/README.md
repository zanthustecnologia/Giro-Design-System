# Drawer

O `GiroDrawer` é o Drawer do React no Flutter: o painel lateral com título, botão de fechar, conteúdo com rolagem e rodapé. O `applyGiroTheme` também dá o tema do Giro a todo `Drawer` do app (por exemplo, o menu de navegação), com a mesma caixa.

## Tokens e tema

Os valores vêm do `GiroDrawerSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. A caixa é o tema do Drawer, montado em `drawer_theme.dart` (`giroDrawerTheme`) e aplicado pelo `applyGiroTheme`; o conteúdo é o `giro_drawer.dart`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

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
| `width` | `double?` | `GiroDrawerSpec.width` | A largura (o `customWidth` do React) |

## Diferenças do React

**Abrir e fechar.** O React abre com `isOpen`; o Flutter, com o Scaffold (`endDrawer` e `openEndDrawer`). O fechar, o toque no véu e o Esc fecham pelo Scaffold.

**Lado.** Como `endDrawer`, abre pela direita, como o React. Como `drawer`, abre pela esquerda.

**Véu e Esc.** O `closeOnOverlayClick`, o `closeOnEscape`, o `onOverlayClick` e o `onOpen` do React não têm par: o Scaffold sempre fecha o drawer no toque no véu e no Esc. Para saber quando abre e fecha, use o `onEndDrawerChanged` do Scaffold.

**Desabilitado.** O `disabled` do React não tem par: para bloquear o conteúdo, use um `IgnorePointer`.

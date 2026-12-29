# AppBar

A barra do topo do app: o título, o voltar (ou o menu) à esquerda e as ações à direita. É o `AppBar` do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

Os valores vêm do `GiroAppBarSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `app_bar_theme.dart` (`giroAppBarTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Scaffold(
  appBar: AppBar(
    title: const Text('Pedidos'),
    actions: [
      GiroButton.bar(
        text: 'Buscar',
        icon: const Icon(FluentIcons.search_24_regular),
        onPressed: buscar,
      ),
    ],
  ),
  body: listaDePedidos,
)
```

O voltar aparece sozinho quando há para onde voltar, e o menu quando o `Scaffold` tem `drawer`. Os dois já saem com os ícones Fluent e com a forma das ações: o quadrado do botão só com ícone, com o canto e o fundo de hover do botão do Giro.

## Visual

| Parte | Valor |
| --- | --- |
| Altura | `height` |
| Fundo | `background` |
| Linha de baixo | `border`, largura `borderWidth` (no lugar da sombra) |
| Título | `titleColor`, `titleFontSize`, `titleFontWeight`, à esquerda |
| Recuo do título | `paddingInline` |
| Ícones | `iconColor`, no voltar, no menu e nas ações (`GiroButton.bar`) |

## Notas

**Ações.** As ações são `GiroButton.bar`: só o ícone, no tamanho e na cor do voltar e do menu (`iconColor`), com o `text` como nome acessível. Use no máximo três; o resto vai num `GiroMenu`.

**Rolagem.** A barra não muda de cor nem ganha sombra quando o conteúdo rola por baixo: a linha de baixo já separa os dois.

**Título no centro.** O título fica à esquerda em todas as plataformas. Para centralizar numa página, passe `centerTitle: true`.

**Abas.** Para abas logo abaixo do título, passe a `TabBar` no `bottom` do `AppBar`.

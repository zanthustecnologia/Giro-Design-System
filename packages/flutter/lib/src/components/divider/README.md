# Divider

Linha fina que separa grupos de conteúdo numa lista, num menu ou num painel. É o `Divider` (e o `VerticalDivider`) do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

Os valores vêm do `GiroDividerSpec` (gerado de `packages/tokens/src/components`) e a cor segue o tema claro ou escuro. O tema do Material é montado em `divider_theme.dart` (`giroDividerTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Column(
  children: [
    const ListTile(title: Text('Pedidos')),
    const ListTile(title: Text('Produtos')),
    const Divider(),
    const ListTile(title: Text('Ajustes')),
  ],
)
```

## Visual

| Parte | Valor |
| --- | --- |
| Cor | `color` |
| Espessura | `thickness` |
| Espaço (altura do `Divider`, largura do `VerticalDivider`) | `space`, com a linha no meio |

## Notas

**Quando usar.** Para separar grupos, não cada item: entre itens, o espaço já separa. Num menu, entre grupos de ações; numa lista, entre seções.

**Recuo.** `indent` e `endIndent` recuam a linha dos lados, por exemplo para alinhar com o texto dos itens: use os tokens de espaço (`GiroTokens.spaceInsetMd`).

**Colado ao conteúdo.** Para a linha sem espaço em volta, como entre uma coluna de navegação e o conteúdo, passe `width: 1` no `VerticalDivider` (ou `height: 1` no `Divider`).

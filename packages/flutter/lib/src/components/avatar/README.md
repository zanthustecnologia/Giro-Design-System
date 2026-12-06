# Avatar

O `GiroAvatar` é o Avatar do React no Flutter: o círculo com a foto, ou, sem ela, as iniciais ou um ícone. O `CircleAvatar` do Material não tem tema no `ThemeData`, então o widget é do Giro; a revisão de Dart do MCP aponta o `CircleAvatar` solto.

## Tokens

Os valores vêm do `GiroAvatarSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
const GiroAvatar(text: 'AM')

GiroAvatar(image: NetworkImage(fotoUrl), text: 'AM', size: GiroSize.sm)

const GiroAvatar(icon: FluentIcons.person_24_regular, semanticLabel: 'Perfil')
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | `String?` | — | As iniciais; só os dois primeiros caracteres aparecem |
| `icon` | `IconData?` | — | Ícone no lugar do texto (Fluent) |
| `image` | `ImageProvider?` | — | A foto (o `src` do React) |
| `size` | `GiroSize` | `lg` | `lg` (`lgSize`) ou `sm` (`smSize`) |
| `semanticLabel` | `String?` | — | Nome para o leitor de tela; sem ele, o texto |

Enquanto a foto carrega, ou se ela falhar, aparecem o ícone ou o texto, como no React. Fundo `background`, texto e ícone na cor `color`, canto `radius`.

## Diferenças do React

**Nome da foto.** O React descreve a foto como "Avatar"; o Flutter usa o `semanticLabel` ou o texto, que dizem de quem é.

# TextArea

O `GiroTextArea` é o TextArea do React no Flutter: o campo de várias linhas, com a mesma moldura do `GiroTextField` (rótulo, ajuda, erro) e o contador de caracteres.

## Tokens

Os valores vêm do `GiroTextAreaSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. A borda de cada estado é a dos campos (`giroInputDecorationTheme`, em `lib/src/giro_field.dart`). Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroTextArea(
  label: 'Observações',
  hintText: 'Escreva aqui',
  helperText: 'Aparece no pedido.',
  maxLength: 200,
  showCounter: true,
  onChanged: (texto) => setState(() => _obs = texto),
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `label` | `String?` | — | Rótulo acima do campo |
| `hintText` | `String?` | — | Texto de exemplo com o campo vazio (`placeholder` no React) |
| `helperText` | `String?` | — | Ajuda abaixo do campo |
| `errorText` | `String?` | — | Mensagem de erro; põe o campo em erro |
| `required` | `bool` | `false` | Asterisco no rótulo e campo obrigatório para o leitor de tela |
| `controller` | `TextEditingController?` | — | Guarda o texto |
| `onChanged` | `ValueChanged<String>?` | — | A cada mudança |
| `maxLength` | `int?` | — | Máximo de caracteres; o que passar é cortado |
| `showCounter` | `bool` | `false` | Mostra "12/200" à direita da ajuda; precisa de `maxLength` (`charCount` no React) |
| `minLines` | `int?` | — | Linhas mínimas; sem elas, a altura `minHeight` |
| `maxLines` | `int?` | — | Linhas antes de rolar; sem elas, o campo cresce com o texto |
| `enabled` | `bool` | `true` | Com `false`, desabilitado |

Altura mínima `minHeight`, entrelinha `lineHeight`, recuo `paddingBlock` e `paddingInline`.

## Diferenças do React

**Altura.** O React tem altura fixa (`height`) e a pessoa estica o campo pelo canto (`resize`). No Flutter, o campo cresce com o texto até `maxLines`.

**Obrigatório.** O React mostra "Campo obrigatório." ao sair do campo vazio. No Flutter, a validação fica com o app, que passa o `errorText`, como no `GiroTextField`.

**Teclado virtual e dica no rótulo.** O `virtualKeyboard` e a dica no rótulo (`tooltipText`, `tooltipSide`, `tooltipAlign`) do React ainda não existem aqui.

**Nomes.** `placeholder` é `hintText`; `error` e `errorMessage` são um só `errorText`; `charCount` é `showCounter`; `disabled` é `enabled: false`.

# TextArea

O `GiroTextArea` é o TextArea do Giro: o campo de várias linhas, com a mesma moldura do `GiroTextField` (rótulo, ajuda, erro) e o contador de caracteres.

## Tokens

Os valores vêm do `GiroTextAreaSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. A borda de cada estado é a dos campos (`giroInputDecorationTheme`, em `lib/src/giro_field.dart`). Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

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
| `hintText` | `String?` | — | Texto de exemplo com o campo vazio |
| `helperText` | `String?` | — | Ajuda abaixo do campo |
| `errorText` | `String?` | — | Mensagem de erro; põe o campo em erro |
| `required` | `bool` | `false` | Asterisco no rótulo e campo obrigatório para o leitor de tela |
| `controller` | `TextEditingController?` | — | Guarda o texto |
| `onChanged` | `ValueChanged<String>?` | — | A cada mudança |
| `maxLength` | `int?` | — | Máximo de caracteres; o que passar é cortado |
| `showCounter` | `bool` | `false` | Mostra "12/200" à direita da ajuda; precisa de `maxLength` |
| `minLines` | `int?` | — | Linhas mínimas; sem elas, a altura `minHeight` |
| `maxLines` | `int?` | — | Linhas antes de rolar; sem elas, o campo cresce com o texto |
| `enabled` | `bool` | `true` | Com `false`, desabilitado |
| `validator` | `FormFieldValidator<String>?` | — | Num `Form`, valida o texto; o retorno é o erro abaixo do campo |
| `onSaved` | `FormFieldSetter<String>?` | — | Num `Form`, recebe o texto no `save()` |

Altura mínima `minHeight`, entrelinha `lineHeight`, recuo `paddingBlock` e `paddingInline`.

## Notas

**Altura.** O campo cresce com o texto até `maxLines`.

**Formulário.** Num `Form`, o campo valida com `validator`, salva com `onSaved` e volta ao texto inicial no `reset()`, como o `GiroTextField` (veja "Em um formulário" no README dele). O `errorText` do app tem a preferência.

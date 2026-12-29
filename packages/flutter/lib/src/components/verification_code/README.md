# VerificationCode

O `GiroVerificationCode` é o VerificationCode do Giro: o código de verificação, uma caixa por caractere. O Material não tem um par direto, então o widget é do Giro.

Por baixo há um campo só, com o código inteiro. Colar, apagar e o preenchimento automático do código que chega por SMS (`AutofillHints.oneTimeCode`) funcionam como num campo de texto; as caixas só mostram os caracteres.

## Tokens

Os valores vêm do `GiroVerificationCodeSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroVerificationCode(
  onCompleted: (codigo) => verificar(codigo),
)

// Quatro letras e números, com erro
GiroVerificationCode(
  length: 4,
  validationType: GiroVerificationCodeType.alphanumeric,
  errorText: 'Código inválido',
  onChanged: (codigo) => setState(() => _codigo = codigo),
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `length` | `int` | `6` | Quantas caixas |
| `validationType` | `GiroVerificationCodeType` | `numeric` | `numeric`, `alphanumeric` ou `alpha` |
| `controller` | `TextEditingController?` | — | Guarda o código |
| `onChanged` | `ValueChanged<String>?` | — | A cada caractere |
| `onCompleted` | `ValueChanged<String>?` | — | Quando todas as caixas estão preenchidas |
| `errorText` | `String?` | — | Borda de erro e a mensagem embaixo; `''` dá só a borda |
| `enabled` | `bool` | `true` | Com `false`, desabilitado |
| `readOnly` | `bool` | `false` | Mostra o código sem deixar mudar |
| `autofocus` | `bool` | `false` | Já abre com o foco |
| `semanticLabel` | `String` | "Código de verificação" | Nome para o leitor de tela |

Caixa `inputWidth` × `inputHeight`, canto `inputRadius`, espaço `gap`; borda por estado (`inputBorderDefault`, `inputBorderHover`, `inputBorderFocus` com `inputBorderWidthFocus`, `inputBorderError`, `inputBorderDisabled`).

## Notas

**Envio.** Envie o código no `onCompleted`.

**Caixa ativa.** Fica marcada com a borda do foco, sem cursor piscando.

**Leitor de tela.** Anuncia um campo só, com o código inteiro.

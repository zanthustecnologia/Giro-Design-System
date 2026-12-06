# Quantity

O `GiroQuantity` é o Quantity do React no Flutter: o número no meio, com os botões de menos e mais (`GiroButton` outlined, só ícone) dos lados. O Material não tem um par direto, então o widget é do Giro.

## Tokens

Os valores vêm do `GiroQuantitySpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroQuantity(
  value: _quantidade,
  onChanged: (v) => setState(() => _quantidade = v),
)

// Peso, com casas decimais
GiroQuantity(
  value: _peso,
  decimal: true,
  step: 0.5,
  max: 50,
  onChanged: (v) => setState(() => _peso = v),
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `value` | `double` | `0` | O valor; fora dos limites, fica no limite |
| `onChanged` | `ValueChanged<double>?` | — | Chamado quando o valor muda (botões, teclado ou digitação) |
| `min` | `double` | `0` | O menor valor (`minValue` no React) |
| `max` | `double` | `9999` | O maior valor (`maxValue` no React) |
| `step` | `double` | `1` | Quanto os botões e as setas somam ou tiram (`valueIncrement` no React) |
| `decimal` | `bool` | `false` | Aceita casas decimais |
| `decimalPlaces` | `int` | `2` | Casas decimais mostradas |
| `decimalSeparator` | `String` | `','` | `,` ou `.` |
| `size` | `GiroSize` | `lg` | `lg` ou `sm`: botões, texto e espaço entre eles |
| `inputSize` | `int?` | — | Largura do campo em caracteres; sem ela, acompanha o número |
| `enabled` | `bool` | `true` | Com `false`, tudo desabilitado e esmaecido (`disabledOpacity`) |
| `decrementLabel`, `incrementLabel`, `inputLabel` | `String` | "Diminuir quantidade", "Aumentar quantidade", "Quantidade" | Nomes para o leitor de tela |

No campo: setas para cima e para baixo somam e tiram `step`; Home vai ao mínimo; End, ao máximo (sem decimais); Enter confirma; Esc desfaz o que foi digitado. Ao sair do campo, o número fica no limite e formatado.

## Diferenças do React

**Valor.** O `onChanged` sempre entrega `double`, também sem decimais: use `v.toInt()` quando precisar de inteiro.

**Digitação.** O React troca zeros à esquerda na hora; o Flutter formata ao sair do campo. Um segundo separador decimal é recusado.

**Botões.** O React mostra a dica "Diminuir" e "Aumentar" ao passar o mouse; no Flutter, o nome vai para o leitor de tela.

**Escala.** O `scale` do React não existe aqui: o tamanho segue o `textScaler` do sistema.

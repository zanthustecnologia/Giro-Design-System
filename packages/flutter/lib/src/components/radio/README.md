# Radio

Tema do `Radio` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroRadioSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `radio_theme.dart` (`giroRadioTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

O grupo fica com quem usa: o `RadioGroup` guarda o valor escolhido e avisa a troca; cada `Radio` dentro dele tem o seu `value`, do mesmo tipo (`int`, `String`, um enum).

```dart
int? _escolhido = 0;

RadioGroup<int>(
  groupValue: _escolhido,
  onChanged: (v) => setState(() => _escolhido = v),
  child: const Column(
    children: [
      Radio<int>(value: 0),
      Radio<int>(value: 1),
      Radio<int>(value: 2),
    ],
  ),
)

// Desabilitado
const Radio<int>(value: 0, enabled: false)
```

O `RadioGroup` chegou no Flutter 3.35. Antes dele, cada `Radio` recebe `groupValue` e `onChanged`.

Para ter rótulo e área de toque juntos, use o `RadioListTile`, que também recebe o tema.

## Estados

| Estado | Token |
| --- | --- |
| Desmarcado | Borda `borderDefault` |
| Marcado | Anel e ponto `indicatorBackgroundDefault` |
| Desabilitado | `borderDisabled`; marcado, `indicatorBackgroundDisabled` |
| Hover e foco | Área de toque redonda com `wrapperBackgroundHover` |
| Pressionado | Área de toque redonda com `wrapperBackgroundPressed` |

## Rótulo

O `Radio` não tem rótulo. Ao compor com um `Text`, use `GiroRadioSpec.labelFontSize`, `labelFontWeight` e `GiroRadioSpec.of(context).labelColorDefault` (ou `labelColorDisabled`), separados por `GiroRadioSpec.labelGap`.

## Diferenças do React

O círculo tem 18 px (no React, 20), medida fixa do Material. Decidido: fica o `Radio` do Material, sem desenho próprio.

**Grupo.** O React monta o grupo com `items`, `defaultValue`, `name` e `orientation`. No Flutter não há widget de grupo do Giro: o `RadioGroup` guarda a escolha e o app monta os `Radio` numa `Column` ou numa `Row`.

**Escala.** O `scale` do React não existe aqui: o tamanho segue o `textScaler` do sistema.

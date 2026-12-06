# ToggleButton

Tema do `SegmentedButton` do Material, o par do ToggleButton do React (grupo de botões, um ou mais ligados). Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroToggleButtonSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `toggle_button_theme.dart` (`giroSegmentedButtonTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
SegmentedButton<String>(
  segments: const [
    ButtonSegment(value: 'lista', label: Text('Lista'), icon: Icon(FluentIcons.list_16_regular)),
    ButtonSegment(value: 'grade', label: Text('Grade'), icon: Icon(FluentIcons.grid_16_regular)),
  ],
  selected: {_modo},
  showSelectedIcon: false,
  onSelectionChanged: (s) => setState(() => _modo = s.first),
)

// Vários ligados ao mesmo tempo (o type="multiple" do React)
SegmentedButton<String>(
  segments: const [
    ButtonSegment(value: 'pix', label: Text('Pix')),
    ButtonSegment(value: 'cartao', label: Text('Cartão')),
  ],
  selected: _formas,
  multiSelectionEnabled: true,
  emptySelectionAllowed: true,
  showSelectedIcon: false,
  onSelectionChanged: (s) => setState(() => _formas = s),
)
```

## Estados

| Estado | Fundo | Texto e ícone |
| --- | --- | --- |
| Desligado | `offBackgroundDefault`; hover `offBackgroundHover`; pressionado `offBackgroundPressed` | `offColorDefault` |
| Ligado | `onBackgroundDefault`; hover `onBackgroundHover`; pressionado `onBackgroundPressed` | `onColorDefault` |
| Desabilitado | `offBackgroundDisabled`; ligado, `onBackgroundDisabled` | `offColorDisabled` |

Altura `lgHeight`, recuo `paddingInline`, canto `radius`, borda `offBorderDefault`, texto `fontSize` e `fontWeight`.

## Diferenças do React

**Check.** O SegmentedButton põe um check no segmento ligado; o React não. Passe `showSelectedIcon: false`, como nos exemplos. O tema troca o check do Material pelo do Fluent, para quem deixar ligado.

**Borda.** O SegmentedButton desenha uma borda só em volta do grupo e entre os segmentos, na cor do desligado. No React, o segmento ligado fica sem borda.

**Tamanho sm.** O tema dá o tamanho lg (`lgHeight`). Para o sm (`smHeight`), passe `style: const ButtonStyle(visualDensity: VisualDensity(vertical: -1))` ao SegmentedButton: o Material parte de 40 px e cada unidade de densidade muda 4 px.

**Botão sozinho.** O Toggle do React fora de grupo não tem par direto: use um SegmentedButton de um segmento com `emptySelectionAllowed: true`.

**Foco.** O React mostra um contorno de 4 px no foco pelo teclado; o Flutter mostra o realce de foco do Material.

**Nomes.** O `mode` do React é o número de segmentos (`simple` é um só); `selectionType="multiple"` é `multiSelectionEnabled: true`; `requireSelection` é o inverso de `emptySelectionAllowed`; `value` e `pressed` são `selected`; `label` e `icon` ficam em cada `ButtonSegment` (sem `label`, só o ícone, como o `iconOnly`); `disabled` é `enabled: false` em cada `ButtonSegment`.

**Sem par no Flutter.** O `expandOnSelect` (só o ícone nos desligados), o `scale` e a dica (`tooltipText`, `tooltipSide`, `tooltipAlign`).

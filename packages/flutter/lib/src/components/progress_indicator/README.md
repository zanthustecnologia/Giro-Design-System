# ProgressIndicator

Mostra que algo está carregando: uma barra (`LinearProgressIndicator`) ou um círculo (`CircularProgressIndicator`), com o andamento quando se sabe quanto falta. São os indicadores do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

Os valores vêm do `GiroProgressIndicatorSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `progress_indicator_theme.dart` (`giroProgressIndicatorTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Column(
  children: [
    // Sem saber quanto falta: o indicador corre sem parar.
    const LinearProgressIndicator(semanticsLabel: 'Carregando pedidos'),
    // Com o andamento, de 0 a 1.
    LinearProgressIndicator(value: enviados / total, semanticsLabel: 'Enviando arquivos'),
    const CircularProgressIndicator(semanticsLabel: 'Carregando'),
  ],
)
```

## Visual

| Parte | Valor |
| --- | --- |
| Progresso | `color` |
| Trilha | `trackColor` |
| Barra | altura `linearHeight`, canto `radius` |
| Círculo | tamanho `circularSize`, traço `circularStrokeWidth`, pontas redondas |

## Notas

**Barra ou círculo.** A barra fica no topo da área que carrega (embaixo do `AppBar`, no topo de um painel) e não empurra o conteúdo. O círculo fica no centro de uma área vazia, enquanto ela carrega pela primeira vez.

**Num botão.** Para uma ação que demora, use o `loading` do `GiroButton`, não um indicador ao lado.

**Nome acessível.** Passe o `semanticsLabel` dizendo o que carrega; com `value`, o leitor de tela também lê o andamento.

**Tamanho.** Para um círculo menor (dentro de uma linha, por exemplo), envolva num `SizedBox` com um tamanho de ícone do Giro (`GiroTokens.sizeIconLg`).

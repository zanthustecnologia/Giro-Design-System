# GiroTextField

Campo de texto do Giro: rótulo, campo, ajuda ou erro, e o botão de limpar.

## Tokens e tema

Os valores vêm do `GiroTextFieldSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/src/giro_field.dart` (`giroInputDecorationTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroTextField(
  label: 'E-mail',
  hintText: 'exemplo@giro.com',
  helperText: 'Usado para entrar.',
  required: true,
  onChanged: (value) => print(value),
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `label` | `String?` | `null` | Label externo acima do campo |
| `hintText` | `String?` | `null` | Placeholder dentro do campo |
| `errorText` | `String?` | `null` | Mensagem de erro (ativa estado de erro) |
| `helperText` | `String?` | `null` | Texto auxiliar abaixo do campo |
| `required` | `bool` | `false` | Exibe asterisco `*` ao lado do label |
| `controller` | `TextEditingController?` | `null` | Controller externo (opcional) |
| `onChanged` | `ValueChanged<String>?` | `null` | Callback chamado a cada alteração |
| `keyboardType` | `TextInputType?` | `null` | Tipo de teclado |
| `obscureText` | `bool` | `false` | Oculta o texto (para senhas — ver limitações) |
| `enabled` | `bool` | `true` | Estado habilitado/desabilitado |
| `suffixIcon` | `Widget?` | `null` | Ícone à direita (substituído pelo X quando há texto) |

## Estados

| Estado | Comportamento |
|--------|---------------|
| **Padrão** | Borda `borderDefault`, fundo `background` |
| **Hover** | Borda `borderHover` |
| **Foco** | Borda `borderFocus`, na largura `borderWidthFocus` |
| **Erro** | Borda `borderError`; a mensagem fica abaixo do campo, que mantém a altura `GiroTextFieldSpec.height` |
| **Desabilitado** | Borda `borderDisabled`, texto `colorDisabled` |

## Comportamento do Botão de Limpar (X)

O botão de limpar aparece automaticamente quando o campo está **em foco** e **possui texto**. Usa `FluentIcons.dismiss_16_regular`.

- Ícone: `GiroTextFieldSpec.iconSize`
- Afastado da borda por `GiroTextFieldSpec.iconOffset`
- Quando visível, substitui o `suffixIcon` passado externamente

## Ícone de Sufixo

Quando `suffixIcon` é fornecido e não há botão de limpar ativo:

- Tamanho `GiroTextFieldSpec.iconSize`, via `IconTheme`
- Afastado da borda por `GiroTextFieldSpec.iconOffset`

## Acessibilidade

O campo usa a moldura comum dos campos (`GiroFieldFrame`, em `lib/src/giro_field.dart`), com as mesmas regras do React (`htmlFor`, `aria-describedby`, `aria-required`, `aria-invalid` e `aria-live`):

- o rótulo dá nome ao campo, e a ajuda ou o erro o descrevem. O leitor de tela lê tudo num nó só, sem repetir o rótulo e a ajuda visíveis;
- `required` marca o campo como obrigatório, e `errorText` o marca como inválido;
- o erro é anunciado quando aparece.

Com o texto a 200%, a linha do campo ainda cabe na altura do token (teste em `test/giro_field_test.dart`).

## Decisões de Implementação

### `errorText` renderizado externamente
Com `errorText` no `InputDecoration`, o Flutter aumenta o campo para caber a mensagem. Para manter a altura do Giro, o campo recebe só o estado de erro (`error` vazio, que pinta a borda e o ícone) e a mensagem vai abaixo dele.

### Espaço interno só nas laterais
O `contentPadding` tem só o espaço lateral do token mais a borda, como o React. O espaço vertical padrão do Flutter empurraria o texto para baixo; sem ele, o texto fica centrado na altura do campo.

### `suffixIcon` vs `suffix`
O componente usa `suffixIcon` (fora do `contentPadding`) para o botão X e ícones externos. A abordagem com `suffix` (inline com o texto) foi testada mas causou quebra de layout.

### Controller interno
Se `controller` não for fornecido, o componente cria e gerencia um `TextEditingController` interno. Ao trocar o controller externamente via `didUpdateWidget`, o controller interno é descartado corretamente.

## Diferenças do React

**Nomes.** `placeholder` é `hintText`; `error` e `errorMessage` são um só `errorText`; `icon` é `suffixIcon` (à direita, como no React); `value` fica com o `controller`; `disabled` é `enabled: false`. O `type` vira `keyboardType` (`email`, `number`, `tel`, `url`), e `type="password"` é `obscureText: true`.

**Sem par no Flutter.** O `scale`, o teclado virtual (`virtualKeyboard`, `attachedToVirtualKeyboard`), o `disableAutoComplete` e a dica no rótulo (`tooltipText`, `tooltipSide`, `tooltipAlign`).

## Limitações Conhecidas

- **`obscureText: true`** não exibe botão de olho para revelar a senha. Aguarda implementação de `GiroPasswordField`.
- Não suporta `maxLines > 1` (campo multiline). Campo de texto expandido será um componente separado.

## Widgetbook

Stories em `apps/widgetbook-flutter/lib/stories/text_field/text_field_story.dart`:

| Story | Descrição |
|-------|-----------|
| Playground | Um knob para cada prop do React que existe no Flutter |
| Variações | Padrão, obrigatório, com erro, desabilitado e com ícone, empilhados |

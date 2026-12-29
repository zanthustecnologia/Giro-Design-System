# Dialog

O `GiroDialog` é o Dialog do Giro: título, descrição e as ações, com a largura do Giro. É um componente próprio porque o `AlertDialog` do Material não expressa as regras do Giro: largura fixa (`width` e `widthCompact`), espaço fixo entre título, descrição e ações, e os botões certos para cada ação (secundária `GiroButton.outlined`, primária `GiroButton.filled`).

O corpo é o texto de `bodyContent` e, abaixo dele, o widget de `content` (um campo, uma lista de opções). O `flutter_giro` não exporta o `AlertDialog` nem o `SimpleDialog`: todo diálogo é o `GiroDialog`.

## Tokens e tema

Os valores vêm do `GiroDialogSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `dialog_theme.dart` (`giroDialogTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
showGiroDialog(
  context: context,
  title: 'Excluir item?',
  bodyContent: 'Esta ação não pode ser desfeita.',
  textPrimaryAction: 'Excluir',
  textSecondaryAction: 'Cancelar',
  onPrimaryAction: excluir,
);
```

Sem `onPrimaryAction` ou `onSecondaryAction`, o botão só fecha o diálogo.

```dart
// Com um campo no corpo
showGiroDialog<void>(
  context: context,
  title: 'Renomear lista',
  content: const GiroTextField(label: 'Nome'),
  textPrimaryAction: 'Salvar',
  textSecondaryAction: 'Cancelar',
  onPrimaryAction: salvar,
);
```

## Regras

- A ação secundária só aparece com `textSecondaryAction` preenchido (sem ser só espaços). A primária aparece sempre.
- **Largura.** `width` e `widthCompact` são a largura do conteúdo: o espaço interno e a borda ficam por fora (400 + 2 × 24 + 2 × 1 = 450 px; no compacto, 362 px). O `GiroDialog` não usa a margem lateral do Material, que apertaria o compacto num celular.
- **Entrelinha da descrição.** 1,3. A escala de entrelinha dos tokens é em px e não tem esse valor.

## Notas

**Abrir.** O `showGiroDialog` abre o diálogo, devolve um `Future` e fecha com o `Navigator`. Por padrão abre no `Navigator` raiz, acima de todo o app; com `useRootNavigator: false`, abre no `Navigator` mais próximo, como num painel com navegação própria.

**Corpo.** O `bodyContent` é texto, com o estilo da descrição. O `content` recebe qualquer widget e fica abaixo do texto, na mesma área com rolagem.

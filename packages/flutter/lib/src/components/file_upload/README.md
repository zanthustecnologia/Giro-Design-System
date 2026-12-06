# FileUpload

O `GiroFileUpload` é o FileUpload do React no Flutter: a área de envio com borda tracejada, as miniaturas dos arquivos escolhidos e as mensagens de tipo, tamanho e quantidade. O Material não tem um par direto, então o widget é do Giro.

O seletor de arquivos fica com o app: o `onPick` abre o seletor que o app usa (`file_picker`, `image_picker` ou outro) e devolve os arquivos como `GiroFile`. O `flutter_giro` não depende de nenhum pacote de arquivos.

## Tokens

Os valores vêm do `GiroFileUploadSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
GiroFileUpload(
  description: 'Toque para escolher as fotos',
  helperText: 'Até 5 fotos de 2 MB.',
  accept: const ['image/*'],
  multiple: true,
  maxFiles: 5,
  maxFileSize: 2 * 1024 * 1024,
  // Com o file_picker: withData traz os bytes para a miniatura.
  onPick: () async {
    final r = await FilePicker.platform.pickFiles(allowMultiple: true, withData: true);
    return [
      for (final f in r?.files ?? const <PlatformFile>[])
        GiroFile(name: f.name, size: f.size, bytes: f.bytes, path: f.path),
    ];
  },
  onChanged: (arquivos) => setState(() => _fotos = arquivos),
)
```

## Props

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `onPick` | `Future<List<GiroFile>> Function()` | — | Abre o seletor do app e devolve os escolhidos |
| `files` | `List<GiroFile>?` | — | A lista, quando o app a guarda (`value` no React) |
| `onChanged` | `ValueChanged<List<GiroFile>>?` | — | Quando a lista muda |
| `description` | `String?` | — | Instrução na área vazia |
| `helperText` | `String?` | — | Ajuda abaixo da área |
| `errorText` | `String?` | — | Erro; a mensagem toma o lugar da ajuda (`''` dá só o erro) |
| `descriptionErrorText` | `String?` | "Falha ao subir um ou mais arquivos." | Texto sob o ícone de erro, na área vazia |
| `accept` | `List<String>?` | — | Tipos aceitos, como no `accept` do HTML: `['image/*', '.pdf']` |
| `multiple` | `bool` | `false` | Vários arquivos; sem isso, um novo troca o anterior |
| `maxFileSize` | `int?` | — | Tamanho máximo de cada arquivo, em bytes |
| `maxFiles` | `int?` | — | Máximo de arquivos, com `multiple` (`maxFilesQuantity` no React) |
| `enabled` | `bool` | `true` | Com `false`, desabilitada e esmaecida (`disabledOpacity`) |

`GiroFile` leva `name`, `size`, `mimeType` (sem ele, vem da extensão), `bytes` (para a miniatura das imagens) e `path`.

Arquivo fora do tipo ou acima do tamanho fica de fora, e a ajuda mostra o erro com as mensagens do React: tipo, depois tamanho, depois quantidade.

## Diferenças do React

**Arrastar e soltar.** O Flutter não recebe arquivos arrastados sem um pacote próprio; a área abre o seletor no toque, no clique ou com Enter e Espaço.

**Remover.** No React, o botão de remover aparece com o mouse em cima ou com o foco. No Flutter também; sem mouse (no toque), ele fica sempre à mostra.

**Miniatura.** A imagem aparece quando o `GiroFile` traz os `bytes`; sem eles, a miniatura mostra o ícone e o nome, como um arquivo comum.

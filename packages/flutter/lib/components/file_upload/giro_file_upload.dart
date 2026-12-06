import 'dart:typed_data';

import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';

import '../../src/giro_font.dart';
import '../../tokens/giro_specs.dart';

/// Um arquivo escolhido para o [GiroFileUpload].
///
/// O app monta a partir do seletor que usa (por exemplo, o `PlatformFile` do `file_picker`).
/// Para a miniatura de uma imagem, passe os [bytes].
@immutable
class GiroFile {
  const GiroFile({required this.name, this.size, this.mimeType, this.bytes, this.path});

  /// O nome, com a extensão.
  final String name;

  /// O tamanho em bytes, para o limite de [GiroFileUpload.maxFileSize].
  final int? size;

  /// O tipo (`image/png`, `application/pdf`). Sem ele, vem da extensão do [name].
  final String? mimeType;

  /// O conteúdo, para a miniatura das imagens.
  final Uint8List? bytes;

  /// Onde o arquivo está, para o app enviar depois.
  final String? path;

  /// O tipo dado ou o da extensão (vazio se a extensão não é conhecida).
  String get type => mimeType ?? _typeByExtension[_extension(name)] ?? '';

  bool get isImage => type.startsWith('image/');
}

const _typeByExtension = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.bmp': 'image/bmp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};

String _extension(String name) {
  final dot = name.lastIndexOf('.');
  return dot > 0 ? name.substring(dot).toLowerCase() : '';
}

/// O tipo aceito, como o `accept` do HTML: `.pdf`, `image/*` ou `image/png`.
bool _accepts(GiroFile file, List<String>? accept) {
  if (accept == null || accept.isEmpty) return true;
  final name = file.name.toLowerCase();
  final type = file.type.toLowerCase();
  return accept.map((a) => a.trim().toLowerCase()).any((a) {
    if (a.startsWith('.')) return name.endsWith(a);
    if (a.endsWith('/*')) return type.startsWith(a.substring(0, a.length - 1));
    return type == a;
  });
}

/// Encurta o nome no meio e guarda a extensão: "relatorio-mensal-dez.pdf" vira "relatorio-m....pdf".
String _shortName(String name, int max) {
  const dots = '...';
  if (name.length <= max) return name;
  final dot = name.lastIndexOf('.');
  final ext = dot > 0 && dot < name.length - 1 ? name.substring(dot) : '';
  final available = max - dots.length - ext.length;
  if (available <= 1) return '${name.substring(0, max - dots.length)}$dots';
  return '${name.substring(0, available)}$dots$ext';
}

/// O FileUpload do Giro: a área de envio de arquivos do React, com as miniaturas dos escolhidos.
///
/// O seletor de arquivos fica com o app: [onPick] abre o seletor que o app usa e devolve os
/// arquivos. O `flutter_giro` não depende de nenhum pacote de arquivos.
///
/// ```dart
/// GiroFileUpload(
///   description: 'Toque para escolher as fotos',
///   accept: const ['image/*'],
///   multiple: true,
///   maxFiles: 5,
///   onPick: () async {
///     final r = await FilePicker.platform.pickFiles(allowMultiple: true, withData: true);
///     return [for (final f in r?.files ?? const <PlatformFile>[])
///       GiroFile(name: f.name, size: f.size, bytes: f.bytes, path: f.path)];
///   },
///   onChanged: (arquivos) => setState(() => _fotos = arquivos),
/// )
/// ```
class GiroFileUpload extends StatefulWidget {
  const GiroFileUpload({
    required this.onPick,
    this.files,
    this.onChanged,
    this.description,
    this.helperText,
    this.errorText,
    this.descriptionErrorText = 'Falha ao subir um ou mais arquivos.',
    this.accept,
    this.multiple = false,
    this.maxFileSize,
    this.maxFiles,
    this.enabled = true,
    super.key,
  });

  /// Abre o seletor do app e devolve os arquivos escolhidos (lista vazia se a pessoa desistiu).
  final Future<List<GiroFile>> Function() onPick;

  /// Os arquivos, quando o app guarda a lista (o `value` do React). Sem ela, o widget guarda.
  final List<GiroFile>? files;

  /// Chamado quando a lista muda: arquivos escolhidos ou removidos.
  final ValueChanged<List<GiroFile>>? onChanged;

  /// A instrução na área vazia, também lida pelo leitor de tela.
  final String? description;

  /// A ajuda abaixo da área.
  final String? helperText;

  /// Com texto, a área fica com erro e a mensagem toma o lugar da ajuda. Com `''`, só o erro.
  final String? errorText;

  /// O texto sob o ícone de erro, na área vazia (o `descriptionErrorMessage` do React).
  final String? descriptionErrorText;

  /// Os tipos aceitos, como no `accept` do HTML: `['image/*', '.pdf']`.
  final List<String>? accept;

  /// Aceita vários arquivos; sem isso, um novo troca o anterior.
  final bool multiple;

  /// O tamanho máximo de cada arquivo, em bytes (o `maxFileSize` do React).
  final int? maxFileSize;

  /// Quantos arquivos no máximo, com [multiple] (o `maxFilesQuantity` do React).
  final int? maxFiles;

  final bool enabled;

  /// Quantos caracteres do nome cabem na miniatura de um arquivo que não é imagem.
  static const int nameLength = 18;

  @override
  State<GiroFileUpload> createState() => _GiroFileUploadState();
}

class _GiroFileUploadState extends State<GiroFileUpload> {
  List<GiroFile> _own = const [];
  String? _internalError;
  bool _hovered = false;
  bool _focused = false;

  List<GiroFile> get _files => widget.files ?? _own;

  Future<void> _pick() async {
    if (!widget.enabled) return;
    final picked = await widget.onPick();
    if (!mounted || picked.isEmpty) return;
    _add(picked);
  }

  /// As regras do React: tira o que não serve, junta ou troca, corta no máximo e diz o erro
  /// (tipo antes de tamanho, tamanho antes de quantidade).
  void _add(List<GiroFile> picked) {
    final max = widget.maxFileSize;
    bool tooBig(GiroFile f) => max != null && (f.size ?? 0) > max;
    final valid = picked.where((f) => !tooBig(f) && _accepts(f, widget.accept)).toList();
    final merged = widget.multiple ? [..._files, ...valid] : valid.take(1).toList();
    final limit = widget.maxFiles;
    final limited = limit != null && widget.multiple ? merged.take(limit).toList() : merged;

    final typeError = picked.any((f) => !_accepts(f, widget.accept));
    final sizeError = picked.any(tooBig);
    final countError = limit != null && widget.multiple && merged.length > limit;
    setState(() {
      _internalError =
          typeError && sizeError
              ? 'Um ou mais arquivos possuem tipo ou tamanho inválido.'
              : typeError
              ? 'Um ou mais arquivos não são do tipo aceito.'
              : sizeError
              ? 'Um ou mais arquivos excedem o tamanho máximo permitido.'
              : countError
              ? 'Não é possível adicionar mais de $limit arquivo(s).'
              : null;
      if (widget.files == null) _own = limited;
    });
    widget.onChanged?.call(limited);
  }

  void _remove(int index) {
    final updated = [..._files]..removeAt(index);
    if (widget.files == null) setState(() => _own = updated);
    widget.onChanged?.call(updated);
  }

  @override
  Widget build(BuildContext context) {
    final s = GiroFileUploadSpec.of(context);
    final font = giroFont(context);
    final enabled = widget.enabled;
    final files = _files;
    final error = widget.errorText != null || _internalError != null;
    final given = widget.errorText;
    final helper =
        error ? (given != null && given.isNotEmpty ? given : _internalError ?? widget.helperText) : widget.helperText;

    final Color border;
    if (!enabled) {
      border = s.borderDisabled;
    } else if (error) {
      border = s.borderError;
    } else if (_hovered) {
      border = s.borderHover;
    } else {
      border = s.borderDefault;
    }

    final Widget content;
    if (files.isNotEmpty) {
      // Cada arquivo e cada "remover" num nó próprio: sem isso, eles se juntam ao aviso.
      content = Semantics(
        container: true,
        explicitChildNodes: true,
        liveRegion: true,
        label: '${files.length} arquivo${files.length == 1 ? '' : 's'} selecionado${files.length == 1 ? '' : 's'}',
        child: Wrap(
          alignment: WrapAlignment.center,
          spacing: GiroFileUploadSpec.gap,
          runSpacing: GiroFileUploadSpec.gap,
          children: [
            for (var i = 0; i < files.length; i++)
              _Thumb(file: files[i], spec: s, enabled: enabled, onRemove: () => _remove(i)),
          ],
        ),
      );
    } else {
      final alert = error;
      content = ExcludeSemantics(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            DecoratedBox(
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: alert ? s.alertIconBackground : s.iconBackground,
              ),
              child: Padding(
                padding: EdgeInsets.all(alert ? GiroFileUploadSpec.alertIconPadding : GiroFileUploadSpec.iconPadding),
                child: Icon(
                  alert ? FluentIcons.warning_24_regular : FluentIcons.document_add_24_regular,
                  size: GiroFileUploadSpec.iconSize,
                  color: alert ? s.alertIconColor : s.iconColor,
                ),
              ),
            ),
            if (alert ? widget.descriptionErrorText : widget.description case final text? when text.isNotEmpty) ...[
              const SizedBox(height: GiroFileUploadSpec.gap),
              Text(
                text,
                textAlign: TextAlign.center,
                style: font.copyWith(
                  fontSize: GiroFileUploadSpec.textFontSize,
                  fontWeight: GiroFileUploadSpec.textFontWeight,
                  color: alert ? s.alertTextColor : s.textColor,
                ),
              ),
            ],
          ],
        ),
      );
    }

    final zone = FocusableActionDetector(
      enabled: enabled,
      mouseCursor: enabled ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
      onShowHoverHighlight: (v) => setState(() => _hovered = v),
      onShowFocusHighlight: (v) => setState(() => _focused = v),
      actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => _pick())},
      child: Semantics(
        button: true,
        enabled: enabled,
        label: widget.description,
        hint: helper,
        child: GestureDetector(
          onTap: enabled ? _pick : null,
          child: CustomPaint(
            painter: _DashedBorder(
              color: border,
              width: GiroFileUploadSpec.borderWidth,
              radius: GiroFileUploadSpec.radius,
              solid: _focused,
            ),
            child: Container(
              width: double.infinity,
              constraints: const BoxConstraints(minHeight: GiroFileUploadSpec.minHeight),
              padding: const EdgeInsets.symmetric(
                vertical: GiroFileUploadSpec.paddingBlock,
                horizontal: GiroFileUploadSpec.paddingInline,
              ),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(GiroFileUploadSpec.radius),
                color: s.background,
              ),
              alignment: Alignment.center,
              child: content,
            ),
          ),
        ),
      ),
    );

    return Opacity(
      opacity: enabled ? 1 : GiroFileUploadSpec.disabledOpacity,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          // O contorno do foco fica por fora da área, sem mudar o tamanho (o `outline-offset`).
          Stack(
            clipBehavior: Clip.none,
            children: [
              zone,
              if (_focused)
                Positioned.fill(
                  left: -GiroFileUploadSpec.focusOutlineOffset - GiroFileUploadSpec.focusOutlineWidth,
                  top: -GiroFileUploadSpec.focusOutlineOffset - GiroFileUploadSpec.focusOutlineWidth,
                  right: -GiroFileUploadSpec.focusOutlineOffset - GiroFileUploadSpec.focusOutlineWidth,
                  bottom: -GiroFileUploadSpec.focusOutlineOffset - GiroFileUploadSpec.focusOutlineWidth,
                  child: IgnorePointer(
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        border: Border.all(color: s.focusOutlineColor, width: GiroFileUploadSpec.focusOutlineWidth),
                        borderRadius: BorderRadius.circular(
                          GiroFileUploadSpec.radius + GiroFileUploadSpec.focusOutlineOffset,
                        ),
                      ),
                    ),
                  ),
                ),
            ],
          ),
          if (helper != null && helper.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(top: GiroFileUploadSpec.helperPaddingTop),
              child: Semantics(
                liveRegion: error,
                child: Text(
                  helper,
                  style: font.copyWith(
                    fontSize: GiroFileUploadSpec.helperFontSize,
                    fontWeight: GiroFileUploadSpec.helperFontWeight,
                    color: error ? s.helperErrorColor : s.helperColor,
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

/// A miniatura de um arquivo: a imagem, ou o ícone com o nome; e o botão de remover.
class _Thumb extends StatefulWidget {
  const _Thumb({required this.file, required this.spec, required this.enabled, required this.onRemove});

  final GiroFile file;
  final GiroFileUploadSpec spec;
  final bool enabled;
  final VoidCallback onRemove;

  @override
  State<_Thumb> createState() => _ThumbState();
}

class _ThumbState extends State<_Thumb> {
  bool _hovered = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final s = widget.spec;
    final file = widget.file;
    final bytes = file.bytes;
    // Como no React, o remover aparece com o mouse em cima ou com o foco. Sem mouse (toque),
    // fica sempre à mostra: não há hover para revelar.
    final mouse = RendererBinding.instance.mouseTracker.mouseIsConnected;
    final showRemove = _hovered || _focused || !mouse;

    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      child: SizedBox.square(
        dimension: GiroFileUploadSpec.thumbSize,
        child: Stack(
          children: [
            Positioned.fill(
              child: ClipRRect(
                borderRadius: BorderRadius.circular(GiroFileUploadSpec.radius),
                child: ColoredBox(
                  color: s.thumbBackground,
                  child:
                      file.isImage && bytes != null
                          ? Image.memory(bytes, fit: BoxFit.cover, semanticLabel: file.name)
                          : Padding(
                            padding: const EdgeInsets.all(GiroFileUploadSpec.thumbPadding),
                            child: Semantics(
                              label: file.name,
                              child: ExcludeSemantics(
                                child: Column(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    Icon(
                                      FluentIcons.document_24_regular,
                                      size: GiroFileUploadSpec.iconSize,
                                      color: s.thumbIconColor,
                                    ),
                                    const SizedBox(height: GiroFileUploadSpec.gap),
                                    // O nome fica com o espaço que sobra, como o corte do React.
                                    Flexible(
                                      child: Text(
                                        _shortName(file.name, GiroFileUpload.nameLength),
                                        textAlign: TextAlign.center,
                                        maxLines: 2,
                                        overflow: TextOverflow.ellipsis,
                                        style: giroFont(context).copyWith(
                                          fontSize: GiroFileUploadSpec.thumbNameFontSize,
                                          fontWeight: GiroFileUploadSpec.thumbNameFontWeight,
                                          color: s.thumbNameColor,
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                          ),
                ),
              ),
            ),
            Positioned(
              top: GiroFileUploadSpec.removeOffset,
              right: GiroFileUploadSpec.removeOffset,
              child: Opacity(
                opacity: showRemove ? 1 : 0,
                child: FocusableActionDetector(
                  enabled: widget.enabled,
                  mouseCursor: SystemMouseCursors.click,
                  onShowFocusHighlight: (v) => setState(() => _focused = v),
                  actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onRemove())},
                  child: Semantics(
                    container: true,
                    button: true,
                    label: 'Remover ${file.name}',
                    child: GestureDetector(
                      onTap: widget.enabled && showRemove ? widget.onRemove : null,
                      child: Container(
                        width: GiroFileUploadSpec.removeSize,
                        height: GiroFileUploadSpec.removeSize,
                        padding: const EdgeInsets.all(GiroFileUploadSpec.removePadding),
                        decoration: BoxDecoration(shape: BoxShape.circle, color: s.removeBackground),
                        child: Icon(
                          FluentIcons.dismiss_16_regular,
                          size: GiroFileUploadSpec.removeIconSize,
                          color: s.removeColor,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// A borda tracejada da área (o `border: dashed` do CSS); com foco, contínua.
class _DashedBorder extends CustomPainter {
  const _DashedBorder({required this.color, required this.width, required this.radius, required this.solid});

  final Color color;
  final double width;
  final double radius;
  final bool solid;

  /// O traço e o vão do `dashed` dos navegadores: três vezes a espessura.
  static const double _dash = 3;

  @override
  void paint(Canvas canvas, Size size) {
    final paint =
        Paint()
          ..color = color
          ..strokeWidth = width
          ..style = PaintingStyle.stroke;
    final rect = RRect.fromRectAndRadius((Offset.zero & size).deflate(width / 2), Radius.circular(radius));
    if (solid) {
      canvas.drawRRect(rect, paint);
      return;
    }
    final step = _dash * width;
    for (final metric in (Path()..addRRect(rect)).computeMetrics()) {
      for (var d = 0.0; d < metric.length; d += 2 * step) {
        canvas.drawPath(metric.extractPath(d, d + step), paint);
      }
    }
  }

  @override
  bool shouldRepaint(_DashedBorder old) =>
      old.color != color || old.width != width || old.radius != radius || old.solid != solid;
}

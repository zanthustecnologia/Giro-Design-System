import 'package:flutter/material.dart';

import '../../src/giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../../types/giro_types.dart';

/// O Avatar do Giro: o círculo do React com a foto, ou, sem ela, as iniciais ou um ícone.
///
/// ```dart
/// GiroAvatar(text: 'AM')
/// GiroAvatar(image: NetworkImage(foto), text: 'AM', size: GiroSize.sm)
/// const GiroAvatar(icon: FluentIcons.person_24_regular)
/// ```
///
/// Enquanto a foto carrega, ou se ela falhar, aparecem o ícone ou o texto, como no React.
class GiroAvatar extends StatelessWidget {
  const GiroAvatar({
    this.text,
    this.icon,
    this.image,
    this.size = GiroSize.lg,
    this.semanticLabel,
    super.key,
  }) : assert(size == GiroSize.lg || size == GiroSize.sm, 'O Avatar tem os tamanhos lg e sm');

  /// As iniciais. Só os dois primeiros caracteres aparecem.
  final String? text;

  /// O ícone, no lugar do texto (Fluent).
  final IconData? icon;

  /// A foto (o `src` do React).
  final ImageProvider? image;

  /// `GiroSize.lg` ou `GiroSize.sm`.
  final GiroSize size;

  /// O nome lido pelo leitor de tela. Sem ele, o texto.
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final s = GiroAvatarSpec.of(context);
    final lg = size == GiroSize.lg;
    final dimension = lg ? GiroAvatarSpec.lgSize : GiroAvatarSpec.smSize;
    final initials = text == null ? null : String.fromCharCodes(text!.runes.take(2));

    final fallback = Center(
      child: icon != null
          ? Icon(icon, size: lg ? GiroAvatarSpec.lgIconSize : GiroAvatarSpec.smIconSize, color: s.color)
          : Text(
              initials ?? '',
              style: giroFont(context).copyWith(
                fontSize: lg ? GiroAvatarSpec.lgFontSize : GiroAvatarSpec.smFontSize,
                fontWeight: GiroAvatarSpec.fontWeight,
                color: s.color,
              ),
            ),
    );

    return Semantics(
      label: semanticLabel ?? text,
      image: image != null,
      child: ExcludeSemantics(
        child: SizedBox.square(
          dimension: dimension,
          child: ClipRRect(
            borderRadius: BorderRadius.circular(GiroAvatarSpec.radius),
            child: ColoredBox(
              color: s.background,
              child: image == null
                  ? fallback
                  : Image(
                      image: image!,
                      fit: BoxFit.cover,
                      width: dimension,
                      height: dimension,
                      frameBuilder: (context, child, frame, sync) => frame == null && !sync ? fallback : child,
                      errorBuilder: (context, error, stack) => fallback,
                    ),
            ),
          ),
        ),
      ),
    );
  }
}

import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

// Os estilos dos botões do Giro, a partir do GiroButtonSpec. O applyGiroTheme os usa nos temas
// do FilledButton, OutlinedButton e TextButton, e o GiroButton também, para sair igual com ou
// sem o tema.
//
// O foco é uma borda por fora do botão, na largura do anel do Giro. O Flutter não tem o
// afastamento (outline-offset) do CSS.

/// Botão principal (`filled`): a cor da marca.
ButtonStyle giroFilledButtonStyle(GiroButtonSpec s, TextStyle font) => _base(
      s,
      font,
      background: _states(
        normal: s.filledBackgroundDefault,
        hover: s.filledBackgroundHover,
        pressed: s.filledBackgroundPressed,
        disabled: s.filledBackgroundDisabled,
      ),
      foreground: _states(normal: s.filledColorDefault, disabled: s.filledColorDisabled),
      padding: GiroButtonSpec.lgPaddingInline,
    );

/// Botão secundário (`outlined`): fundo da superfície e borda.
ButtonStyle giroOutlinedButtonStyle(GiroButtonSpec s, TextStyle font) => _base(
      s,
      font,
      background: _states(
        normal: s.outlinedBackgroundDefault,
        hover: s.outlinedBackgroundHover,
        pressed: s.outlinedBackgroundPressed,
        disabled: s.outlinedBackgroundDisabled,
      ),
      foreground: _states(normal: s.outlinedColorDefault, disabled: s.outlinedColorDisabled),
      padding: GiroButtonSpec.lgPaddingInline,
      border: (states) => BorderSide(
        color: states.contains(WidgetState.disabled) ? s.outlinedBorderDisabled : s.outlinedBorderDefault,
        width: GiroButtonSpec.outlinedBorderWidth,
      ),
    );

/// Botão de texto (`text`): sem fundo até o hover.
ButtonStyle giroTextButtonStyle(GiroButtonSpec s, TextStyle font) => _base(
      s,
      font,
      background: _states(
        normal: Colors.transparent,
        hover: s.textBackgroundHover,
        pressed: s.textBackgroundPressed,
        disabled: Colors.transparent,
      ),
      foreground: _states(normal: s.textColorDefault, disabled: s.textColorDisabled),
      padding: GiroButtonSpec.textLgPaddingInline,
    );

/// Botão de barra (`GiroButton.bar`): sem fundo até o hover, como o de texto, mas o ícone no
/// tamanho e na cor do `IconTheme` em volta. No `AppBar`, são os do token `appBar.icon`.
ButtonStyle giroBarButtonStyle(GiroButtonSpec s, TextStyle font, IconThemeData icons) => _base(
      s,
      font,
      background: _states(
        normal: Colors.transparent,
        hover: s.textBackgroundHover,
        pressed: s.textBackgroundPressed,
        disabled: Colors.transparent,
      ),
      foreground: _states(normal: icons.color ?? s.textColorDefault, disabled: s.textColorDisabled),
      padding: 0,
    ).copyWith(iconSize: WidgetStatePropertyAll(icons.size ?? GiroButtonSpec.iconSize));

/// O `IconButton` que o Material desenha por dentro (o voltar e o menu do `AppBar`, o limpar
/// do campo) com a forma do `GiroButton.bar`: o quadrado do botão só com ícone, o canto do
/// botão e o fundo do de texto no hover e no toque, no lugar do círculo do Material. A cor e o
/// tamanho do ícone seguem o `IconTheme` em volta, como no Material.
ButtonStyle giroIconButtonStyle(GiroButtonSpec s) {
  final background = _states(
    normal: Colors.transparent,
    hover: s.textBackgroundHover,
    pressed: s.textBackgroundPressed,
    disabled: Colors.transparent,
  );
  return ButtonStyle(
    backgroundColor: background,
    overlayColor: const WidgetStatePropertyAll(Colors.transparent),
    side: WidgetStateProperty.resolveWith(
      (states) => states.contains(WidgetState.focused)
          ? BorderSide(
              color: s.focusOutlineColor,
              width: GiroButtonSpec.focusOutlineWidth,
              strokeAlign: BorderSide.strokeAlignOutside,
            )
          : null,
    ),
    shape: const WidgetStatePropertyAll(
      RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(GiroButtonSpec.radius))),
    ),
    minimumSize: const WidgetStatePropertyAll(Size.square(GiroButtonSpec.lgIconSize)),
    padding: const WidgetStatePropertyAll(EdgeInsets.zero),
  );
}

WidgetStateProperty<Color> _states({
  required Color normal,
  required Color disabled,
  Color? hover,
  Color? pressed,
}) =>
    WidgetStateProperty.resolveWith((states) {
      if (states.contains(WidgetState.disabled)) return disabled;
      if (states.contains(WidgetState.pressed)) return pressed ?? normal;
      if (states.contains(WidgetState.hovered)) return hover ?? normal;
      return normal;
    });

ButtonStyle _base(
  GiroButtonSpec s,
  TextStyle font, {
  required WidgetStateProperty<Color> background,
  required WidgetStateProperty<Color> foreground,
  required double padding,
  BorderSide? Function(Set<WidgetState> states)? border,
}) {
  final focus = BorderSide(
    color: s.focusOutlineColor,
    width: GiroButtonSpec.focusOutlineWidth,
    strokeAlign: BorderSide.strokeAlignOutside,
  );
  return ButtonStyle(
    textStyle: WidgetStatePropertyAll(
      font.copyWith(fontSize: GiroButtonSpec.fontSize, fontWeight: GiroButtonSpec.fontWeight),
    ),
    backgroundColor: background,
    foregroundColor: foreground,
    iconColor: foreground,
    iconSize: const WidgetStatePropertyAll(GiroButtonSpec.iconSize),
    // O fundo já muda em cada estado: sem a camada extra do Material.
    overlayColor: const WidgetStatePropertyAll(Colors.transparent),
    side: WidgetStateProperty.resolveWith((states) {
      if (states.contains(WidgetState.focused)) return focus;
      return border?.call(states);
    }),
    shape: const WidgetStatePropertyAll(
      RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(GiroButtonSpec.radius))),
    ),
    elevation: const WidgetStatePropertyAll(0),
    minimumSize: const WidgetStatePropertyAll(Size(GiroButtonSpec.lgMinWidth, GiroButtonSpec.lgHeight)),
    maximumSize: const WidgetStatePropertyAll(Size(double.infinity, GiroButtonSpec.lgHeight)),
    padding: WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: padding)),
    tapTargetSize: MaterialTapTargetSize.shrinkWrap,
    // A altura é a do token: no web e no desktop a densidade compacta do Material tiraria 8 px.
    visualDensity: VisualDensity.standard,
  );
}

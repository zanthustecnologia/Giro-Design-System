import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// A caixa dos menus do Material (`MenuAnchor`, `MenuBar`, `DropdownMenu`), a partir do
/// GiroMenuSpec: fundo, borda, raio, espaço interno e largura mínima do Menu do React.
MenuStyle giroMenuStyle(GiroMenuSpec s) => MenuStyle(
      backgroundColor: WidgetStatePropertyAll(s.background),
      surfaceTintColor: const WidgetStatePropertyAll(Colors.transparent),
      shadowColor: WidgetStatePropertyAll(_shadow.color.withValues(alpha: 1)),
      elevation: WidgetStatePropertyAll(_elevation),
      shape: WidgetStatePropertyAll(_shape(s)),
      padding: const WidgetStatePropertyAll(EdgeInsets.all(GiroMenuSpec.padding)),
      minimumSize: const WidgetStatePropertyAll(Size(GiroMenuSpec.minWidth, 0)),
      // Sem isto, a densidade compacta do desktop e da web tira 8 px da largura mínima.
      visualDensity: VisualDensity.standard,
    );

/// Os itens dos menus do Material (`MenuItemButton`, `SubmenuButton`), como os do Menu do
/// React: altura, espaço lateral, texto, ícone e o fundo de hover.
ButtonStyle giroMenuItemStyle(GiroMenuSpec s, TextStyle font) {
  final disabled = WidgetStateProperty.resolveWith<Color?>(
    (states) => states.contains(WidgetState.disabled) ? s.itemColorDisabled : s.itemColor,
  );
  return ButtonStyle(
    minimumSize: const WidgetStatePropertyAll(Size(0, GiroMenuSpec.itemHeight)),
    padding: const WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: GiroMenuSpec.itemPaddingInline)),
    textStyle: WidgetStatePropertyAll(_itemText(font)),
    foregroundColor: disabled,
    iconColor: WidgetStateProperty.resolveWith<Color?>(
      (states) => states.contains(WidgetState.disabled) ? s.itemIconColorDisabled : s.itemIconColor,
    ),
    iconSize: const WidgetStatePropertyAll(GiroTokens.sizeIconSm),
    backgroundColor: WidgetStateProperty.resolveWith<Color?>((states) {
      if (states.contains(WidgetState.disabled)) return null;
      final active = states.contains(WidgetState.hovered) ||
          states.contains(WidgetState.focused) ||
          states.contains(WidgetState.pressed);
      return active ? s.itemBackgroundHover : null;
    }),
    overlayColor: const WidgetStatePropertyAll(Colors.transparent),
    shape: const WidgetStatePropertyAll(
      RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(GiroMenuSpec.radius))),
    ),
    visualDensity: VisualDensity.standard,
    // Com a área de toque do Material, o item cresce para 48 px; o do React tem itemHeight.
    tapTargetSize: MaterialTapTargetSize.shrinkWrap,
  );
}

/// O menu do `PopupMenuButton`, com a mesma caixa e o mesmo texto do Menu do React.
PopupMenuThemeData giroPopupMenuTheme(GiroMenuSpec s, TextStyle font) => PopupMenuThemeData(
      color: s.background,
      surfaceTintColor: Colors.transparent,
      shadowColor: _shadow.color.withValues(alpha: 1),
      elevation: _elevation,
      shape: _shape(s),
      menuPadding: const EdgeInsets.all(GiroMenuSpec.padding),
      labelTextStyle: WidgetStateProperty.resolveWith<TextStyle?>(
        (states) => _itemText(font).copyWith(
          color: states.contains(WidgetState.disabled) ? s.itemColorDisabled : s.itemColor,
        ),
      ),
      iconColor: s.itemIconColor,
      iconSize: GiroTokens.sizeIconSm,
    );

TextStyle _itemText(TextStyle font) =>
    font.copyWith(fontSize: GiroMenuSpec.itemFontSize, fontWeight: GiroMenuSpec.itemFontWeight);

OutlinedBorder _shape(GiroMenuSpec s) => RoundedRectangleBorder(
      borderRadius: const BorderRadius.all(Radius.circular(GiroMenuSpec.radius)),
      side: BorderSide(color: s.border, width: GiroMenuSpec.borderWidth),
    );

/// A sombra do Menu do React é `shadow.overlay`. O Material não desenha um box-shadow nos
/// menus, só a sombra da elevação: a elevação usada é a metade do desfoque do token, a que
/// mais se aproxima dele.
BoxShadow get _shadow => GiroTokens.shadowOverlay.first;
double get _elevation => _shadow.blurRadius / 2;

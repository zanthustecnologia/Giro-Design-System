import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../src/giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../badge/badge_theme.dart';
import '../buttons/button_theme.dart';
import '../buttons/giro_button.dart';
import '../checkbox/checkbox_theme.dart';
import '../search/giro_search.dart';

/// Um item do [GiroFilter].
@immutable
class GiroFilterItem {
  const GiroFilterItem({required this.id, required this.text, this.icon, this.disabled = false});

  /// O identificador, devolvido no `onApply`.
  final String id;

  /// O texto do item.
  final String text;

  /// O ícone à esquerda do texto (Fluent).
  final IconData? icon;

  /// Não deixa escolher o item.
  final bool disabled;
}

/// O que o filtro escolhe: um item, vários itens ou uma data (o `type` do React).
enum GiroFilterType { single, multiple, calendar }

/// O Filter do Giro: um botão que abre a escolha do filtro, como o Filter do React.
///
/// No Flutter, a lista abre num bottom sheet (no React, num Popover) e a data no `showDatePicker`.
///
/// ```dart
/// GiroFilter(
///   text: 'Categoria',
///   items: const [
///     GiroFilterItem(id: 'bebidas', text: 'Bebidas'),
///     GiroFilterItem(id: 'mercearia', text: 'Mercearia'),
///   ],
///   selectedIds: _categorias,
///   onApply: (ids) => setState(() => _categorias = ids),
/// )
/// ```
///
/// [GiroFilter.combined] junta vários filtros num bottom sheet com conteúdo livre (no React, o
/// `mode="combined"`, num Drawer).
abstract class GiroFilter extends StatefulWidget {
  const GiroFilter._({super.key});

  /// O filtro de uma lista (um ou vários itens) ou de uma data.
  const factory GiroFilter({
    required String text,
    Key? key,
    List<GiroFilterItem> items,
    GiroFilterType type,
    List<String> selectedIds,
    ValueChanged<List<String>>? onApply,
    String placeholder,
    bool enableSearch,
    String? title,
    IconData? icon,
    GiroButtonVariant variant,
    VoidCallback? onOpen,
    VoidCallback? onClose,
    DateTime? selectedDate,
    ValueChanged<DateTime>? onDateSelect,
    VoidCallback? onClearDate,
    DateTime? minDate,
    DateTime? maxDate,
    bool enabled,
  }) = _ListFilter;

  /// Vários filtros juntos: o conteúdo é do app, e o bottom sheet traz "Limpar" e "Aplicar".
  const factory GiroFilter.combined({
    required Widget child,
    Key? key,
    String text,
    String title,
    Widget? headerContent,
    int appliedCount,
    VoidCallback? onApply,
    VoidCallback? onClear,
    IconData? icon,
    GiroButtonVariant variant,
    VoidCallback? onOpen,
    VoidCallback? onClose,
    bool enabled,
  }) = _CombinedFilter;

  /// Sem mínimo e máximo, os limites do `showDatePicker` (o calendário do React não tem limite).
  static final DateTime firstDate = DateTime(1900);
  static final DateTime lastDate = DateTime(2100);
}

class _ListFilter extends GiroFilter {
  const _ListFilter({
    required this.text,
    super.key,
    this.items = const [],
    this.type = GiroFilterType.multiple,
    this.selectedIds = const [],
    this.onApply,
    this.placeholder = 'Selecionar...',
    this.enableSearch = false,
    this.title,
    this.icon,
    this.variant = GiroButtonVariant.outlined,
    this.onOpen,
    this.onClose,
    this.selectedDate,
    this.onDateSelect,
    this.onClearDate,
    this.minDate,
    this.maxDate,
    this.enabled = true,
  }) : super._();

  final String text;
  final List<GiroFilterItem> items;
  final GiroFilterType type;
  final List<String> selectedIds;
  final ValueChanged<List<String>>? onApply;
  final String placeholder;
  final bool enableSearch;
  final String? title;
  final IconData? icon;
  final GiroButtonVariant variant;
  final VoidCallback? onOpen;
  final VoidCallback? onClose;
  final DateTime? selectedDate;
  final ValueChanged<DateTime>? onDateSelect;
  final VoidCallback? onClearDate;
  final DateTime? minDate;
  final DateTime? maxDate;
  final bool enabled;

  @override
  State<_ListFilter> createState() => _ListFilterState();
}

class _ListFilterState extends State<_ListFilter> {
  bool get _calendar => widget.type == GiroFilterType.calendar;

  Future<void> _open() async {
    widget.onOpen?.call();
    if (_calendar) {
      final first = widget.minDate ?? GiroFilter.firstDate;
      final last = widget.maxDate ?? GiroFilter.lastDate;
      final today = DateUtils.dateOnly(DateTime.now());
      var initial = widget.selectedDate ?? today;
      if (initial.isBefore(first)) initial = first;
      if (initial.isAfter(last)) initial = last;
      final picked = await showDatePicker(context: context, initialDate: initial, firstDate: first, lastDate: last);
      widget.onClose?.call();
      if (picked != null) widget.onDateSelect?.call(picked);
      return;
    }
    await _showFilterSheet(
      context,
      (context) => _ListSheet(
        title: widget.title ?? widget.text,
        items: widget.items,
        multiple: widget.type == GiroFilterType.multiple,
        initial: widget.selectedIds,
        search: widget.enableSearch || widget.items.length > 4,
        placeholder: widget.placeholder,
        onApply: (ids) => widget.onApply?.call(ids),
      ),
    );
    widget.onClose?.call();
  }

  @override
  Widget build(BuildContext context) {
    final ids = widget.selectedIds;
    final date = widget.selectedDate;
    String label = widget.text;
    String? badge;
    if (_calendar) {
      if (date != null) label = MaterialLocalizations.of(context).formatCompactDate(date);
    } else if (ids.isNotEmpty) {
      label = widget.items.where((i) => i.id == ids.first).firstOrNull?.text ?? ids.first;
      if (ids.length > 1) badge = '+${ids.length - 1}';
    }

    final button = _FilterButton(
      label: label,
      leading: widget.icon,
      trailing: _calendar ? FluentIcons.calendar_16_regular : FluentIcons.chevron_down_16_regular,
      badge: badge,
      variant: widget.variant,
      onPressed: widget.enabled ? _open : null,
    );
    final clear = widget.onClearDate;
    if (!_calendar || date == null || clear == null) return button;
    return Row(
      mainAxisSize: MainAxisSize.min,
      spacing: GiroButtonSpec.gap,
      children: [
        button,
        GiroButton.text(
          text: 'Limpar data',
          iconOnly: true,
          icon: const Icon(FluentIcons.dismiss_16_regular),
          disable: !widget.enabled,
          onPressed: widget.enabled ? clear : null,
        ),
      ],
    );
  }
}

class _CombinedFilter extends GiroFilter {
  const _CombinedFilter({
    required this.child,
    super.key,
    this.text = 'Filtrar',
    this.title = 'Filtrar',
    this.headerContent,
    this.appliedCount = 0,
    this.onApply,
    this.onClear,
    this.icon,
    this.variant = GiroButtonVariant.outlined,
    this.onOpen,
    this.onClose,
    this.enabled = true,
  }) : super._();

  final Widget child;
  final String text;
  final String title;
  final Widget? headerContent;
  final int appliedCount;
  final VoidCallback? onApply;
  final VoidCallback? onClear;
  final IconData? icon;
  final GiroButtonVariant variant;
  final VoidCallback? onOpen;
  final VoidCallback? onClose;
  final bool enabled;

  @override
  State<_CombinedFilter> createState() => _CombinedFilterState();
}

class _CombinedFilterState extends State<_CombinedFilter> {
  Future<void> _open() async {
    widget.onOpen?.call();
    await _showFilterSheet(
      context,
      (context) => _Sheet(
        title: widget.title,
        headerContent: widget.headerContent,
        footerPadding: const EdgeInsets.symmetric(
          vertical: GiroFilterSpec.footerPaddingBlock,
          horizontal: GiroFilterSpec.footerPaddingInline,
        ),
        onClear: () => widget.onClear?.call(),
        onApply: () {
          widget.onApply?.call();
          Navigator.of(context).pop();
        },
        body: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: GiroFilterSpec.footerPaddingInline),
          child: widget.child,
        ),
      ),
    );
    widget.onClose?.call();
  }

  @override
  Widget build(BuildContext context) {
    return _FilterButton(
      label: widget.text,
      leading: widget.icon ?? FluentIcons.filter_16_regular,
      badge: widget.appliedCount > 0 ? '${widget.appliedCount}' : null,
      variant: widget.variant,
      onPressed: widget.enabled ? _open : null,
    );
  }
}

/// Abre o bottom sheet do filtro: acompanha o conteúdo até a fração da janela do token.
Future<void> _showFilterSheet(BuildContext context, WidgetBuilder builder) {
  final s = GiroFilterSpec.of(context);
  return showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    showDragHandle: true,
    backgroundColor: s.background,
    constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * GiroFilterSpec.sheetMaxHeight),
    builder: builder,
  );
}

/// O botão do filtro: ícone, texto, badge e o ícone do fim, no estilo do GiroButton.
class _FilterButton extends StatelessWidget {
  const _FilterButton({
    required this.label,
    required this.variant,
    required this.onPressed,
    this.leading,
    this.trailing,
    this.badge,
  });

  final String label;
  final IconData? leading;
  final IconData? trailing;
  final String? badge;
  final GiroButtonVariant variant;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) {
    final spec = GiroButtonSpec.of(context);
    final font = giroFont(context);
    final child = Row(
      mainAxisSize: MainAxisSize.min,
      spacing: GiroButtonSpec.gap,
      children: [
        if (leading != null) Icon(leading, size: GiroButtonSpec.iconSize),
        Flexible(child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis)),
        if (badge != null)
          BadgeTheme(
            data: giroBadgeTheme(GiroBadgeSpec.of(context), font),
            child: Badge(label: Text(badge!)),
          ),
        if (trailing != null) Icon(trailing, size: GiroButtonSpec.iconSize),
      ],
    );
    return switch (variant) {
      GiroButtonVariant.filled =>
        FilledButton(style: giroFilledButtonStyle(spec, font), onPressed: onPressed, child: child),
      GiroButtonVariant.outlined =>
        OutlinedButton(style: giroOutlinedButtonStyle(spec, font), onPressed: onPressed, child: child),
      GiroButtonVariant.text => TextButton(style: giroTextButtonStyle(spec, font), onPressed: onPressed, child: child),
    };
  }
}

/// O bottom sheet do filtro: título, fechar, o corpo e o rodapé com "Limpar" e "Aplicar".
class _Sheet extends StatelessWidget {
  const _Sheet({
    required this.title,
    required this.body,
    required this.onClear,
    required this.onApply,
    required this.footerPadding,
    this.headerContent,
    this.search,
  });

  final String title;
  final Widget? headerContent;
  final Widget? search;
  final Widget body;
  final VoidCallback onClear;
  final VoidCallback onApply;
  final EdgeInsets footerPadding;

  @override
  Widget build(BuildContext context) {
    final drawer = GiroDrawerSpec.of(context);
    return Padding(
      // O teclado da busca não cobre a lista nem o rodapé.
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: GiroFilterSpec.padding),
            child: Row(
              spacing: GiroDrawerSpec.headerGap,
              children: [
                Expanded(
                  child: Semantics(
                    header: true,
                    child: Text(
                      title,
                      style: giroFont(context).copyWith(
                        fontSize: GiroDrawerSpec.titleFontSize,
                        fontWeight: GiroDrawerSpec.titleFontWeight,
                        color: drawer.titleColor,
                      ),
                    ),
                  ),
                ),
                if (headerContent != null) headerContent!,
                GiroButton.outlined(
                  text: MaterialLocalizations.of(context).closeButtonLabel,
                  iconOnly: true,
                  icon: const Icon(FluentIcons.dismiss_16_regular),
                  onPressed: () => Navigator.of(context).pop(),
                ),
              ],
            ),
          ),
          if (search != null)
            Padding(
              padding: const EdgeInsets.fromLTRB(
                GiroFilterSpec.padding,
                GiroFilterSpec.searchPaddingTop,
                GiroFilterSpec.padding,
                GiroFilterSpec.searchPadding,
              ),
              child: search,
            ),
          Flexible(
            child: Padding(
              padding: const EdgeInsets.only(top: GiroFilterSpec.listGap),
              child: body,
            ),
          ),
          Padding(
            padding: footerPadding,
            child: Row(
              spacing: GiroFilterSpec.footerGap,
              children: [
                Expanded(child: GiroButton.outlined(text: 'Limpar', fullWidth: true, onPressed: onClear)),
                Expanded(child: GiroButton.filled(text: 'Aplicar', fullWidth: true, onPressed: onApply)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// A lista do filtro, com a busca e a escolha que só vale ao aplicar.
class _ListSheet extends StatefulWidget {
  const _ListSheet({
    required this.title,
    required this.items,
    required this.multiple,
    required this.initial,
    required this.search,
    required this.placeholder,
    required this.onApply,
  });

  final String title;
  final List<GiroFilterItem> items;
  final bool multiple;
  final List<String> initial;
  final bool search;
  final String placeholder;
  final ValueChanged<List<String>> onApply;

  @override
  State<_ListSheet> createState() => _ListSheetState();
}

class _ListSheetState extends State<_ListSheet> {
  late final Set<String> _selected = {...widget.initial};
  String _query = '';

  void _toggle(GiroFilterItem item) {
    if (item.disabled) return;
    setState(() {
      if (widget.multiple) {
        _selected.contains(item.id) ? _selected.remove(item.id) : _selected.add(item.id);
      } else {
        final was = _selected.contains(item.id);
        _selected.clear();
        if (!was) _selected.add(item.id);
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final s = GiroFilterSpec.of(context);
    final font = giroFont(context);
    final query = _query.trim().toLowerCase();
    final visible =
        query.isEmpty ? widget.items : widget.items.where((i) => i.text.toLowerCase().contains(query)).toList();

    return _Sheet(
      title: widget.title,
      footerPadding: const EdgeInsets.all(GiroFilterSpec.padding),
      search: widget.search
          ? GiroSearch(placeholder: widget.placeholder, onSearch: (q) => setState(() => _query = q))
          : null,
      onClear: () {
        setState(_selected.clear);
        widget.onApply(const []);
      },
      onApply: () {
        widget.onApply([for (final i in widget.items) if (_selected.contains(i.id)) i.id]);
        Navigator.of(context).pop();
      },
      body: CheckboxTheme(
        data: giroCheckboxTheme(GiroCheckboxSpec.of(context)),
        child: ListView(
          shrinkWrap: true,
          padding: const EdgeInsets.symmetric(horizontal: GiroFilterSpec.padding),
          children: [
            if (visible.isEmpty)
              Semantics(
                liveRegion: true,
                child: Padding(
                  padding: const EdgeInsets.symmetric(vertical: GiroFilterSpec.feedbackPaddingBlock),
                  child: Text(
                    'Nenhum resultado encontrado',
                    textAlign: TextAlign.center,
                    style: font.copyWith(
                      fontSize: GiroFilterSpec.feedbackFontSize,
                      fontStyle: FontStyle.italic,
                      color: s.feedbackColor,
                    ),
                  ),
                ),
              ),
            for (final item in visible)
              _Item(
                item: item,
                selected: _selected.contains(item.id),
                multiple: widget.multiple,
                onTap: () => _toggle(item),
              ),
          ],
        ),
      ),
    );
  }
}

class _Item extends StatelessWidget {
  const _Item({required this.item, required this.selected, required this.multiple, required this.onTap});

  final GiroFilterItem item;
  final bool selected;
  final bool multiple;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final s = GiroFilterSpec.of(context);
    final enabled = !item.disabled;
    return Opacity(
      opacity: enabled ? 1 : GiroFilterSpec.itemDisabledOpacity,
      child: Semantics(
        selected: selected,
        checked: multiple ? selected : null,
        inMutuallyExclusiveGroup: multiple ? null : true,
        enabled: enabled,
        child: Material(
          type: MaterialType.transparency,
          child: InkWell(
            onTap: enabled ? onTap : null,
            borderRadius: BorderRadius.circular(GiroFilterSpec.radius),
            splashFactory: NoSplash.splashFactory,
            overlayColor: WidgetStateProperty.resolveWith(
              (states) => states.contains(WidgetState.hovered) || states.contains(WidgetState.focused)
                  ? s.itemBackgroundHover
                  : Colors.transparent,
            ),
            child: SizedBox(
              height: GiroFilterSpec.itemHeight,
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: GiroFilterSpec.itemPaddingInline),
                child: Row(
                  spacing: GiroFilterSpec.itemGap,
                  children: [
                    if (multiple)
                      ExcludeSemantics(
                        child: Checkbox(value: selected, onChanged: enabled ? (_) => onTap() : null),
                      ),
                    if (item.icon != null) Icon(item.icon, size: GiroFilterSpec.itemIconSize, color: s.itemIconColor),
                    Expanded(
                      child: Text(
                        item.text,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: giroFont(context).copyWith(
                          fontSize: GiroFilterSpec.itemFontSize,
                          fontWeight: GiroFilterSpec.itemFontWeight,
                          color: selected ? s.itemColorSelected : s.itemColor,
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
    );
  }
}

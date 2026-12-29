import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import '../../giro_font.dart';
import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import '../../giro_field.dart';
import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';
import '../bottom_sheet/giro_bottom_sheet.dart';

enum GiroSelectVariant { text, icon, checkbox }

class GiroSelectItem<T> {
  const GiroSelectItem({
    required this.value,
    required this.label,
    this.subTitle,
    this.icon,
  });

  final T value;
  final String label;
  final String? subTitle;
  final Widget? icon;
}

class GiroSelect<T> extends StatefulWidget {
  const GiroSelect({
    required this.items,
    super.key,
    this.variant = GiroSelectVariant.text,
    this.label,
    this.hintText,
    this.errorText,
    this.helperText,
    this.required = false,
    this.enabled = true,
    this.selections = const [],
    this.onSelected,
    this.width,
    this.validator,
    this.onSaved,
  });

  final GiroSelectVariant variant;
  final String? label;
  final String? hintText;
  final String? errorText;
  final String? helperText;
  final bool required;
  final bool enabled;

  /// Os valores escolhidos: iniciam o Select e, quando o pai passa outra
  /// lista (outra escolha, ou vazia para limpar o campo), o Select passa a mostrá-la.
  final List<T> selections;
  final List<GiroSelectItem<T>> items;
  final ValueChanged<List<T>>? onSelected;
  final double? width;

  /// Dentro de um [Form], `validate()` chama com as escolhas; o que voltar é o erro abaixo do
  /// campo (`null` é válido). O [errorText], quando vem, tem a preferência.
  final FormFieldValidator<List<T>>? validator;

  /// Dentro de um [Form], `save()` chama com as escolhas.
  final FormFieldSetter<List<T>>? onSaved;

  @override
  State<GiroSelect<T>> createState() => _GiroSelectState<T>();
}

class _GiroSelectState<T> extends State<GiroSelect<T>> {
  late List<T> _selectedValues;
  bool _isOpen = false;
  final _formField = GlobalKey<FormFieldState<List<T>>>();

  /// As escolhas ao criar o campo: o `reset()` do Form volta para elas.
  late final List<T> _initialValues = List<T>.unmodifiable(widget.selections);

  @override
  void initState() {
    super.initState();
    _selectedValues = List<T>.from(widget.selections);
  }

  /// O usuário mudou a escolha: o campo, o pai e o Form ficam sabendo.
  void _select(List<T> values) {
    setState(() => _selectedValues = List<T>.from(values));
    widget.onSelected?.call(List<T>.from(values));
    _formField.currentState?.didChange(List<T>.from(values));
  }

  @override
  void didUpdateWidget(GiroSelect<T> oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (!listEquals(widget.selections, oldWidget.selections)) {
      _selectedValues = List<T>.from(widget.selections);
    }
  }

  String? get _triggerLabel {
    if (_selectedValues.isEmpty) return null;
    if (widget.variant == GiroSelectVariant.checkbox) {
      return _selectedValues
          .map((v) => _labelFor(v) ?? '')
          .where((l) => l.isNotEmpty)
          .join(', ');
    }
    return _labelFor(_selectedValues.first);
  }

  String? _labelFor(T value) {
    try {
      return widget.items.firstWhere((i) => i.value == value).label;
    } catch (_) {
      return null;
    }
  }

  void _openSheet() {
    if (!widget.enabled) return;
    setState(() => _isOpen = true);
    showGiroBottomSheet<void>(
      context: context,
      builder: (ctx) => widget.variant == GiroSelectVariant.checkbox ? _buildCheckboxSheet(ctx) : _buildSingleSheet(ctx),
    ).whenComplete(() {
      if (mounted) setState(() => _isOpen = false);
    });
  }

  /// A lista de opções na folha de baixo do Giro, sem título: fecha pela alça ou tocando fora.
  Widget _sheet(BuildContext ctx, {required int count, required IndexedWidgetBuilder item}) {
    return GiroBottomSheet(
      scrollable: false,
      child: Padding(
        padding: const EdgeInsets.only(
          left: GiroSelectSpec.contentPadding,
          right: GiroSelectSpec.contentPadding,
          bottom: GiroSelectSpec.contentPadding,
        ),
        child: ListView.separated(
          shrinkWrap: true,
          itemCount: count,
          separatorBuilder: (_, _) => const SizedBox(height: GiroSelectSpec.itemSpacing),
          itemBuilder: item,
        ),
      ),
    );
  }

  /// Uma opção: [leading] (ícone ou checkbox), o rótulo e o subtítulo.
  Widget _option(
    BuildContext ctx, {
    required GiroSelectItem<T> item,
    required bool selected,
    required VoidCallback onTap,
    Widget? leading,
  }) {
    final spec = GiroSelectSpec.of(ctx);
    final font = giroFont(ctx);
    final radius = BorderRadius.circular(GiroSelectSpec.radius);
    return Material(
      color: selected ? spec.itemBackgroundHover : Colors.transparent,
      borderRadius: radius,
      child: InkWell(
        onTap: onTap,
        borderRadius: radius,
        hoverColor: spec.itemBackgroundHover,
        child: ConstrainedBox(
          constraints: const BoxConstraints(minHeight: GiroSelectSpec.height),
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: GiroSelectSpec.itemPaddingInline),
            child: Row(
              children: [
                if (leading != null) ...[
                  IconTheme.merge(data: IconThemeData(size: GiroTokens.sizeIconMd, color: spec.iconColor), child: leading),
                  const SizedBox(width: GiroSelectSpec.itemGap),
                ],
                Expanded(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        item.label,
                        style: font.copyWith(
                          fontSize: GiroSelectSpec.fontSize,
                          fontWeight: GiroSelectSpec.fontWeight,
                          color: spec.colorDefault,
                        ),
                      ),
                      if (item.subTitle != null) ...[
                        const SizedBox(height: GiroSelectSpec.itemTextGap),
                        Text(
                          item.subTitle!,
                          style: font.copyWith(fontSize: GiroSelectSpec.subtitleFontSize, color: spec.subtitleColor),
                        ),
                      ],
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildSingleSheet(BuildContext ctx) {
    return _sheet(
      ctx,
      count: widget.items.length,
      item: (_, index) {
        final item = widget.items[index];
        return _option(
          ctx,
          item: item,
          selected: _selectedValues.contains(item.value),
          leading: widget.variant == GiroSelectVariant.icon ? item.icon : null,
          onTap: () {
            Navigator.pop(ctx);
            _select([item.value]);
          },
        );
      },
    );
  }

  Widget _buildCheckboxSheet(BuildContext ctx) {
    final localSelected = List<T>.from(_selectedValues);
    return StatefulBuilder(
      builder: (ctx, setSheetState) => _sheet(
        ctx,
        count: widget.items.length,
        item: (_, index) {
          final item = widget.items[index];
          final checked = localSelected.contains(item.value);
          return _option(
            ctx,
            item: item,
            selected: false,
            leading: IgnorePointer(
              child: Checkbox(value: checked, onChanged: (_) {}),
            ),
            onTap: () {
              setSheetState(() => checked ? localSelected.remove(item.value) : localSelected.add(item.value));
              _select(localSelected);
            },
          );
        },
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final field = giroSelectStyle(GiroSelectSpec.of(context));
    final font = giroFont(context);
    final validator = widget.validator;
    final onSaved = widget.onSaved;

    return GiroFormField<List<T>>(
      key: _formField,
      enabled: widget.enabled,
      validator: validator == null ? null : (_) => validator(List<T>.unmodifiable(_selectedValues)),
      onSaved: onSaved == null ? null : (_) => onSaved(List<T>.unmodifiable(_selectedValues)),
      onRestore: () {
        setState(() => _selectedValues = List<T>.from(_initialValues));
        widget.onSelected?.call(List<T>.from(_initialValues));
      },
      builder: (state) => _build(field, font, widget.errorText ?? state.errorText),
    );
  }

  Widget _build(GiroFieldStyle field, TextStyle font, String? errorText) {
    final isError = errorText != null;
    final triggerLabel = _triggerLabel;
    final radius = BorderRadius.circular(field.radius);

    return GiroFieldFrame(
      field: field,
      label: widget.label,
      helperText: widget.helperText,
      errorText: errorText,
      required: widget.required,
      enabled: widget.enabled,
      // Para o leitor de tela, um botão que abre a lista e tem a escolha atual como valor.
      child: Semantics(
        button: true,
        enabled: widget.enabled,
        expanded: _isOpen,
        value: triggerLabel,
        hint: triggerLabel == null ? widget.hintText : null,
        onTap: widget.enabled ? _openSheet : null,
        excludeSemantics: true,
        child: SizedBox(
          height: field.height,
          width: widget.width,
          child: Material(
            color: Colors.transparent,
            child: InkWell(
              onTap: widget.enabled ? _openSheet : null,
              borderRadius: radius,
              hoverColor: Colors.transparent,
              child: InputDecorator(
                decoration: InputDecoration(
                  hintText: triggerLabel == null ? widget.hintText : null,
                  enabled: widget.enabled,
                  // O erro aparece abaixo (GiroFieldFrame): aqui ele só marca o estado.
                  error: isError ? const SizedBox.shrink() : null,
                  suffixIcon: Padding(
                    padding: EdgeInsetsDirectional.only(end: field.iconOffset),
                    child: Icon(
                      _isOpen ? FluentIcons.chevron_up_16_regular : FluentIcons.chevron_down_16_regular,
                      size: field.iconSize,
                    ),
                  ),
                  suffixIconConstraints: BoxConstraints(minHeight: field.height),
                ).applyDefaults(giroInputDecorationTheme(field, font)),
                isFocused: _isOpen,
                isEmpty: triggerLabel == null,
                child: triggerLabel == null
                    ? null
                    : Text(
                        triggerLabel,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: giroFieldTextStyle(field, font, enabled: widget.enabled),
                      ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

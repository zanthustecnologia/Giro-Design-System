import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';
import '../menu/giro_menu.dart';

/// A tabela com o rodapé de paginação do Giro, como o `footer` do TableV2 do React: "Itens por
/// página" com as opções num menu, "1 de 5" e os botões de página anterior e próxima.
///
/// A paginação é controlada: o app guarda a [page] e o [pageSize], mostra na [table] só as linhas
/// da página e muda os dois em [onPageChange] e [onPageSizeChange]. O rodapé fica colado embaixo
/// da tabela, com a mesma borda; a tabela perde o canto de baixo.
///
/// ```dart
/// GiroTablePagination(
///   totalItems: pedidos.length,
///   page: pagina,
///   pageSize: porPagina,
///   onPageChange: (p) => setState(() => pagina = p),
///   onPageSizeChange: (n) => setState(() { porPagina = n; pagina = 1; }),
///   table: DataTable(columns: colunas, rows: linhasDaPagina),
/// )
/// ```
class GiroTablePagination extends StatelessWidget {
  const GiroTablePagination({
    required this.table,
    required this.totalItems,
    required this.page,
    required this.pageSize,
    required this.onPageChange,
    this.onPageSizeChange,
    this.pageSizeOptions = const [10, 25, 50, 100],
    super.key,
  });

  /// A tabela da página atual, em geral um `DataTable`.
  final Widget table;

  /// Total de itens, de todas as páginas: dá o número de páginas.
  final int totalItems;

  /// A página atual, a partir de 1, como no React.
  final int page;

  /// Itens por página.
  final int pageSize;

  /// Chamado com a nova página (a partir de 1) nos botões de anterior e próxima.
  final ValueChanged<int> onPageChange;

  /// Chamado com o novo número de itens por página. Sem ele, o seletor não aparece.
  final ValueChanged<int>? onPageSizeChange;

  /// As opções do seletor de itens por página.
  final List<int> pageSizeOptions;

  /// Quantas páginas há: zero sem itens.
  int get pageCount => totalItems <= 0 ? 0 : (totalItems / pageSize).ceil();

  @override
  Widget build(BuildContext context) {
    final s = GiroTableSpec.of(context);
    final button = GiroButtonSpec.of(context);
    final theme = Theme.of(context);
    final text = giroFont(context).copyWith(fontSize: GiroTableSpec.paginationFontSize, color: s.color);
    const radius = Radius.circular(GiroTableSpec.radius);
    final side = BorderSide(color: s.border, width: GiroTableSpec.borderWidth);
    final pages = pageCount;

    // Os botões do rodapé: sem fundo até o hover, com o anel de foco do Giro.
    ButtonStyle style({required double radius, Color? background, BorderSide? border}) => ButtonStyle(
      backgroundColor: WidgetStateProperty.resolveWith(
        (states) =>
            states.contains(WidgetState.hovered) && !states.contains(WidgetState.disabled)
                ? s.paginationButtonBackgroundHover
                : background ?? Colors.transparent,
      ),
      foregroundColor: WidgetStateProperty.resolveWith(
        (states) => states.contains(WidgetState.disabled) ? s.paginationButtonColorDisabled : s.color,
      ),
      iconColor: WidgetStateProperty.resolveWith(
        (states) => states.contains(WidgetState.disabled) ? s.paginationButtonColorDisabled : s.color,
      ),
      iconSize: const WidgetStatePropertyAll(GiroTokens.sizeIconSm),
      overlayColor: const WidgetStatePropertyAll(Colors.transparent),
      textStyle: WidgetStatePropertyAll(text),
      padding: const WidgetStatePropertyAll(EdgeInsets.zero),
      minimumSize: const WidgetStatePropertyAll(Size.zero),
      tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      visualDensity: VisualDensity.standard,
      shape: WidgetStatePropertyAll(RoundedRectangleBorder(borderRadius: BorderRadius.circular(radius))),
      side: WidgetStateProperty.resolveWith(
        (states) =>
            states.contains(WidgetState.focused)
                ? BorderSide(
                  color: button.focusOutlineColor,
                  width: GiroButtonSpec.focusOutlineWidth,
                  strokeAlign: BorderSide.strokeAlignOutside,
                )
                : border,
      ),
    );

    Widget pageButton(String label, IconData icon, int? target) => TextButton(
      onPressed: target == null ? null : () => onPageChange(target),
      style: style(
        radius: GiroTableSpec.paginationButtonRadius,
      ).copyWith(fixedSize: const WidgetStatePropertyAll(Size.square(GiroTokens.sizeComponentSm))),
      child: Semantics(label: label, child: Icon(icon)),
    );

    final onSize = onPageSizeChange;
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        ClipRRect(
          borderRadius: const BorderRadius.vertical(top: radius),
          child: Theme(
            data: theme.copyWith(
              dataTableTheme: theme.dataTableTheme.copyWith(
                decoration: BoxDecoration(
                  color: s.background,
                  borderRadius: const BorderRadius.vertical(top: radius),
                  border: Border.fromBorderSide(side),
                ),
              ),
            ),
            child: table,
          ),
        ),
        Container(
          constraints: const BoxConstraints(minHeight: GiroTableSpec.paginationHeight),
          alignment: AlignmentDirectional.centerEnd,
          padding: const EdgeInsets.symmetric(horizontal: GiroTableSpec.paginationPaddingInline),
          decoration: BoxDecoration(
            color: s.paginationBackground,
            borderRadius: const BorderRadius.vertical(bottom: radius),
            border: Border(left: side, right: side, bottom: side),
          ),
          child: Wrap(
            alignment: WrapAlignment.end,
            crossAxisAlignment: WrapCrossAlignment.center,
            spacing: GiroTableSpec.paginationGap,
            children: [
              if (onSize != null)
                Row(
                  mainAxisSize: MainAxisSize.min,
                  spacing: GiroTableSpec.paginationGap,
                  children: [
                    ExcludeSemantics(child: Text('Itens por página', style: text)),
                    GiroMenu(
                      anchored: true,
                      items: [
                        for (final option in pageSizeOptions)
                          GiroMenuItem(label: '$option', onPressed: () => onSize(option)),
                      ],
                      builder:
                          (context, open) => Semantics(
                            label: 'Itens por página',
                            child: TextButton(
                              onPressed: open,
                              style: style(
                                radius: GiroTableSpec.radius,
                                background: s.paginationSelectBackground,
                                border: side,
                              ).copyWith(
                                padding: const WidgetStatePropertyAll(
                                  EdgeInsets.symmetric(
                                    vertical: GiroTableSpec.paginationSelectPaddingBlock,
                                    horizontal: GiroTableSpec.paginationSelectPaddingInline,
                                  ),
                                ),
                              ),
                              child: Row(
                                mainAxisSize: MainAxisSize.min,
                                spacing: GiroTableSpec.paginationGap,
                                children: [
                                  Text('$pageSize'),
                                  const Icon(FluentIcons.chevron_down_12_regular, size: GiroTokens.sizeIconXs),
                                ],
                              ),
                            ),
                          ),
                    ),
                  ],
                ),
              Padding(
                padding: const EdgeInsetsDirectional.only(
                  start: GiroTableSpec.paginationInfoOffset,
                  end: GiroTableSpec.paginationGap,
                ),
                child: Text(pages > 0 ? '$page de $pages' : '0 páginas', style: text),
              ),
              Padding(
                padding: const EdgeInsetsDirectional.only(end: GiroTableSpec.paginationControlsPaddingEnd),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  spacing: GiroTableSpec.paginationControlsGap,
                  children: [
                    pageButton('Página anterior', FluentIcons.chevron_left_16_regular, page > 1 ? page - 1 : null),
                    pageButton('Próxima página', FluentIcons.chevron_right_16_regular, page < pages ? page + 1 : null),
                  ],
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

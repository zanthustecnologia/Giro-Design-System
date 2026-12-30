package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.CollectionInfo
import androidx.compose.ui.semantics.CollectionItemInfo
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.collectionInfo
import androidx.compose.ui.semantics.collectionItemInfo
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_next_page
import com.zanthus.giro.resources.giro_page
import com.zanthus.giro.resources.giro_previous_page
import com.zanthus.giro.resources.giro_select_all
import com.zanthus.giro.resources.giro_select_row
import com.zanthus.giro.resources.giro_sort
import com.zanthus.giro.resources.giro_sort_ascending
import com.zanthus.giro.resources.giro_sort_descending
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTableSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/**
 * Uma coluna da [GiroTable].
 *
 * @param title o texto do cabeçalho.
 * @param weight a parte da largura, em relação às outras colunas.
 * @param align use [GiroAlign.End] nos números, para compará-los.
 * @param sortable o cabeçalho vira um botão que chama o `onSort` da tabela.
 * @param cell o conteúdo da célula de cada linha. Um `Text` já sai com a letra e a cor da tabela.
 */
public class GiroTableColumn<T>(
    public val title: String,
    public val weight: Float = 1f,
    public val align: GiroAlign = GiroAlign.Start,
    public val sortable: Boolean = false,
    public val cell: @Composable (T) -> Unit,
)

/** A ordem das linhas: por qual coluna, contando de zero, e em que sentido. */
public data class GiroTableSort(public val column: Int, public val ascending: Boolean = true)

/**
 * As páginas da tabela, no rodapé.
 *
 * @param page a página à vista. A primeira é a 1.
 */
public class GiroTablePagination(public val page: Int, public val pageCount: Int, public val onPageChange: (Int) -> Unit)

/**
 * Uma tabela, com ordem, seleção de linhas e páginas.
 *
 * ```kotlin
 * GiroTable(
 *     columns = listOf(
 *         GiroTableColumn("Componente", weight = 2f, sortable = true) { Text(it.nome) },
 *         GiroTableColumn("Versão") { Text(it.versao) },
 *     ),
 *     rows = componentes,
 *     sort = ordem,
 *     onSort = { ordem = it },
 * )
 * ```
 *
 * A tabela mostra as linhas como vieram: quem ordena, filtra e separa em páginas é o app. Ela desenha todas de
 * uma vez, então divida uma lista longa em páginas.
 *
 * @param rows as linhas à vista. Cada uma precisa ser diferente das outras (`equals`).
 * @param minWidth a largura de que as colunas precisam. Numa tela mais estreita, a tabela rola para o lado.
 * @param sort a ordem atual, para a seta no cabeçalho.
 * @param onSort a ordem pedida. Uma coluna nova começa crescente, e a mesma inverte.
 * @param selected as linhas marcadas, inclusive as de outras páginas. `null` deixa a tabela sem caixas.
 * @param isSelectable `false` desabilita a caixa da linha.
 * @param onRowClick o toque na linha, para abrir o item.
 */
@Composable
public fun <T> GiroTable(
    columns: List<GiroTableColumn<T>>,
    rows: List<T>,
    modifier: Modifier = Modifier,
    minWidth: Dp = 0.dp,
    sort: GiroTableSort? = null,
    onSort: (GiroTableSort) -> Unit = {},
    selected: Set<T>? = null,
    onSelectedChange: (Set<T>) -> Unit = {},
    isSelectable: (T) -> Boolean = { true },
    onRowClick: ((T) -> Unit)? = null,
    pagination: GiroTablePagination? = null,
) {
    val spec = GiroTableSpec(GiroTheme.colors)
    val shape = RoundedCornerShape(GiroTableSpec.radius)
    val style = GiroTheme.typography.bodyLarge.copy(fontSize = GiroTableSpec.fontSize)
    // A coluna das caixas também conta.
    val offset = if (selected == null) 0 else 1

    Column(modifier.fillMaxWidth().clip(shape).background(spec.background).border(GiroTableSpec.borderWidth, spec.border, shape)) {
        BoxWithConstraints(Modifier.fillMaxWidth()) {
            Column(
                Modifier
                    .horizontalScroll(rememberScrollState())
                    .width(maxOf(maxWidth, minWidth))
                    .semantics { collectionInfo = CollectionInfo(rows.size + 1, columns.size + offset) },
            ) {
                CompositionLocalProvider(LocalContentColor provides spec.color, LocalTextStyle provides style) {
                    Row(Modifier.background(spec.headBackground).heightIn(min = GiroTableSpec.headHeight), verticalAlignment = Alignment.CenterVertically) {
                        if (selected != null) {
                            val selectable = rows.filter(isSelectable)
                            val marked = selectable.count { it in selected }
                            val isAll = selectable.isNotEmpty() && marked == selectable.size
                            SelectionCell(stringResource(Res.string.giro_select_all), isAll, Modifier.cell(0, 0), selectable.isNotEmpty(), marked > 0 && !isAll) {
                                onSelectedChange(if (it) selected + selectable else selected - selectable.toSet())
                            }
                        }
                        columns.forEachIndexed { index, column ->
                            HeaderCell(column, style, index, sort?.takeIf { it.column == index }, onSort, Modifier.cell(0, index + offset))
                        }
                    }
                    rows.forEachIndexed { index, row ->
                        key(row) {
                            Line(spec)
                            TableRow(onRowClick?.let { { it(row) } }, spec) {
                                if (selected != null) {
                                    val name = stringResource(Res.string.giro_select_row, index + 1)
                                    SelectionCell(name, row in selected, Modifier.cell(index + 1, 0), isSelectable(row)) {
                                        onSelectedChange(if (it) selected + row else selected - row)
                                    }
                                }
                                columns.forEachIndexed { at, column ->
                                    Box(
                                        modifier = Modifier
                                            .cell(index + 1, at + offset)
                                            .weight(column.weight)
                                            .padding(horizontal = GiroTableSpec.cellPaddingInline, vertical = GiroTableSpec.cellPaddingBlock),
                                        contentAlignment = column.align.alignment,
                                    ) { column.cell(row) }
                                }
                            }
                        }
                    }
                }
            }
        }
        if (pagination != null) Pagination(pagination, spec)
    }
}

/** O lugar da célula, para o leitor de tela dizer a linha e a coluna. */
private fun Modifier.cell(row: Int, column: Int): Modifier = semantics { collectionItemInfo = CollectionItemInfo(row, 1, column, 1) }

private val GiroAlign.alignment: Alignment
    get() = when (this) {
        GiroAlign.Start -> Alignment.CenterStart
        GiroAlign.Center -> Alignment.Center
        GiroAlign.End -> Alignment.CenterEnd
    }

private val GiroAlign.arrangement: Alignment.Horizontal
    get() = when (this) {
        GiroAlign.Start -> Alignment.Start
        GiroAlign.Center -> Alignment.CenterHorizontally
        GiroAlign.End -> Alignment.End
    }

@Composable
private fun SelectionCell(
    name: String,
    checked: Boolean,
    modifier: Modifier,
    enabled: Boolean,
    indeterminate: Boolean = false,
    onCheckedChange: (Boolean) -> Unit,
) {
    Box(modifier.width(GiroTableSpec.rowHeight), Alignment.Center) {
        GiroCheckbox(checked, onCheckedChange, Modifier.semantics { contentDescription = name }, indeterminate = indeterminate, enabled = enabled)
    }
}

@Composable
private fun <T> RowScope.HeaderCell(
    column: GiroTableColumn<T>,
    style: TextStyle,
    index: Int,
    sort: GiroTableSort?,
    onSort: (GiroTableSort) -> Unit,
    modifier: Modifier,
) {
    val spec = GiroTableSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val color = if (isHovered && column.sortable) spec.sortColorHover else spec.color
    val label = stringResource(Res.string.giro_sort)
    val order = sort?.let { stringResource(if (it.ascending) Res.string.giro_sort_ascending else Res.string.giro_sort_descending) }
    val button = Modifier
        .insetFocusRing(interaction)
        .leavesKeyboardOnTouch()
        .clickable(interaction, indication = null, onClickLabel = label, role = Role.Button) {
            onSort(GiroTableSort(index, ascending = sort?.ascending != true))
        }
        .semantics { order?.let { stateDescription = it } }

    Row(
        modifier = modifier
            .weight(column.weight)
            .then(if (column.sortable) button else Modifier)
            .heightIn(min = GiroTableSpec.headHeight)
            .padding(horizontal = GiroTableSpec.cellPaddingInline),
        horizontalArrangement = Arrangement.spacedBy(GiroTableSpec.sortGap, column.align.arrangement),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text(
            text = column.title,
            modifier = Modifier.weight(1f, fill = false),
            color = color,
            textAlign = if (column.align == GiroAlign.End) TextAlign.End else TextAlign.Start,
            style = style.copy(fontWeight = GiroTableSpec.headFontWeight),
        )
        if (column.sortable) {
            val icon = when (sort?.ascending) {
                null -> GiroIcons.ArrowSort16Regular
                true -> GiroIcons.ArrowSortUp16Regular
                false -> GiroIcons.ArrowSortDown16Regular
            }
            Icon(icon, null, Modifier.size(GiroTokens.sizeIconSm).alpha(if (sort != null || isHovered) 1f else IDLE_SORT), color)
        }
    }
}

@Composable
private fun TableRow(onClick: (() -> Unit)?, spec: GiroTableSpec, content: @Composable RowScope.() -> Unit) {
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val touch = if (onClick == null) {
        Modifier.hoverable(interaction)
    } else {
        Modifier.leavesKeyboardOnTouch().clickable(interaction, indication = null, role = Role.Button, onClick = onClick)
    }

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .insetFocusRing(interaction)
            .background(if (isHovered) spec.rowBackgroundHover else spec.background)
            .then(touch)
            .heightIn(min = GiroTableSpec.rowHeight),
        verticalAlignment = Alignment.CenterVertically,
        content = content,
    )
}

@Composable
private fun Line(spec: GiroTableSpec) = Box(Modifier.fillMaxWidth().height(GiroTableSpec.borderWidth).background(spec.border))

/** O anel de foco por dentro: por fora, a borda da tabela o cortaria. */
@Composable
private fun Modifier.insetFocusRing(interaction: MutableInteractionSource): Modifier =
    outline(interaction.isFocusVisible(), GiroTheme.colors.focusRingDefault, GiroTokens.borderWidthFocus, -GiroTokens.borderWidthFocus, RoundedCornerShape(0.dp))

@Composable
private fun Pagination(pagination: GiroTablePagination, spec: GiroTableSpec) {
    val count = pagination.pageCount.coerceAtLeast(1)
    val page = pagination.page

    Line(spec)
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(spec.paginationBackground)
            .heightIn(min = GiroTableSpec.paginationHeight)
            .padding(horizontal = GiroTableSpec.paginationPaddingInline),
        horizontalArrangement = Arrangement.spacedBy(GiroTableSpec.paginationGap, Alignment.End),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text(
            text = stringResource(Res.string.giro_page, page, count),
            modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite },
            color = spec.color,
            style = GiroTheme.typography.labelSmall.copy(fontSize = GiroTableSpec.paginationFontSize),
        )
        SmallIconButton(GiroIcons.ChevronLeft16Regular, stringResource(Res.string.giro_previous_page), { pagination.onPageChange(page - 1) }, page > 1)
        SmallIconButton(GiroIcons.ChevronRight16Regular, stringResource(Res.string.giro_next_page), { pagination.onPageChange(page + 1) }, page < count)
    }
}

/** A opacidade da seta de uma coluna que ainda não ordena. */
private const val IDLE_SORT = 0.4f

package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.widthIn
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroAlign
import com.zanthus.giro.components.GiroTable
import com.zanthus.giro.components.GiroTableColumn
import com.zanthus.giro.components.GiroTablePagination
import com.zanthus.giro.components.GiroTableSort
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story

internal object TableStory : Story("Table", "Compara itens em linhas e colunas, com ordem, seleção e páginas.") {
    private class Item(val name: String, val group: String, val tokens: Int)

    private val items = listOf(
        Item("Avatar", "Conteúdo", 14),
        Item("Badge", "Conteúdo", 9),
        Item("Button", "Ação", 38),
        Item("Card", "Conteúdo", 12),
        Item("Checkbox", "Formulário", 24),
        Item("Slider", "Formulário", 18),
        Item("Tooltip", "Ajuda", 11),
    )
    private val columns = listOf<GiroTableColumn<Item>>(
        GiroTableColumn("Componente", weight = 2f, sortable = true) { Text(it.name) },
        GiroTableColumn("Grupo", weight = 2f) { Text(it.group) },
        GiroTableColumn("Tokens", align = GiroAlign.End, sortable = true) { Text(it.tokens.toString()) },
    )

    private val isSelectable by toggle("selected", "As caixas para marcar linhas.")
    private val isClickable by toggle("onRowClick", "A linha inteira abre o item.")
    private val hasPages by toggle("pagination", "O rodapé que troca de página.", initial = true)

    @Composable
    override fun Playground() = Sample(isSelectable, isClickable, hasPages)

    @Composable
    override fun Variations() {
        Example("Só leitura") { GiroTable(columns, items.take(3)) }
        Example("Com ordem, seleção e páginas") { Sample(isSelectable = true, hasPages = true, marked = setOf(items[0], items[1])) }
        Example("Numa tela estreita, rola para o lado") { Sample(minWidth = 560.dp, modifier = Modifier.widthIn(max = 320.dp)) }
    }

    @Composable
    private fun Sample(
        isSelectable: Boolean = false,
        isClickable: Boolean = false,
        hasPages: Boolean = false,
        marked: Set<Item> = emptySet(),
        minWidth: Dp = 0.dp,
        modifier: Modifier = Modifier,
    ) {
        var sort by remember { mutableStateOf(GiroTableSort(0)) }
        var selected by remember { mutableStateOf(marked) }
        var page by remember { mutableIntStateOf(1) }
        val ascending = if (sort.column == 0) items.sortedBy { it.name } else items.sortedBy { it.tokens }
        val sorted = if (sort.ascending) ascending else ascending.reversed()
        GiroTable(
            columns = columns,
            rows = if (hasPages) sorted.drop((page - 1) * PAGE).take(PAGE) else sorted.take(PAGE),
            modifier = modifier,
            minWidth = minWidth,
            sort = sort,
            onSort = {
                sort = it
                page = 1
            },
            selected = selected.takeIf { isSelectable },
            onSelectedChange = { selected = it },
            onRowClick = if (isClickable) ({}) else null,
            pagination = if (hasPages) GiroTablePagination(page, (items.size + PAGE - 1) / PAGE) { page = it } else null,
        )
    }

    private const val PAGE = 4
}

package com.zanthus.giro.components

import androidx.compose.foundation.layout.width
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.CollectionInfo
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.SemanticsPropertyKey
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHasNoClickAction
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsNotDisplayed
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performScrollTo
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroTableSpec
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroTableTest {
    private val isEnglish = Locale.getDefault().language == "en"
    private val all = if (isEnglish) "Select all rows" else "Selecionar todas as linhas"
    private val rows = listOf("Avatar", "Badge", "Card")
    private val columns = listOf<GiroTableColumn<String>>(
        GiroTableColumn("Nome", sortable = true) { Text(it) },
        GiroTableColumn("Letras", align = GiroAlign.End) { Text("${it.length} letras de $it") },
    )
    private var selected by mutableStateOf(setOf<String>())
    private var sort by mutableStateOf<GiroTableSort?>(null)

    private fun row(number: Int) = if (isEnglish) "Select row $number" else "Selecionar a linha $number"
    private fun <T> has(key: SemanticsPropertyKey<T>, value: T) = SemanticsMatcher.expectValue(key, value)

    @Test
    fun `mostra o cabeçalho e as linhas com as cores do token`() = runComposeUiTest {
        giroContent { GiroTable(columns, rows, Modifier.testTag("table")) }
        val spec = GiroTableSpec(light)

        rows.forEach { onNodeWithText(it).assertExists() }
        onNodeWithText("Letras").assertHasNoClickAction()
        assertTrue(onNodeWithTag("table").shows(spec.headBackground))
        assertTrue(onNodeWithTag("table").shows(spec.border))
        onNode(SemanticsMatcher("é a tabela") { node ->
            node.config.getOrElseNullable(SemanticsProperties.CollectionInfo) { null }.let { it is CollectionInfo && it.rowCount == 4 && it.columnCount == 2 }
        }).assertExists()
    }

    @Test
    fun `o cabeçalho começa crescente e inverte a mesma coluna`() = runComposeUiTest {
        giroContent { GiroTable(columns, rows, sort = sort, onSort = { sort = it }) }

        onNodeWithText("Nome").performClick()
        assertEquals(GiroTableSort(0, ascending = true), sort)
        onNodeWithText("Nome").assert(has(SemanticsProperties.StateDescription, if (isEnglish) "Ascending order" else "Ordem crescente"))
        onNodeWithText("Nome").performClick()
        assertEquals(GiroTableSort(0, ascending = false), sort)
    }

    @Test
    fun `selecionar todas respeita as linhas de outras páginas e as que não se pode marcar`() = runComposeUiTest {
        selected = setOf("Outra")
        giroContent { GiroTable(columns, rows, selected = selected, onSelectedChange = { selected = it }, isSelectable = { it != "Card" }) }
        onNodeWithContentDescription(row(3)).assertIsNotEnabled()

        onNodeWithContentDescription(row(1)).performClick()
        assertEquals(setOf("Outra", "Avatar"), selected)
        onNodeWithContentDescription(all).assert(has(SemanticsProperties.ToggleableState, ToggleableState.Indeterminate))

        onNodeWithContentDescription(all).performClick()
        assertEquals(setOf("Outra", "Avatar", "Badge"), selected)
        onNodeWithContentDescription(all).assertIsOn()

        onNodeWithContentDescription(all).performClick()
        assertEquals(setOf("Outra"), selected)
        onNodeWithContentDescription(row(1)).assertIsOff()
    }

    @Test
    fun `a linha abre o item e a caixa dentro dela só marca`() = runComposeUiTest {
        val opened = mutableListOf<String>()
        giroContent { GiroTable(columns, rows, selected = selected, onSelectedChange = { selected = it }, onRowClick = opened::add) }

        onNode(hasText("Badge") and hasClickAction()).performClick()
        onNodeWithContentDescription(row(3)).performClick()

        assertEquals(listOf("Badge"), opened)
        assertEquals(setOf("Card"), selected)

        onRoot().performKeyInput { pressKey(Key.Tab) }
        assertTrue(screenShows(light.focusRingDefault))
    }

    @Test
    fun `o hover pinta a linha`() = runComposeUiTest {
        // Sem o cabeçalho e o rodapé, que têm a mesma cor, só a linha pode mostrá-la.
        giroContent { GiroTable(columns, rows, onRowClick = {}) }
        val line = onNode(hasText("Badge") and hasClickAction())
        assertFalse(line.shows(GiroTableSpec(light).rowBackgroundHover))

        line.performMouseInput { moveTo(center) }

        assertTrue(line.shows(GiroTableSpec(light).rowBackgroundHover))
    }

    @Test
    fun `o rodapé troca de página até as pontas`() = runComposeUiTest {
        var page by mutableStateOf(1)
        giroContent { GiroTable(columns, rows, pagination = GiroTablePagination(page, 2) { page = it }) }
        val previous = onNodeWithContentDescription(if (isEnglish) "Previous page" else "Página anterior")
        val next = onNodeWithContentDescription(if (isEnglish) "Next page" else "Próxima página")
        previous.assertIsNotEnabled()

        next.performClick()

        onNodeWithText(if (isEnglish) "2 of 2" else "2 de 2").assertExists()
        next.assertIsNotEnabled()
        previous.performClick()
        assertEquals(1, page)
    }

    @Test
    fun `sem linhas as setas e o selecionar todas ficam desabilitados`() = runComposeUiTest {
        giroContent { GiroTable(columns, emptyList(), selected = emptySet(), pagination = GiroTablePagination(1, 0) {}) }

        onNodeWithContentDescription(all).assertIsNotEnabled()
        onNodeWithText(if (isEnglish) "1 of 1" else "1 de 1").assertExists()
    }

    @Test
    fun `numa tela estreita rola para o lado`() = runComposeUiTest {
        giroContent { GiroTable(columns, rows, Modifier.width(200.dp), minWidth = 600.dp) }
        val last = onNodeWithText("Letras")
        last.assertIsNotDisplayed()

        last.performScrollTo()

        last.assertIsDisplayed()
    }
}

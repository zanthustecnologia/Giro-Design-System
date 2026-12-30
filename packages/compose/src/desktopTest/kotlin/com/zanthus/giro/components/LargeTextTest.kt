package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.width
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.dp
import com.zanthus.giro.date.GiroDate
import com.zanthus.giro.date.GiroTime
import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class LargeTextTest {
    @Test
    fun `com o texto do sistema a 200 por cento nada corta na altura`() = runComposeUiTest {
        giroContent {
            CompositionLocalProvider(LocalDensity provides Density(1f, fontScale = 2f)) {
                // Em duas colunas, para tudo caber na altura da janela do teste.
                Row {
                    Column(Modifier.width(400.dp)) {
                        GiroAvatar(text = "Ág")
                        GiroAvatar(text = "Ág", size = GiroAvatarSize.Sm)
                        GiroBadge(count = 100)
                        GiroButton("Salvar", onClick = {})
                        GiroButton("Salvar", onClick = {}, size = GiroButtonSize.Sm)
                        GiroChips("Ágil", onRemove = {})
                        GiroListItem("Ágil", subtext = "Segunda linha")
                        GiroAppBar("Ágil")
                        GiroNavigationBar(listOf(navigationItem("Ágil")), 0, {})
                        GiroTable(listOf(GiroTableColumn<String>("Ágil", sortable = true) { Text(it) }), listOf("Página"), pagination = GiroTablePagination(1, 9) {})
                    }
                    Column(Modifier.width(400.dp)) {
                        GiroTabBar(listOf("Ágil"), 0, {})
                        GiroToggleButton("Ágil", pressed = true, onPressedChange = {}, size = GiroToggleButtonSize.Sm)
                        GiroCheckbox(false, {}, label = "Aceito os termos")
                        GiroRadioGroup(listOf(GiroRadioItem(1, "Mensal")), 1, {})
                        GiroTextField("Ágil", {}, label = "Nome", helperText = "Ajuda")
                        GiroTextField("", {}, placeholder = "Nome", errorMessage = "Erro")
                    }
                }
            }
        }

        assertNothingIsCut(atLeast = 22)
    }

    @Test
    fun `com o texto a 200 por cento nada corta nos outros campos`() = runComposeUiTest {
        giroContent {
            CompositionLocalProvider(LocalDensity provides Density(1f, fontScale = 2f)) {
                Column(Modifier.width(400.dp)) {
                    GiroSearch("Ágil", {}, "Buscar")
                    GiroSelect(listOf(GiroSelectItem(1, "Ágil")), 1, {}, label = "Papel", helperText = "Ajuda")
                    GiroTextArea("Ágil", {}, label = "Notas", helperText = "Ajuda", maxLength = 100, showCounter = true)
                }
            }
        }

        assertNothingIsCut(atLeast = 6)
    }

    @Test
    fun `com o texto a 200 por cento nada corta nos avisos nem nos campos de número e código`() = runComposeUiTest {
        mainClock.autoAdvance = false
        giroContent {
            CompositionLocalProvider(LocalDensity provides Density(1f, fontScale = 2f)) {
                Column(Modifier.width(400.dp)) {
                    GiroCallout("Texto ágil", title = "Título ágil", onDismiss = {})
                    GiroQuantity(9999, {})
                    GiroQuantity(1.5, {}, size = GiroQuantitySize.Sm)
                    GiroVerificationCode("gW", {}, type = GiroVerificationCodeType.Alpha, errorMessage = "Não confere")
                    GiroToastHost(remember { GiroToastState().apply { show("Protótipo salvo agora") } })
                }
            }
        }
        mainClock.advanceTimeBy(1000)

        assertNothingIsCut(atLeast = 8)
    }

    @Test
    fun `com o texto a 200 por cento nada corta no filtro nem no envio de arquivos`() = runComposeUiTest {
        giroContent {
            CompositionLocalProvider(LocalDensity provides Density(1f, fontScale = 2f)) {
                Column(Modifier.width(400.dp)) {
                    GiroFilter("Ágil", listOf(GiroFilterItem(1, "Ágil"), GiroFilterItem(2, "Página")), selectedValues = setOf(1, 2), {})
                    GiroFileUpload(remember { GiroFileUploadState() }, {}, "Escolher páginas", helperText = "Até 5 MB")
                    GiroFileUpload(remember { GiroFileUploadState(files = listOf(GiroFile("ágil.pdf"))) }, {}, "Escolher páginas")
                }
            }
        }

        assertNothingIsCut(atLeast = 4)
    }

    @Test
    fun `com o texto a 200 por cento os seletores cabem na caixa`() {
        val pickers = listOf<@Composable () -> Unit>(
            { GiroDatePicker(GiroDate(2027, 2, 9), {}, {}) },
            { GiroTimePicker(GiroTime(10, 30), {}, {}, is24Hour = false) },
        )
        for (picker in pickers) runComposeUiTest {
            giroContent { CompositionLocalProvider(LocalDensity provides Density(1f, fontScale = 2f), picker) }

            assertNothingIsCut(atLeast = 10)
        }
    }

    @Test
    fun `com o texto a 200 por cento as janelas não cortam nada`() {
        val windows = listOf<@Composable () -> Unit>(
            { GiroDialog("Excluir o ágil?", "Excluir", {}, {}, text = "Não dá para desfazer.", secondaryAction = "Cancelar") },
            { GiroBottomSheet(true, {}, title = "Ordenar", actions = { GiroButton("Aplicar", {}) }) { Text("Ágil") } },
            { GiroDrawer(true, {}, "Detalhes") { Text("Ágil") } },
            { GiroMenu(listOf(GiroMenuItem("Página ágil", {})), title = "Ágil") { open -> LaunchedEffect(Unit) { open() } } },
        )
        for (window in windows) runComposeUiTest {
            giroContent { CompositionLocalProvider(LocalDensity provides Density(1f, fontScale = 2f), window) }

            assertNothingIsCut(atLeast = 2)
        }
    }

    private fun ComposeUiTest.assertNothingIsCut(atLeast: Int) {
        val texts = onAllNodes(SemanticsMatcher.keyIsDefined(SemanticsActions.GetTextLayoutResult), useUnmergedTree = true).fetchSemanticsNodes()
        assertTrue(texts.size >= atLeast)
        for (node in texts) {
            val layout = mutableListOf<TextLayoutResult>().also { node.config[SemanticsActions.GetTextLayoutResult].action!!(it) }.first()
            val name = layout.layoutInput.text.text
            assertTrue(layout.size.height + 1 >= layout.multiParagraph.height, name)
            val broken = (0 until layout.lineCount - 1).any { name[layout.getLineEnd(it) - 1].isLetterOrDigit() }
            assertFalse(broken || layout.getLineRight(0) - layout.getLineLeft(0) > layout.size.width + 1, "$name não cabe na largura")
            assertTrue(node.parent!!.boundsInRoot.height >= layout.size.height, "$name não cabe em ${node.parent!!.boundsInRoot}")
        }
    }
}

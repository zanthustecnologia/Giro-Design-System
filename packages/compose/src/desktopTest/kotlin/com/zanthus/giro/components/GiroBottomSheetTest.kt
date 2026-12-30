package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.click
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.isDialog
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performSemanticsAction
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.swipe
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.height
import com.zanthus.giro.tokens.GiroBottomSheetSpec
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroBottomSheetTest {
    private val close = if (Locale.getDefault().language == "en") "Close" else "Fechar"
    private var open by mutableStateOf(true)
    private var closes = true
    private var dismissals = 0

    private fun ComposeUiTest.sheet(title: String? = "Ordenar", isLong: Boolean = false) = giroContent {
        Text("Página")
        GiroBottomSheet(
            open = open,
            onDismiss = { dismissals++; if (closes) open = false },
            modifier = Modifier.testTag("sheet"),
            title = title,
            headerContent = { Text("Limpar") },
            actions = { GiroButton("Aplicar", {}, Modifier.weight(1f)) },
        ) {
            Text("Nome")
            if (isLong) Column { Box(Modifier.size(20.dp, 3000.dp)); Text("Fim") }
        }
    }

    private fun ComposeUiTest.drag(from: String, distance: Float) {
        onNodeWithText(from).performTouchInput { swipe(center, center + Offset(0f, distance), durationMillis = 1000) }
        waitForIdle()
    }

    @Test
    fun `fechada não existe`() = runComposeUiTest {
        open = false
        sheet()

        onNodeWithText("Nome").assertDoesNotExist()
        onNode(isDialog()).assertDoesNotExist()
    }

    @Test
    fun `aberta encosta embaixo, com o título, o conteúdo e as ações`() = runComposeUiTest {
        sheet()

        onNode(SemanticsMatcher.expectValue(SemanticsProperties.PaneTitle, "Ordenar")).assertExists()
        onNodeWithText("Ordenar").assert(SemanticsMatcher.keyIsDefined(SemanticsProperties.Heading))
        listOf("Limpar", "Nome", "Aplicar").forEach { onNodeWithText(it).assertIsDisplayed() }
        assertEquals(onNode(isDialog()).getUnclippedBoundsInRoot().bottom, onNodeWithTag("sheet").getUnclippedBoundsInRoot().bottom)
        assertTrue(onNodeWithTag("sheet").shows(GiroBottomSheetSpec(light).handleColor))
    }

    @Test
    fun `sem título não há cabeçalho`() = runComposeUiTest {
        sheet(title = null)

        onNodeWithContentDescription(close).assertDoesNotExist()
        onNodeWithText("Limpar").assertDoesNotExist()
        onNodeWithText("Nome").assertIsDisplayed()
    }

    @Test
    fun `o botão de fechar tira a folha da tela`() = runComposeUiTest {
        sheet()

        onNodeWithContentDescription(close).performClick()
        waitForIdle()

        assertEquals(1, dismissals)
        onNodeWithText("Nome").assertDoesNotExist()
    }

    @Test
    fun `o toque fora fecha e o toque nela não`() = runComposeUiTest {
        sheet()

        onNodeWithText("Nome").performTouchInput { click() }
        waitForIdle()
        assertEquals(0, dismissals)

        onNode(isDialog()).performTouchInput { click(Offset(width / 2f, 10f)) }
        waitForIdle()
        assertEquals(1, dismissals)
        assertFalse(open)
    }

    @Test
    fun `arrastar para baixo fecha, e um pouco só volta`() = runComposeUiTest {
        sheet()

        drag("Ordenar", 30f)
        assertEquals(0, dismissals)
        onNodeWithText("Nome").assertIsDisplayed()

        drag("Ordenar", 200f)
        assertEquals(1, dismissals)
        onNodeWithText("Nome").assertDoesNotExist()
    }

    @Test
    fun `sem o que rolar, o conteúdo também arrasta a folha`() = runComposeUiTest {
        sheet()

        drag("Nome", 200f)

        assertFalse(open)
    }

    @Test
    fun `se o app não fecha, a folha volta depois de arrastada`() = runComposeUiTest {
        closes = false
        sheet()

        drag("Ordenar", 200f)

        assertEquals(1, dismissals)
        onNodeWithText("Aplicar").assertIsDisplayed()
    }

    @Test
    fun `o conteúdo longo rola até o teto da altura`() = runComposeUiTest {
        sheet(isLong = true)
        val window = onNode(isDialog()).getUnclippedBoundsInRoot().height

        assertEquals((window * GiroBottomSheetSpec.maxHeight).value, onNodeWithTag("sheet").getUnclippedBoundsInRoot().height.value, 1f)
        onNodeWithText("Aplicar").assertIsDisplayed()

        // Arrastar o conteúdo rola, e não fecha.
        drag("Nome", 300f)
        assertEquals(0, dismissals)
    }

    @Test
    fun `o leitor de tela também fecha`() = runComposeUiTest {
        sheet()

        onNodeWithTag("sheet").performSemanticsAction(SemanticsActions.Dismiss)
        waitForIdle()

        assertFalse(open)
    }

    @Test
    fun `abre depois, com o que o app mandar`() = runComposeUiTest {
        open = false
        giroContent { Box(Modifier.fillMaxSize()) { GiroBottomSheet(open, {}) { Text("Chegou") } } }

        open = true
        waitForIdle()

        onNodeWithText("Chegou").assertIsDisplayed()
    }
}

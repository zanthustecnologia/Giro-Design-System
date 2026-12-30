package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Text
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.click
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.isDialog
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.swipe
import androidx.compose.ui.test.v2.runSkikoComposeUiTest
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroDrawerSpec
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse

@OptIn(ExperimentalTestApi::class)
class GiroDrawerTest {
    private val close = if (Locale.getDefault().language == "en") "Close" else "Fechar"
    private var open by mutableStateOf(true)

    private fun drawer(window: Size = Size(1200f, 600f), direction: LayoutDirection = LayoutDirection.Ltr, test: ComposeUiTest.() -> Unit) = runSkikoComposeUiTest(window) {
        giroContent {
            CompositionLocalProvider(LocalLayoutDirection provides direction) {
                GiroDrawer(open, { open = false }, "Detalhes", Modifier.testTag("drawer"), footer = { Text("Rodapé") }) {
                    Text("Começo")
                    Box(Modifier.size(20.dp, 3000.dp))
                }
            }
        }
        test()
    }

    @Test
    fun `abre na direita com a largura do token e a altura toda`() = drawer {
        val box = onNodeWithTag("drawer").assertWidthIsEqualTo(GiroDrawerSpec.width).getUnclippedBoundsInRoot()
        val screen = onNode(isDialog()).getUnclippedBoundsInRoot()

        assertEquals(screen.right, box.right)
        assertEquals(screen.bottom - screen.top, box.bottom - box.top)
        onNodeWithText("Detalhes").assert(SemanticsMatcher.keyIsDefined(SemanticsProperties.Heading))
        onNode(SemanticsMatcher.expectValue(SemanticsProperties.PaneTitle, "Detalhes")).assertExists()
    }

    @Test
    fun `o rodapé fica à vista com o conteúdo longo`() = drawer {
        onNodeWithText("Começo").assertIsDisplayed()
        onNodeWithText("Rodapé").assertIsDisplayed()
    }

    @Test
    fun `numa janela estreita ocupa a tela inteira`() = drawer(Size(500f, 600f)) {
        onNodeWithTag("drawer").assertWidthIsEqualTo(500.dp)
    }

    @Test
    fun `o botão de fechar tira o painel da tela`() = drawer {
        onNodeWithContentDescription(close).performClick()
        waitForIdle()

        assertFalse(open)
        onNodeWithText("Começo").assertDoesNotExist()
    }

    @Test
    fun `o toque fora fecha`() = drawer {
        onNode(isDialog()).performTouchInput { click(Offset(20f, 20f)) }
        waitForIdle()

        assertFalse(open)
    }

    @Test
    fun `arrastar para a borda fecha`() = drawer {
        onNodeWithText("Detalhes").performTouchInput { swipe(center, center + Offset(280f, 0f), durationMillis = 1000) }
        waitForIdle()

        assertFalse(open)
    }

    @Test
    fun `da direita para a esquerda, abre e fecha pelo outro lado`() = drawer(direction = LayoutDirection.Rtl) {
        assertEquals(0.dp, onNodeWithTag("drawer").getUnclippedBoundsInRoot().left)

        onNodeWithText("Detalhes").performTouchInput { swipe(center, center - Offset(280f, 0f), durationMillis = 1000) }
        waitForIdle()

        assertFalse(open)
    }
}

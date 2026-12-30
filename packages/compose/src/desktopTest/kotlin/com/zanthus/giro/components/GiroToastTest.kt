package com.zanthus.giro.components

import androidx.compose.foundation.layout.size
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertCountEquals
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.height
import androidx.compose.ui.unit.width
import com.zanthus.giro.tokens.GiroToastSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroToastTest {
    private val spec = GiroToastSpec(light)
    private val close = (hasContentDescription("Fechar") or hasContentDescription("Close")) and hasClickAction()
    private val toast = SemanticsMatcher.keyIsDefined(SemanticsActions.Dismiss)
    private val state = GiroToastState()

    private fun ComposeUiTest.host(width: Int = 900) {
        giroContent { GiroToastHost(state, Modifier.size(width.dp, 700.dp)) }
    }

    /** Mostra e espera a entrada, sem chegar à hora de fechar. */
    private fun ComposeUiTest.show(title: String, type: GiroToastType = GiroToastType.Info, durationMillis: Long? = 5000): GiroToast {
        mainClock.autoAdvance = false
        return state.show(title, type, durationMillis = durationMillis).also { mainClock.advanceTimeBy(1000) }
    }

    @Test
    fun `some sozinho depois do tempo`() = runComposeUiTest {
        host()
        show("Protótipo salvo")
        onNodeWithText("Protótipo salvo").assertExists()

        mainClock.advanceTimeBy(3500)
        onNodeWithText("Protótipo salvo").assertExists()
        mainClock.advanceTimeBy(1500)

        onNodeWithText("Protótipo salvo").assertDoesNotExist()
        assertEquals(0, state.toasts.size)
    }

    @Test
    fun `sem tempo fica até alguém fechar`() = runComposeUiTest {
        host()
        val sending = show("Enviando o protótipo", durationMillis = null)
        mainClock.advanceTimeBy(60_000)
        onNodeWithText("Enviando o protótipo").assertExists()

        sending.dismiss()
        mainClock.advanceTimeBy(1000)

        onNodeWithText("Enviando o protótipo").assertDoesNotExist()
    }

    @Test
    fun `espera com o mouse em cima e recomeça quando ele sai`() = runComposeUiTest {
        host()
        show("Protótipo salvo")

        onNode(toast).performMouseInput { moveTo(center) }
        mainClock.advanceTimeBy(20_000)
        onNodeWithText("Protótipo salvo").assertExists()
        onNode(toast).performMouseInput { moveTo(bottomRight.copy(x = right + 100, y = bottom + 100)) }
        mainClock.advanceTimeBy(6000)

        onNodeWithText("Protótipo salvo").assertDoesNotExist()
    }

    @Test
    fun `espera com o foco no fechar e fecha no Enter`() = runComposeUiTest {
        host()
        show("Protótipo salvo")

        onRoot().performKeyInput { pressKey(Key.Tab) }
        mainClock.advanceTimeBy(20_000)
        onNodeWithText("Protótipo salvo").assertExists()
        assertTrue(onNode(close).shows(spec.closeColor))
        onRoot().performKeyInput { pressKey(Key.Enter) }
        mainClock.advanceTimeBy(1000)

        onNodeWithText("Protótipo salvo").assertDoesNotExist()
    }

    @Test
    fun `fecha no botão`() = runComposeUiTest {
        host()
        show("Protótipo salvo", durationMillis = null)

        onNode(close).performClick()
        mainClock.advanceTimeBy(1000)

        onNodeWithText("Protótipo salvo").assertDoesNotExist()
    }

    @Test
    fun `arrastar para a esquerda fecha e um arrastar curto volta`() = runComposeUiTest {
        host()
        show("Protótipo salvo", durationMillis = null)
        val left = onNode(toast).getUnclippedBoundsInRoot().left

        onNode(toast).performTouchInput { down(center); moveBy(center.copy(-60f, 0f)); up() }
        mainClock.advanceTimeBy(1000)
        assertEquals(left, onNode(toast).getUnclippedBoundsInRoot().left)
        onNode(toast).performTouchInput { down(center); moveBy(center.copy(120f, 0f)); up() }
        mainClock.advanceTimeBy(1000)
        assertEquals(left, onNode(toast).getUnclippedBoundsInRoot().left)
        onNode(toast).performTouchInput { down(center); moveBy(center.copy(-120f, 0f)); up() }
        mainClock.advanceTimeBy(1000)

        onNodeWithText("Protótipo salvo").assertDoesNotExist()
    }

    @Test
    fun `cabem cinco e o mais novo fica embaixo`() = runComposeUiTest {
        host()
        for (i in 1..6) show("Aviso $i", durationMillis = null)

        onAllNodes(toast).assertCountEquals(5)
        onNodeWithText("Aviso 1").assertDoesNotExist()
        assertTrue(onNodeWithText("Aviso 6").getUnclippedBoundsInRoot().top > onNodeWithText("Aviso 2").getUnclippedBoundsInRoot().top)
    }

    @Test
    fun `cada tipo tem a cor do ícone e o alerta interrompe a leitura`() {
        val types = mapOf(
            GiroToastType.Info to (spec.iconInfo to LiveRegionMode.Polite),
            GiroToastType.Success to (spec.iconSuccess to LiveRegionMode.Polite),
            GiroToastType.Alert to (spec.iconAlert to LiveRegionMode.Assertive),
        )
        for ((type, expected) in types) runComposeUiTest {
            state.toasts.clear()
            host()
            show("Aviso", type)

            assertTrue(onNode(toast).shows(expected.first), type.name)
            onNodeWithText("Aviso").assert(SemanticsMatcher.expectValue(SemanticsProperties.LiveRegion, expected.second))
        }
    }

    @Test
    fun `tem as medidas do React em cada largura`() {
        // Largura da tela: a do aviso com um título curto, com um longo e a folga.
        val screens = mapOf(900 to Triple(329, 532, GiroToastSpec.viewportPaddingMd), 360 to Triple(328, 328, GiroToastSpec.viewportPaddingSm))
        for ((width, expected) in screens) runComposeUiTest {
            state.toasts.clear()
            host(width)
            show("Salvo")
            val short = onNode(toast).getUnclippedBoundsInRoot()
            state.toasts.clear()
            show("Protótipo salvo ".repeat(10))

            assertEquals(expected.first.dp, short.width)
            assertEquals(GiroToastSpec.minHeight, short.height)
            assertEquals(20.dp + expected.third, short.left)
            assertEquals(expected.second.dp, onNode(toast).getUnclippedBoundsInRoot().width)
        }
    }

    @Test
    fun `sem aviso não ocupa lugar`() = runComposeUiTest {
        giroContent { GiroToastHost(state) }

        // Só a folga da tela do teste.
        assertEquals(40.dp, onRoot().getUnclippedBoundsInRoot().height)
    }
}

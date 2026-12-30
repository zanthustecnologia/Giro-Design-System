package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsNotFocused
import androidx.compose.ui.test.assertTextEquals
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performImeAction
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.performTextReplacement
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.width
import com.zanthus.giro.tokens.GiroQuantitySpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroQuantityTest {
    private val spec = GiroQuantitySpec(light)
    private val less = hasContentDescription("Cópias, diminuir") or hasContentDescription("Cópias, decrease")
    private val more = hasContentDescription("Cópias, aumentar") or hasContentDescription("Cópias, increase")
    private var copies by mutableStateOf(1)
    private var scale by mutableStateOf(1.0)

    private val ComposeUiTest.field get() = onNode(hasSetTextAction())

    private fun ComposeUiTest.copies(min: Int = 0, max: Int = 9999, step: Int = 1) =
        giroContent { GiroQuantity(copies, { copies = it }, min = min, max = max, step = step, label = "Cópias") }

    private fun ComposeUiTest.scale(min: Double = 0.0, max: Double = 9999.0, step: Double = 1.0) =
        giroContent { GiroQuantity(scale, { scale = it }, min = min, max = max, step = step, label = "Escala") }

    @Test
    fun `os botões somam e tiram o passo e param nos limites`() = runComposeUiTest {
        copies(min = 1, max = 4, step = 2)
        onNode(less).assertIsNotEnabled()

        onNode(more).performClick()
        assertEquals(3, copies)
        onNode(more).performClick()

        // O passo passaria do máximo: fica nele.
        assertEquals(4, copies)
        onNode(more).assertIsNotEnabled()
        onNode(less).assertIsEnabled().performClick()
        assertEquals(2, copies)
        field.assertTextEquals("2")
    }

    @Test
    fun `as setas o Home e o End mudam o número`() = runComposeUiTest {
        copies(max = 20)
        field.performClick()

        val seen = listOf(Key.DirectionUp, Key.DirectionUp, Key.DirectionDown, Key.MoveEnd, Key.MoveHome).map { key ->
            field.performKeyInput { pressKey(key) }
            copies
        }

        assertEquals(listOf(2, 3, 2, 20, 0), seen)
    }

    @Test
    fun `digitar avisa a cada algarismo dentro do limite e o campo se acerta ao sair`() = runComposeUiTest {
        copies(max = 50)

        field.performTextReplacement("")
        field.assertTextEquals("")
        assertEquals(1, copies)
        field.performTextInput("7")
        assertEquals(7, copies)
        field.performTextInput("5")
        assertEquals(50, copies)
        field.assertTextEquals("75")
        field.performImeAction()

        field.assertTextEquals("50").assertIsNotFocused()
    }

    @Test
    fun `só entram algarismos e o zero à esquerda sai`() = runComposeUiTest {
        copies()

        field.performTextReplacement("a0-1,2b")

        assertEquals(12, copies)
        field.assertTextEquals("12")
    }

    @Test
    fun `vazio volta ao número de antes ao sair`() = runComposeUiTest {
        copies()
        field.performTextReplacement("")

        field.performImeAction()

        field.assertTextEquals("1")
        assertEquals(1, copies)
    }

    @Test
    fun `o Esc desfaz o que foi digitado e sai do campo`() = runComposeUiTest {
        copies()
        field.performClick()
        field.performTextReplacement("84")
        assertEquals(84, copies)

        field.performKeyInput { pressKey(Key.Escape) }

        assertEquals(1, copies)
        field.assertTextEquals("1").assertIsNotFocused()
    }

    @Test
    fun `o valor que o app troca aparece mesmo com um texto pela metade`() = runComposeUiTest {
        copies()
        field.performTextReplacement("")

        copies = 9
        waitForIdle()

        field.assertTextEquals("9")
    }

    @Test
    fun `com casas decimais arredonda e aceita uma vírgula só`() = runComposeUiTest {
        scale = 0.1
        scale(step = 0.2)
        field.assertTextEquals("0,10")

        onNode(hasContentDescription("Escala, aumentar") or hasContentDescription("Escala, increase")).performClick()
        assertEquals(0.3, scale)
        field.performTextReplacement("1,2,5")
        field.assertTextEquals("1,25")
        assertEquals(1.25, scale)
        field.performTextReplacement("2,")
        field.assertTextEquals("2,")
        assertEquals(2.0, scale)
        field.performTextReplacement("2,349")
        field.performImeAction()

        assertEquals(2.35, scale)
        field.assertTextEquals("2,35")
    }

    @Test
    fun `com mínimo negativo aceita o sinal`() = runComposeUiTest {
        scale(min = -10.0)

        field.performTextReplacement("-0,5")

        assertEquals(-0.5, scale)
        field.performImeAction()
        field.assertTextEquals("-0,50")
    }

    @Test
    fun `o campo tem nome acompanha o número e mostra o foco`() = runComposeUiTest {
        copies()
        val narrow = field.getUnclippedBoundsInRoot().width
        assertTrue(!screenShows(spec.focusOutlineColor))

        copies = 1000
        waitForIdle()
        field.performClick()

        onNode(hasSetTextAction() and hasContentDescription("Cópias")).assertIsFocused()
        assertTrue(field.getUnclippedBoundsInRoot().width > narrow)
        assertTrue(screenShows(spec.focusOutlineColor))
    }

    @Test
    fun `com inputSize a largura não muda com o número`() = runComposeUiTest {
        giroContent {
            Column {
                GiroQuantity(1, {}, inputSize = 4)
                GiroQuantity(1000, {}, inputSize = 4)
            }
        }

        assertEquals(1, listOf("1", "1000").map { onNode(hasText(it)).getUnclippedBoundsInRoot().width }.toSet().size)
    }

    @Test
    fun `desabilitado não muda`() = runComposeUiTest {
        giroContent { GiroQuantity(5, {}, enabled = false, label = "Cópias") }

        onNode(less).assertIsNotEnabled()
        onNode(more).assertIsNotEnabled()
        onNode(hasContentDescription("Cópias")).assertIsNotEnabled()
    }
}

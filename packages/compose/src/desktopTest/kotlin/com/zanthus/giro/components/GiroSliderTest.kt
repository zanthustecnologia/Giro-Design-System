package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsNotFocused
import androidx.compose.ui.test.assertRangeInfoEquals
import androidx.compose.ui.test.click
import androidx.compose.ui.test.isRoot
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performSemanticsAction
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.swipe
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroSliderSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroSliderTest {
    private val spec = GiroSliderSpec(light)
    private var value by mutableStateOf(40f)
    private var finished = 0

    private fun ComposeUiTest.slider() = onNodeWithContentDescription("Volume")

    /** Com 220 de largura e a bolinha de 20, a trilha tem 200: cada 2 px valem 1. */
    private fun ComposeUiTest.volume(steps: Int = 0, enabled: Boolean = true, label: String? = null, direction: LayoutDirection = LayoutDirection.Ltr) = giroContent {
        CompositionLocalProvider(LocalLayoutDirection provides direction) {
            GiroSlider(
                value = value,
                onValueChange = { value = it },
                modifier = Modifier.width(220.dp).semantics { contentDescription = "Volume" },
                valueRange = 0f..100f,
                steps = steps,
                valueLabel = label,
                enabled = enabled,
                onValueChangeFinished = { finished++ },
            )
        }
    }

    @Test
    fun `o toque na trilha leva ao ponto e avisa que terminou`() = runComposeUiTest {
        volume()

        slider().performTouchInput { click(Offset(160f, centerY)) }

        assertEquals(75f, value)
        assertEquals(1, finished)
    }

    @Test
    fun `arrastar segue o dedo para nas pontas e avisa uma vez no fim`() = runComposeUiTest {
        volume()

        slider().performTouchInput { swipe(Offset(90f, centerY), Offset(400f, centerY)) }
        waitForIdle()

        assertEquals(100f, value)
        assertEquals(1, finished)
    }

    @Test
    fun `com paradas o valor cai na mais próxima`() = runComposeUiTest {
        volume(steps = 3)

        slider().performTouchInput { click(Offset(130f, centerY)) }

        assertEquals(50f, value)
    }

    @Test
    fun `da direita para a esquerda a trilha e as setas invertem`() = runComposeUiTest {
        volume(direction = LayoutDirection.Rtl)

        slider().performTouchInput { click(Offset(60f, centerY)) }
        assertEquals(75f, value)

        onRoot().performKeyInput { pressKey(Key.Tab); pressKey(Key.DirectionLeft) }
        assertEquals(76f, value, 0.01f)
    }

    @Test
    fun `as teclas andam um passo dez passos e vão às pontas`() = runComposeUiTest {
        volume()
        val press = { key: Key -> onNodeWithContentDescription("Volume").performKeyInput { pressKey(key) } }
        onRoot().performKeyInput { pressKey(Key.Tab) }

        press(Key.DirectionRight)
        assertEquals(41f, value, 0.01f)
        press(Key.DirectionDown)
        assertEquals(40f, value, 0.01f)
        press(Key.PageUp)
        assertEquals(50f, value, 0.01f)
        press(Key.MoveEnd)
        assertEquals(100f, value)
        press(Key.MoveHome)
        assertEquals(0f, value)
        assertEquals(5, finished)
    }

    @Test
    fun `o leitor de tela recebe a faixa e o valor por extenso e pode mudar`() = runComposeUiTest {
        volume(label = "40 por cento")
        slider()
            .assertRangeInfoEquals(ProgressBarRangeInfo(40f, 0f..100f, 0))
            .assert(SemanticsMatcher.expectValue(SemanticsProperties.StateDescription, "40 por cento"))

        slider().performSemanticsAction(SemanticsActions.SetProgress) { it(70f) }

        assertEquals(70f, value, 0.01f)
    }

    @Test
    fun `o foco do teclado mostra o halo e o balão do valor`() = runComposeUiTest {
        volume(label = "40%")
        assertFalse(slider().shows(spec.haloColor))
        onAllNodes(isRoot()).fetchSemanticsNodes().let { assertEquals(1, it.size) }

        onRoot().performKeyInput { pressKey(Key.Tab) }

        assertTrue(slider().shows(spec.haloColor))
        onAllNodes(isRoot()).fetchSemanticsNodes().let { assertEquals(2, it.size) }
    }

    @Test
    fun `depois do clique as setas seguem dali e mostram o foco`() = runComposeUiTest {
        volume()

        slider().performMouseInput { click(); moveTo(Offset(-50f, -50f)) }
        slider().assertIsFocused()
        assertFalse(slider().shows(spec.haloColor))
        slider().performKeyInput { pressKey(Key.DirectionRight) }

        assertEquals(51f, value, 0.01f)
        assertTrue(slider().shows(spec.haloColor))
    }

    @Test
    fun `o toque não tira o foco de outro lugar`() = runComposeUiTest {
        volume()

        slider().performTouchInput { click() }

        slider().assertIsNotFocused()
    }

    @Test
    fun `desabilitado não muda e usa as cores do token`() = runComposeUiTest {
        volume(enabled = false)

        slider().assertIsNotEnabled().performTouchInput { click(Offset(160f, centerY)) }

        assertEquals(40f, value)
        assertTrue(slider().shows(spec.thumbColorDisabled))
        assertTrue(slider().shows(spec.trackColorActiveDisabled))
    }

    @Test
    fun `uma faixa impossível é recusada`() {
        assertFailsWith<IllegalArgumentException> { runComposeUiTest { giroContent { Column { GiroSlider(0f, {}, valueRange = 1f..1f) } } } }
        assertFailsWith<IllegalArgumentException> { runComposeUiTest { giroContent { Column { GiroSlider(0f, {}, steps = -1) } } } }
    }
}

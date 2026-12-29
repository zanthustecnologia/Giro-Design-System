package com.zanthus.giro.components

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.click
import androidx.compose.ui.test.longClick
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntRect
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.LayoutDirection
import com.zanthus.giro.tokens.GiroTooltipSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroTooltipTest {
    private var clicks = 0
    private var enabled by mutableStateOf(true)

    private fun ComposeUiTest.tooltip() = giroContent {
        GiroTooltip("Exclui para sempre", enabled = enabled) { GiroButton("Excluir", onClick = { clicks++ }) }
    }

    private fun ComposeUiTest.button() = onNodeWithText("Excluir")

    private fun ComposeUiTest.bubble() = onNodeWithText("Exclui para sempre")

    @Test
    fun `abre com o mouse parado em cima e fecha quando ele sai`() = runComposeUiTest {
        tooltip()
        mainClock.autoAdvance = false

        button().performMouseInput { enter(center) }
        mainClock.advanceTimeBy(600)
        bubble().assertDoesNotExist()
        mainClock.advanceTimeBy(400)
        assertTrue(bubble().shows(GiroTooltipSpec(light).background))

        button().performMouseInput { exit() }
        mainClock.advanceTimeBy(500)
        bubble().assertDoesNotExist()
    }

    @Test
    fun `clicar com o mouse fecha a dica e o clique vale`() = runComposeUiTest {
        tooltip()
        button().performMouseInput { enter(center) }
        mainClock.advanceTimeBy(1000)
        bubble().assertExists()

        button().performMouseInput { click() }

        bubble().assertDoesNotExist()
        assertEquals(1, clicks)
    }

    @Test
    fun `abre com o foco do teclado e Esc fecha`() = runComposeUiTest {
        tooltip()

        onRoot().performKeyInput { pressKey(Key.Tab) }
        bubble().assertExists()

        button().performKeyInput { pressKey(Key.Escape) }
        bubble().assertDoesNotExist()
    }

    @Test
    fun `no toque abre ao segurar sem clicar e fecha depois de um tempo`() = runComposeUiTest {
        tooltip()
        mainClock.autoAdvance = false

        button().performTouchInput { longClick() }
        mainClock.advanceTimeBy(100)
        bubble().assertExists()
        assertEquals(0, clicks)

        mainClock.advanceTimeBy(3000)
        bubble().assertDoesNotExist()
    }

    @Test
    fun `o toque rápido só clica`() = runComposeUiTest {
        tooltip()

        button().performTouchInput { click() }

        bubble().assertDoesNotExist()
        assertEquals(1, clicks)
    }

    @Test
    fun `desligada não abre e religada não volta sozinha`() = runComposeUiTest {
        tooltip()
        onRoot().performKeyInput { pressKey(Key.Tab) }
        bubble().assertExists()

        enabled = false
        bubble().assertDoesNotExist()

        enabled = true
        bubble().assertDoesNotExist()
    }

    @Test
    fun `fica do lado pedido alinhada e dentro da janela`() {
        val window = IntSize(400, 400)
        val size = IntSize(100, 40)
        val middle = IntRect(150, 150, 250, 190)
        fun at(side: GiroSide, align: GiroAlign = GiroAlign.Start, anchor: IntRect = middle, direction: LayoutDirection = LayoutDirection.Ltr) =
            PopupPosition(side, align, gap = 10).calculatePosition(anchor, window, direction, size)

        assertEquals(IntOffset(150, 200), at(GiroSide.Bottom))
        assertEquals(IntOffset(150, 100), at(GiroSide.Top))
        assertEquals(IntOffset(260, 150), at(GiroSide.Right))
        assertEquals(IntOffset(40, 150), at(GiroSide.Left))

        val wide = IntRect(100, 150, 300, 190)
        assertEquals(100, at(GiroSide.Bottom, GiroAlign.Start, wide).x)
        assertEquals(150, at(GiroSide.Bottom, GiroAlign.Center, wide).x)
        assertEquals(200, at(GiroSide.Bottom, GiroAlign.End, wide).x)
        assertEquals(200, at(GiroSide.Bottom, GiroAlign.Start, wide, LayoutDirection.Rtl).x)

        // Sem espaço embaixo, vai para cima; na beira, é empurrada para dentro.
        assertEquals(IntOffset(150, 310), at(GiroSide.Bottom, anchor = IntRect(150, 360, 250, 400)))
        assertEquals(IntOffset(300, 200), at(GiroSide.Bottom, anchor = IntRect(380, 150, 400, 190)))
    }
}

package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.isRoot
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.click
import androidx.compose.ui.test.requestFocus
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroTokens
import kotlin.test.Test
import kotlin.test.assertEquals

@OptIn(ExperimentalTestApi::class)
class GiroPopoverTest {
    private var open by mutableStateOf(false)
    private var dismissals = 0

    private fun ComposeUiTest.popover(side: GiroSide = GiroSide.Left, takesFocus: Boolean = true) = giroContent {
        Box(Modifier.padding(200.dp)) {
            GiroPopover(open, { open = false; dismissals++ }, { Text("Resumo", Modifier.testTag("content").size(100.dp, 60.dp)) }, side = side, takesFocus = takesFocus) {
                GiroButton("Abrir", { open = !open }, Modifier.testTag("anchor"))
            }
        }
    }

    private fun ComposeUiTest.clickOutside() {
        onAllNodes(isRoot()).onFirst().performMouseInput { click(topLeft) }
        waitForIdle()
    }

    @Test
    fun `abre ao lado do elemento, com a folga do token`() {
        for (side in GiroSide.entries) runComposeUiTest {
            open = true
            popover(side)
            val anchor = onNodeWithTag("anchor").getUnclippedBoundsInRoot()
            val box = onNodeWithTag("content").getUnclippedBoundsInRoot()

            val gap = when (side) {
                GiroSide.Top -> anchor.top - box.bottom
                GiroSide.Right -> box.left - anchor.right
                GiroSide.Bottom -> box.top - anchor.bottom
                GiroSide.Left -> anchor.left - box.right
            }
            assertEquals(GiroTokens.spaceGapXs, gap, side.name)
        }
    }

    @Test
    fun `o botão abre e o toque fora fecha`() = runComposeUiTest {
        popover()
        onNodeWithText("Resumo").assertDoesNotExist()

        onNodeWithText("Abrir").performClick()
        waitForIdle()
        onNodeWithText("Resumo").assertExists()

        clickOutside()
        assertEquals(1, dismissals)
        onNodeWithText("Resumo").assertDoesNotExist()
    }

    @Test
    fun `sem levar o foco, ele fica no elemento e o toque fora não fecha`() = runComposeUiTest {
        popover(takesFocus = false)
        onNodeWithTag("anchor").requestFocus()
        open = true
        waitForIdle()

        onNodeWithTag("anchor").assertIsFocused()
        clickOutside()
        assertEquals(0, dismissals)
        onNodeWithText("Resumo").assertExists()

        onNodeWithText("Abrir").performClick()
        waitForIdle()
        onNodeWithText("Resumo").assertDoesNotExist()
    }
}

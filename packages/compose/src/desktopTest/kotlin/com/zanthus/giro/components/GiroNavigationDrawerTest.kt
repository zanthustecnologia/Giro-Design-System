package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.click
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.test.swipeLeft
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroDrawerSpec
import com.zanthus.giro.tokens.GiroNavigationDrawerSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroNavigationDrawerTest {
    private val groups = listOf(
        GiroNavigationGroup(listOf(navigationItem("Início"), navigationItem("Cores"))),
        GiroNavigationGroup(listOf(navigationItem("Ajustes"), navigationItem("Conta", enabled = false)), title = "Mais"),
    )
    private var open by mutableStateOf(false)
    private var selected by mutableStateOf<Int?>(0)
    private var dismissals = 0

    private fun ComposeUiTest.drawer() = giroContent {
        GiroNavigationDrawer(
            open = open,
            onDismiss = { open = false; dismissals++ },
            groups = groups,
            selectedIndex = selected,
            onSelect = { selected = it },
            modifier = Modifier.testTag("page").size(600.dp, 400.dp),
            header = { Text("Marca") },
        ) {
            Column {
                GiroButton("Menu", onClick = { open = true })
                GiroButton("Outro", onClick = {})
            }
        }
    }

    @Test
    fun `fechada não tem destinos nem para o Tab`() = runComposeUiTest {
        drawer()

        onNodeWithText("Início").assertDoesNotExist()
        onRoot().performKeyInput { pressKey(Key.Tab); pressKey(Key.Tab) }
        onNodeWithText("Outro").assertIsFocused()
    }

    @Test
    fun `aberta mostra os grupos com a caixa e as cores do token`() = runComposeUiTest {
        open = true
        drawer()
        val spec = GiroNavigationDrawerSpec(light)

        onNodeWithText("Marca").assertExists()
        onNodeWithText("Mais").assertExists()
        onNodeWithText("Conta").assertIsNotEnabled()
        onNodeWithText("Cores").assertHeightIsEqualTo(GiroNavigationDrawerSpec.itemHeight)
        assertTrue(onNodeWithText("Início").assertIsSelected().shows(spec.indicatorBackground))
        assertTrue(onNodeWithText("Cores").shows(spec.iconColor))
        assertTrue(screenShows(GiroDrawerSpec(light).border))
    }

    @Test
    fun `o conteúdo de trás some para o leitor de tela`() = runComposeUiTest {
        drawer()
        onNodeWithText("Menu").performClick()

        onNodeWithText("Início").assertExists()
        onNodeWithText("Outro").assertDoesNotExist()

        open = false
        waitForIdle()
        onNodeWithText("Outro").assertExists()
        onNodeWithText("Início").assertDoesNotExist()
    }

    @Test
    fun `escolher conta de um grupo para o outro e fecha`() = runComposeUiTest {
        open = true
        drawer()

        onNodeWithText("Ajustes").performClick()
        waitForIdle()

        assertEquals(2, selected)
        assertFalse(open)
        assertEquals(1, dismissals)
    }

    @Test
    fun `o toque fora fecha e avisa uma vez`() = runComposeUiTest {
        open = true
        drawer()

        onNodeWithTag("page").performTouchInput { click(Offset(width - 20f, height / 2f)) }
        waitForIdle()

        assertFalse(open)
        assertEquals(1, dismissals)
    }

    @Test
    fun `arrastar para a esquerda fecha`() = runComposeUiTest {
        open = true
        drawer()

        onNodeWithTag("page").performTouchInput { swipeLeft() }
        waitForIdle()

        assertFalse(open)
    }

    @Test
    fun `Esc fecha e o foco volta para quem abriu`() = runComposeUiTest {
        drawer()
        onRoot().performKeyInput { pressKey(Key.Tab); pressKey(Key.Enter) }
        waitForIdle()
        assertTrue(open)

        onRoot().performKeyInput { pressKey(Key.Escape) }
        waitForIdle()

        assertFalse(open)
        onNodeWithText("Menu").assertIsFocused()
    }

    @Test
    fun `aberta segura o foco e as setas passam de um grupo para o outro`() = runComposeUiTest {
        drawer()
        onRoot().performKeyInput { pressKey(Key.Tab); pressKey(Key.Enter) }
        waitForIdle()

        onRoot().performKeyInput { pressKey(Key.Tab) }
        onNodeWithText("Início").assertIsFocused()
        onRoot().performKeyInput { pressKey(Key.DirectionDown); pressKey(Key.DirectionDown) }
        onNodeWithText("Ajustes").assertIsFocused()

        // Não sai para o conteúdo de trás.
        onRoot().performKeyInput { repeat(4) { pressKey(Key.Tab) } }
        onRoot().performKeyInput { pressKey(Key.Enter) }
        waitForIdle()
        assertEquals(2, selected)
    }
}

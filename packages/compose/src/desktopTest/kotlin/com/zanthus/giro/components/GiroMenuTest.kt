package com.zanthus.giro.components

import androidx.compose.ui.input.key.Key
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.isPopup
import androidx.compose.ui.test.isRoot
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.onLast
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.width
import com.zanthus.giro.tokens.GiroMenuSpec
import com.zanthus.giro.tokens.GiroTokens
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroMenuTest {
    private val clicks = mutableListOf<String>()
    private val items = listOf("Editar" to true, "Mover" to false, "Excluir" to true).map { (label, enabled) -> GiroMenuItem(label, { clicks += label }, enabled = enabled) }

    private fun ComposeUiTest.menu(anchored: Boolean) = giroContent {
        GiroMenu(items, title = "Protótipo", anchored = anchored) { open -> GiroButton("Ações", onClick = open) }
    }

    @Test
    fun `abre na folha de baixo, com o título`() = runComposeUiTest {
        menu(anchored = false)
        onNodeWithText("Editar").assertDoesNotExist()

        onNodeWithText("Ações").performClick()
        waitForIdle()

        onNodeWithText("Protótipo").assertIsDisplayed()
        onNodeWithText("Editar").assertHeightIsEqualTo(GiroMenuSpec.itemHeight)
        onNodeWithText("Mover").assertIsNotEnabled()
    }

    @Test
    fun `o item fecha a folha e chama a ação uma vez`() = runComposeUiTest {
        menu(anchored = false)
        onNodeWithText("Ações").performClick()
        waitForIdle()

        onNodeWithText("Excluir").performClick()
        waitForIdle()

        assertEquals(listOf("Excluir"), clicks)
        onNodeWithText("Editar").assertDoesNotExist()
    }

    @Test
    fun `preso ao botão, abre embaixo dele e fecha ao escolher`() = runComposeUiTest {
        menu(anchored = true)
        val button = onNodeWithText("Ações").getUnclippedBoundsInRoot()

        onNodeWithText("Ações").performClick()
        waitForIdle()

        onNodeWithText("Protótipo").assertDoesNotExist()
        val item = onNodeWithText("Editar").getUnclippedBoundsInRoot()
        assertEquals(button.bottom + GiroTokens.spaceGapXs + GiroMenuSpec.borderWidth + GiroMenuSpec.padding, item.top)
        assertEquals(GiroMenuSpec.minWidth, item.width + (GiroMenuSpec.padding + GiroMenuSpec.borderWidth) * 2)

        onNodeWithText("Editar").performClick()
        waitForIdle()
        assertEquals(listOf("Editar"), clicks)
        onNodeWithText("Editar").assertDoesNotExist()
    }

    @Test
    fun `o mouse em cima muda o fundo do item`() = runComposeUiTest {
        menu(anchored = true)
        onNodeWithText("Ações").performClick()
        waitForIdle()

        onNodeWithText("Editar").performMouseInput { moveTo(center) }

        assertTrue(onNodeWithText("Editar").shows(GiroMenuSpec(light).itemBackgroundHover))
    }

    @Test
    fun `pelo teclado, abre no primeiro item e as setas pulam o desabilitado`() = runComposeUiTest {
        menu(anchored = true)
        onAllNodes(isRoot()).onFirst().performKeyInput { pressKey(Key.Tab); pressKey(Key.Enter) }
        waitForIdle()
        onNodeWithText("Editar").assertIsFocused()

        onNode(isPopup()).performKeyInput { pressKey(Key.DirectionDown) }
        onNodeWithText("Excluir").assertIsFocused()
        onAllNodes(isRoot()).onLast().performKeyInput { pressKey(Key.Enter) }
        waitForIdle()

        assertEquals(listOf("Excluir"), clicks)
    }
}

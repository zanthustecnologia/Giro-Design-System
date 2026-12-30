package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertCountEquals
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotSelected
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroTabBarSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroTabBarTest {
    private val spec = GiroTabBarSpec(light)
    private val tabs = listOf("Geral", "Código", "Histórico")
    private var selected by mutableIntStateOf(0)

    private fun ComposeUiTest.bar(tabs: List<String> = this@GiroTabBarTest.tabs, scrollable: Boolean = false) = giroContent {
        Box(Modifier.testTag("bar").width(300.dp)) { GiroTabBar(tabs, selected, { selected = it }, scrollable = scrollable) }
    }

    @Test
    fun `dividem a largura na altura do token e formam um grupo`() = runComposeUiTest {
        bar()

        for (name in tabs) onNodeWithText(name).assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Tab)).assertWidthIsEqualTo(100.dp)
        onNodeWithTag("bar").assertHeightIsEqualTo(GiroTabBarSpec.height)
        onAllNodes(SemanticsMatcher.keyIsDefined(SemanticsProperties.SelectableGroup)).assertCountEquals(1)
    }

    @Test
    fun `o toque abre a aba e o traço vai para ela`() = runComposeUiTest {
        bar()
        onNodeWithText("Geral").assertIsSelected()
        assertTrue(onNodeWithText("Geral").shows(spec.indicatorColor))
        assertTrue(onNodeWithText("Código").shows(spec.dividerColor))

        onNodeWithText("Histórico").performClick()

        onNodeWithText("Histórico").assertIsSelected()
        onNodeWithText("Geral").assertIsNotSelected()
        assertTrue(onNodeWithText("Histórico").shows(spec.indicatorColor))
        assertTrue(onNodeWithText("Geral").shows(spec.dividerColor))
    }

    @Test
    fun `as setas abrem a vizinha e dão a volta`() = runComposeUiTest {
        bar()
        onRoot().performKeyInput { pressKey(Key.Tab) }
        onNodeWithText("Geral").assertIsFocused()
        assertTrue(onNodeWithText("Geral").shows(spec.backgroundHover))

        onRoot().performKeyInput { pressKey(Key.DirectionRight) }
        assertEquals(1, selected)
        onNodeWithText("Código").assertIsFocused()

        onRoot().performKeyInput { pressKey(Key.DirectionLeft); pressKey(Key.DirectionLeft) }
        assertEquals(2, selected)
    }

    @Test
    fun `mostra o hover`() = runComposeUiTest {
        bar()

        onNodeWithText("Código").performMouseInput { enter(center) }

        assertTrue(onNodeWithText("Código").shows(spec.backgroundHover))
    }

    @Test
    fun `rolando a aba aberta aparece inteira`() = runComposeUiTest {
        bar(List(12) { "Aba número $it" }, scrollable = true)
        val bar = onNodeWithTag("bar").getUnclippedBoundsInRoot()
        assertTrue(onNodeWithText("Aba número 9").getUnclippedBoundsInRoot().left > bar.right)

        selected = 9
        waitForIdle()
        assertTrue(onNodeWithText("Aba número 9").getUnclippedBoundsInRoot().right <= bar.right)

        selected = 0
        waitForIdle()
        assertEquals(bar.left, onNodeWithText("Aba número 0").getUnclippedBoundsInRoot().left)
    }

    @Test
    fun `abrir uma tela com a barra embaixo não rola a tela`() = runComposeUiTest {
        giroContent {
            Column(Modifier.height(200.dp).width(300.dp).verticalScroll(rememberScrollState())) {
                Box(Modifier.testTag("top").height(400.dp))
                GiroTabBar(List(12) { "Aba número $it" }, 9, {}, scrollable = true)
            }
        }

        assertEquals(20.dp, onNodeWithTag("top").getUnclippedBoundsInRoot().top)
    }
}

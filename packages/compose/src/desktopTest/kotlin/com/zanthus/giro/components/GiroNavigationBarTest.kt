package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.width
import androidx.compose.material3.LocalContentColor
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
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
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsNotSelected
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroNavigationBarSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

/** Um destino com um quadrado na cor do ícone, para conferir a cor na imagem. */
internal fun navigationItem(label: String, enabled: Boolean = true) =
    GiroNavigationItem(label, icon = { Box(Modifier.fillMaxSize().background(LocalContentColor.current)) }, enabled = enabled)

@OptIn(ExperimentalTestApi::class)
class GiroNavigationBarTest {
    private val spec = GiroNavigationBarSpec(light)
    private val items = listOf(navigationItem("Início"), navigationItem("Cores"), navigationItem("Ajuda", enabled = false), navigationItem("Conta"))
    private var selected by mutableStateOf<Int?>(0)

    private fun ComposeUiTest.bar() = giroContent {
        Box(Modifier.testTag("bar").width(400.dp)) { GiroNavigationBar(items, selected, { selected = it }) }
    }

    @Test
    fun `os destinos dividem a largura na altura do token`() = runComposeUiTest {
        bar()

        for (item in items) {
            onNodeWithText(item.label)
                .assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Tab))
                .assertWidthIsEqualTo(100.dp)
                .assertHeightIsEqualTo(GiroNavigationBarSpec.height)
        }
        assertTrue(onNodeWithTag("bar").shows(spec.background))
    }

    @Test
    fun `o escolhido tem o indicador e a cor da marca`() = runComposeUiTest {
        bar()
        onNodeWithText("Início").assertIsSelected()
        assertTrue(onNodeWithText("Início").shows(spec.indicatorBackground))
        assertTrue(onNodeWithText("Início").shows(spec.iconColorSelected))
        assertTrue(onNodeWithText("Cores").shows(spec.iconColor))
        assertTrue(onNodeWithText("Ajuda").shows(spec.iconColorDisabled))

        onNodeWithText("Cores").performClick()

        onNodeWithText("Cores").assertIsSelected()
        onNodeWithText("Início").assertIsNotSelected()
        assertFalse(onNodeWithText("Início").shows(spec.indicatorBackground))
    }

    @Test
    fun `sem nenhum escolhido nenhum tem o indicador`() = runComposeUiTest {
        selected = null
        bar()

        for (item in items) onNodeWithText(item.label).assertIsNotSelected()
        assertFalse(onNodeWithTag("bar").shows(spec.indicatorBackground))
    }

    @Test
    fun `o desabilitado não responde`() = runComposeUiTest {
        bar()

        onNodeWithText("Ajuda").assertIsNotEnabled().performClick()

        assertEquals(0, selected)
    }

    @Test
    fun `as setas pulam o desabilitado e só Enter abre`() = runComposeUiTest {
        bar()
        onRoot().performKeyInput { pressKey(Key.Tab) }
        onNodeWithText("Início").assertIsFocused()
        assertTrue(screenShows(light.focusRingDefault))

        onRoot().performKeyInput { pressKey(Key.DirectionRight); pressKey(Key.DirectionRight) }
        onNodeWithText("Conta").assertIsFocused()
        assertEquals(0, selected)

        onRoot().performKeyInput { pressKey(Key.Enter) }
        assertEquals(3, selected)
    }

    @Test
    fun `mostra o hover`() = runComposeUiTest {
        bar()

        onNodeWithText("Cores").performMouseInput { enter(center) }

        assertTrue(onNodeWithText("Cores").shows(light.surfaceSunken))
    }
}

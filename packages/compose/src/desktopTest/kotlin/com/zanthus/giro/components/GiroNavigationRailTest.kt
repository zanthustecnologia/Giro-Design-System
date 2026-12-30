package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.height
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performScrollTo
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroNavigationRailSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroNavigationRailTest {
    private val spec = GiroNavigationRailSpec(light)
    private val items = listOf(navigationItem("Início"), navigationItem("Cores"), navigationItem("Conta", enabled = false))
    private var selected by mutableStateOf<Int?>(0)

    private fun ComposeUiTest.rail(height: Dp = 400.dp, items: List<GiroNavigationItem> = this@GiroNavigationRailTest.items, alignment: Alignment.Vertical = Alignment.Top) = giroContent {
        Box(Modifier.testTag("rail").height(height)) {
            GiroNavigationRail(items, selected, { selected = it }, alignment = alignment, header = { Text("Topo") }, footer = { Text("Base") })
        }
    }

    @Test
    fun `tem a largura e as cores do token`() = runComposeUiTest {
        rail()

        onNodeWithTag("rail").assertWidthIsEqualTo(GiroNavigationRailSpec.minWidth)
        assertTrue(onNodeWithTag("rail").shows(spec.background))
        assertTrue(onNodeWithText("Início").assertIsSelected().shows(spec.indicatorBackground))
        assertTrue(onNodeWithText("Início").shows(spec.iconColorSelected))
        assertTrue(onNodeWithText("Cores").shows(spec.iconColor))
        assertTrue(onNodeWithText("Conta").shows(light.iconDisabled))
    }

    @Test
    fun `um nome comprido alarga a coluna em vez de cortar`() = runComposeUiTest {
        rail(items = listOf(navigationItem("Visualização de dados")))

        assertTrue(onNodeWithTag("rail").getUnclippedBoundsInRoot().let { it.right - it.left } > GiroNavigationRailSpec.minWidth)
    }

    @Test
    fun `o topo fica acima e a base embaixo dos destinos`() = runComposeUiTest {
        rail(alignment = Alignment.CenterVertically)

        val tops = listOf("Topo", "Início", "Cores", "Conta", "Base").map { onNodeWithText(it).getUnclippedBoundsInRoot().top }
        assertEquals(tops.sorted(), tops)
        assertTrue(tops[1] - tops[0] > 60.dp)
    }

    @Test
    fun `as setas levam o foco e Enter abre`() = runComposeUiTest {
        rail()
        onRoot().performKeyInput { pressKey(Key.Tab); pressKey(Key.DirectionDown) }
        onNodeWithText("Cores").assertIsFocused()
        assertTrue(screenShows(light.focusRingDefault))
        assertEquals(0, selected)

        onRoot().performKeyInput { pressKey(Key.Enter) }
        assertEquals(1, selected)

        // O desabilitado fica de fora, e a seta dá a volta.
        onRoot().performKeyInput { pressKey(Key.DirectionDown) }
        onNodeWithText("Início").assertIsFocused()
    }

    @Test
    fun `numa janela baixa os destinos rolam entre o topo e a base`() = runComposeUiTest {
        rail(height = 220.dp, items = List(6) { navigationItem("Destino $it") })

        onNodeWithText("Destino 5").performScrollTo().performClick()

        assertEquals(5, selected)
        onNodeWithText("Topo").assertIsDisplayed()
        onNodeWithText("Base").assertIsDisplayed()
    }
}

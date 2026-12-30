package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.material3.LocalContentColor
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.width
import com.zanthus.giro.tokens.GiroToggleButtonSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroToggleButtonTest {
    private val spec = GiroToggleButtonSpec(light)
    private val items = listOf(
        GiroToggleItem("a", "Lista"),
        GiroToggleItem("b", "Grade", enabled = false),
        GiroToggleItem("c", "Etiquetas"),
    )

    @Test
    fun `sozinho liga e desliga com o fundo de cada estado`() = runComposeUiTest {
        var pressed by mutableStateOf(false)
        giroContent { GiroToggleButton("Negrito", pressed, { pressed = it }) }
        val button = onNodeWithText("Negrito").assertIsOff().assertHeightIsEqualTo(GiroToggleButtonSpec.lgHeight)
        assertTrue(button.shows(spec.offBorderDefault))

        button.performMouseInput { enter(center) }
        assertTrue(button.shows(spec.offBackgroundHover))
        button.performMouseInput { exit() }

        button.performClick().assertIsOn()
        assertTrue(button.shows(spec.onBackgroundDefault) || button.shows(spec.onBackgroundHover))
        assertFalse(button.shows(spec.offBorderDefault))
    }

    @Test
    fun `só com ícone fica quadrado e diz o nome`() = runComposeUiTest {
        giroContent {
            GiroToggleButton("Negrito", false, {}, size = GiroToggleButtonSize.Sm, icon = { Box(Modifier.background(LocalContentColor.current)) }, iconOnly = true)
        }

        onNodeWithContentDescription("Negrito").assertWidthIsEqualTo(GiroToggleButtonSpec.smHeight).assertHeightIsEqualTo(GiroToggleButtonSpec.smHeight)
        assertTrue(onNodeWithContentDescription("Negrito").shows(spec.offColorDefault))
        assertFailsWith<IllegalArgumentException> { GiroToggleItem("a", "Lista", iconOnly = true) }
    }

    @Test
    fun `no grupo um de cada vez e desligar deixa vazio`() = runComposeUiTest {
        var selected by mutableStateOf(setOf("a"))
        giroContent { GiroToggleButton(items, selected, { selected = it }) }
        onNodeWithText("Lista").assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.RadioButton)).assertIsSelected()

        onNodeWithText("Etiquetas").performClick()
        assertEquals(setOf("c"), selected)

        onNodeWithText("Etiquetas").performClick()
        assertEquals(emptySet(), selected)
    }

    @Test
    fun `com requireSelection o último não desliga`() = runComposeUiTest {
        var selected by mutableStateOf(setOf("a"))
        var multiple by mutableStateOf(false)
        giroContent { GiroToggleButton(items, selected, { selected = it }, multiple = multiple, requireSelection = true) }

        onNodeWithText("Lista").performClick()
        assertEquals(setOf("a"), selected)

        multiple = true
        onNodeWithText("Etiquetas").performClick()
        assertEquals(setOf("a", "c"), selected)
        onNodeWithText("Lista").performClick()
        onNodeWithText("Etiquetas").performClick()
        assertEquals(setOf("c"), selected)
    }

    @Test
    fun `os botões têm a largura do maior e dividem a borda`() = runComposeUiTest {
        giroContent { GiroToggleButton(items, setOf("a"), {}) }
        val (first, second, third) = items.map { onNodeWithText(it.label).getUnclippedBoundsInRoot() }

        assertEquals(third.width.value, first.width.value, 1f)
        assertEquals(GiroToggleButtonSpec.offBorderWidth, first.right - second.left)
    }

    @Test
    fun `as setas passam o foco e pulam o desabilitado sem ligar`() = runComposeUiTest {
        var changes = 0
        giroContent { GiroToggleButton(items, setOf("a"), { changes++ }) }
        onRoot().performKeyInput { pressKey(Key.Tab) }
        onNodeWithText("Lista").assertIsFocused()
        assertTrue(screenShows(spec.focusOutlineColor))

        onRoot().performKeyInput { pressKey(Key.DirectionRight) }
        onNodeWithText("Etiquetas").assertIsFocused()
        assertEquals(0, changes)

        onRoot().performKeyInput { pressKey(Key.Spacebar) }
        assertEquals(1, changes)
    }

    @Test
    fun `desabilitado não responde e ainda mostra qual está ligado`() = runComposeUiTest {
        var changes = 0
        giroContent { GiroToggleButton(items.map { GiroToggleItem(it.value, it.label, enabled = false) }, setOf("a"), { changes++ }) }

        onNodeWithText("Lista").assertIsNotEnabled().performClick()

        assertEquals(0, changes)
        assertTrue(onNodeWithText("Lista").shows(spec.onBackgroundDisabled))
        assertFalse(onNodeWithText("Etiquetas").shows(spec.onBackgroundDisabled))
    }
}

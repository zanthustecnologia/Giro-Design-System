package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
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
import androidx.compose.ui.test.assertHasNoClickAction
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsNotSelected
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import com.zanthus.giro.tokens.GiroChipsSpec
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroChipsTest {
    private val spec = GiroChipsSpec(light)
    private val remove = if (Locale.getDefault().language == "en") "Remove Cores" else "Remover Cores"

    @Test
    fun `cada variante tem o seu fundo e sem onClick só informa`() = runComposeUiTest {
        giroContent { Column { for (variant in GiroChipsVariant.entries) GiroChips("$variant", variant = variant) } }

        assertTrue(screenShows(spec.backgroundDefault))
        assertTrue(screenShows(spec.backgroundBrand))
        assertTrue(screenShows(spec.backgroundSuccess))
        assertTrue(screenShows(spec.backgroundAlert))
        onNodeWithText("Neutral").assertHasNoClickAction()
    }

    @Test
    fun `o ícone recebe a cor do chip e dá lugar ao sinal de marcado`() = runComposeUiTest {
        var selected by mutableStateOf(false)
        giroContent {
            GiroChips("Cores", icon = { Box(Modifier.background(LocalContentColor.current)) }, selected = selected, onClick = { selected = !selected })
        }
        val chip = onNodeWithText("Cores").assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Button)).assertIsNotSelected()
        assertTrue(chip.shows(spec.backgroundDefault))

        chip.performClick()

        chip.assertIsSelected()
        assertTrue(chip.shows(spec.backgroundBrand))
        assertFalse(chip.shows(spec.backgroundDefault))
    }

    @Test
    fun `remover é um botão à parte com nome próprio`() = runComposeUiTest {
        var clicks = 0
        var removals = 0
        giroContent { GiroChips("Cores", onClick = { clicks++ }, onRemove = { removals++ }) }

        onNodeWithContentDescription(remove).performClick()
        assertEquals(0 to 1, clicks to removals)

        onNodeWithText("Cores").performClick()
        assertEquals(1 to 1, clicks to removals)
    }

    @Test
    fun `no teclado o foco passa do chip ao remover e Enter aciona`() = runComposeUiTest {
        var clicks = 0
        var removals = 0
        giroContent { GiroChips("Cores", onClick = { clicks++ }, onRemove = { removals++ }) }

        onRoot().performKeyInput { pressKey(Key.Tab) }
        onNodeWithText("Cores").assertIsFocused()
        assertTrue(screenShows(light.borderDefault))
        onRoot().performKeyInput { pressKey(Key.Enter) }
        assertEquals(1 to 0, clicks to removals)

        onRoot().performKeyInput { pressKey(Key.Tab) }
        onNodeWithContentDescription(remove).assertIsFocused()
        onRoot().performKeyInput { pressKey(Key.Enter) }
        assertEquals(1 to 1, clicks to removals)
    }

    @Test
    fun `desabilitado não responde nem remove`() = runComposeUiTest {
        var calls = 0
        giroContent { GiroChips("Cores", variant = GiroChipsVariant.Alert, enabled = false, onClick = { calls++ }, onRemove = { calls++ }) }

        onNodeWithText("Cores").assertIsNotEnabled().performClick()
        onNodeWithContentDescription(remove).assertIsNotEnabled().performClick()

        assertEquals(0, calls)
        assertTrue(onNodeWithText("Cores").shows(spec.backgroundDisabled))
    }
}

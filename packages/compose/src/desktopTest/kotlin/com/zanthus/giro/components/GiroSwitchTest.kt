package com.zanthus.giro.components

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import com.zanthus.giro.tokens.GiroSwitchSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroSwitchTest {
    private val spec = GiroSwitchSpec(light)
    private val named = Modifier.semantics { contentDescription = "Avisos" }

    private fun ComposeUiTest.switch() = onNodeWithContentDescription("Avisos")

    @Test
    fun `liga e desliga com o toque e diz o nome o papel e o estado`() = runComposeUiTest {
        var checked by mutableStateOf(false)
        giroContent { GiroSwitch(checked, { checked = it }, named) }
        switch().assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Switch))

        switch().assertIsOff().performClick()
        switch().assertIsOn()
        assertTrue(switch().shows(spec.backgroundChecked))

        switch().performClick()
        switch().assertIsOff()
        assertTrue(switch().shows(spec.thumbBackgroundDefault))
    }

    @Test
    fun `só desligado tem borda`() = runComposeUiTest {
        var checked by mutableStateOf(false)
        giroContent { GiroSwitch(checked, {}, named) }
        assertTrue(screenShows(spec.border))

        checked = true

        assertFalse(screenShows(spec.border))
    }

    @Test
    fun `mostra o hover e o foco do teclado e Espaço liga`() = runComposeUiTest {
        var checked by mutableStateOf(false)
        giroContent { GiroSwitch(checked, { checked = it }, named) }

        switch().performMouseInput { enter(center) }
        assertTrue(switch().shows(spec.backgroundHover))
        switch().performMouseInput { exit() }
        assertTrue(screenShows(spec.border))

        // O anel de foco toma o lugar da borda.
        onRoot().performKeyInput { pressKey(Key.Tab) }
        assertTrue(screenShows(spec.focusOutlineColor))
        assertFalse(screenShows(spec.border))
        switch().performKeyInput { pressKey(Key.Spacebar) }
        assertEquals(true, checked)
    }

    @Test
    fun `desabilitado não muda e usa as cores do token`() = runComposeUiTest {
        var changes = 0
        var checked by mutableStateOf(false)
        giroContent { GiroSwitch(checked, { changes++ }, named, enabled = false) }

        switch().assertIsNotEnabled().performClick()
        assertEquals(0, changes)
        assertTrue(switch().shows(spec.backgroundDisabled))

        checked = true
        assertTrue(switch().shows(spec.backgroundCheckedDisabled))
    }
}

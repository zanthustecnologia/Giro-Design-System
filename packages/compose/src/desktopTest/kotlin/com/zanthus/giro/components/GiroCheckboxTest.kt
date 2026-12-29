package com.zanthus.giro.components

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.foundation.layout.width
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHeightIsAtLeast
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroCheckboxSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroCheckboxTest {
    private val spec = GiroCheckboxSpec(light)

    @Test
    fun `marca e desmarca pelo rótulo e diz o estado`() = runComposeUiTest {
        var checked by mutableStateOf(false)
        giroContent { GiroCheckbox(checked, { checked = it }, label = "Aceito") }
        val box = onNodeWithText("Aceito").assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Checkbox))

        box.assertIsOff().performClick()
        box.assertIsOn()
        assertTrue(box.shows(spec.backgroundChecked))

        box.performClick()
        box.assertIsOff()
        assertTrue(box.shows(spec.borderDefault))
    }

    @Test
    fun `indeterminado diz o estado e o toque marca`() = runComposeUiTest {
        var result: Boolean? = null
        giroContent { GiroCheckbox(checked = true, { result = it }, label = "Todos", indeterminate = true) }

        onNodeWithText("Todos")
            .assert(SemanticsMatcher.expectValue(SemanticsProperties.ToggleableState, ToggleableState.Indeterminate))
            .performClick()

        assertEquals(true, result)
    }

    @Test
    fun `desabilitado não muda e usa as cores do token`() = runComposeUiTest {
        var changes = 0
        giroContent { GiroCheckbox(checked = true, { changes++ }, label = "Aceito", enabled = false) }
        val box = onNodeWithText("Aceito")

        box.assertIsNotEnabled().performClick()

        assertEquals(0, changes)
        assertTrue(box.shows(spec.backgroundDisabled))
    }

    @Test
    fun `mostra o hover e o foco do teclado e Espaço marca`() = runComposeUiTest {
        var checked by mutableStateOf(false)
        giroContent { GiroCheckbox(checked, { checked = it }, label = "Aceito") }
        val box = onNodeWithText("Aceito")

        box.performMouseInput { enter(center) }
        assertTrue(box.shows(spec.wrapperBackgroundHover))
        box.performMouseInput { exit() }

        onRoot().performKeyInput { pressKey(Key.Tab) }
        assertTrue(box.shows(spec.wrapperBackgroundPressed))
        box.performKeyInput { pressKey(Key.Spacebar) }
        assertEquals(true, checked)
    }

    @Test
    fun `tem a área de toque do token e o rótulo longo quebra a linha`() = runComposeUiTest {
        giroContent {
            androidx.compose.foundation.layout.Column {
                GiroCheckbox(false, {}, label = "Curto")
                GiroCheckbox(false, {}, Modifier.width(120.dp), label = "Um rótulo longo que ocupa mais de uma linha")
            }
        }

        onNodeWithText("Curto").assertHeightIsEqualTo(GiroCheckboxSpec.wrapperSize)
        onNodeWithText("Um rótulo", substring = true).assertHeightIsAtLeast(GiroCheckboxSpec.wrapperSize + 1.dp)
    }
}

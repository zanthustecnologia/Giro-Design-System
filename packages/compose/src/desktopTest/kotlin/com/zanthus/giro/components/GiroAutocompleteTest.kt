package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.unit.width
import com.zanthus.giro.tokens.GiroAutocompleteSpec
import com.zanthus.giro.tokens.GiroMenuSpec
import com.zanthus.giro.tokens.GiroTextFieldSpec
import kotlin.test.Test
import kotlin.test.assertEquals

@OptIn(ExperimentalTestApi::class)
class GiroAutocompleteTest {
    private val tools = listOf("Mapa da jornada", "Mapa de empatia", "Persona") + (1..20).map { "Teste $it" }
    private var value by mutableStateOf("")
    private val chosen = mutableListOf<String>()

    private fun ComposeUiTest.autocomplete() = giroContent {
        Column {
            GiroAutocomplete(value, { value = it }, tools.filter { it.contains(value, ignoreCase = true) }, { chosen += it }, Modifier.testTag("campo"), helperText = "Ajuda")
            GiroTextField("", {}, Modifier.testTag("outro"))
        }
    }

    private fun option(text: String) = hasText(text) and hasClickAction() and !hasSetTextAction()

    private fun ComposeUiTest.type(text: String) {
        onNodeWithTag("campo").performClick()
        onNodeWithTag("campo").performTextInput(text)
        waitForIdle()
    }

    private fun ComposeUiTest.press(vararg keys: Long) {
        onNodeWithTag("campo").performKeyInput { keys.forEach { pressKey(Key(it)) } }
        waitForIdle()
    }

    @Test
    fun `digitar abre as sugestões embaixo da caixa com a largura dela`() = runComposeUiTest {
        autocomplete()
        onNodeWithTag("campo").performClick()
        onNode(option("Persona")).assertDoesNotExist()

        type("mapa")

        onNode(option("Persona")).assertDoesNotExist()
        val field = onNodeWithTag("campo").getUnclippedBoundsInRoot()
        val first = onNode(option("Mapa da jornada")).getUnclippedBoundsInRoot()
        val inset = GiroMenuSpec.borderWidth + GiroMenuSpec.padding
        assertEquals(field.top + GiroTextFieldSpec.height + GiroAutocompleteSpec.offset + inset, first.top)
        assertEquals(field.width, first.width + inset * 2)
    }

    @Test
    fun `tocar numa sugestão põe o texto no campo avisa e mantém o foco`() = runComposeUiTest {
        autocomplete()
        type("mapa")

        onNode(option("Mapa de empatia")).performClick()
        waitForIdle()

        assertEquals("Mapa de empatia", value)
        assertEquals(listOf("Mapa de empatia"), chosen)
        onNode(option("Mapa de empatia")).assertDoesNotExist()
        onNodeWithTag("campo").assertIsFocused()
        // O cursor vai para o fim, para continuar a digitar.
        onNodeWithTag("campo").assert(SemanticsMatcher.expectValue(SemanticsProperties.TextSelectionRange, TextRange(value.length)))
    }

    @Test
    fun `as setas andam pela lista dando a volta e o enter escolhe`() = runComposeUiTest {
        autocomplete()
        type("mapa")
        onNode(option("Mapa da jornada")).assertIsSelected()

        press(Key.DirectionDown.keyCode, Key.DirectionDown.keyCode)
        onNode(option("Mapa da jornada")).assertIsSelected()
        press(Key.DirectionUp.keyCode, Key.Enter.keyCode)

        assertEquals(listOf("Mapa de empatia"), chosen)
    }

    @Test
    fun `a sugestão marcada pelo teclado fica à vista`() = runComposeUiTest {
        autocomplete()
        type("teste")

        press(*LongArray(12) { Key.DirectionDown.keyCode })

        onNode(option("Teste 13")).assertIsDisplayed().assertIsSelected()
        press(Key.PageUp.keyCode, Key.PageUp.keyCode, Key.PageUp.keyCode, Key.PageUp.keyCode)
        onNode(option("Teste 1")).assertIsDisplayed().assertIsSelected()
    }

    @Test
    fun `o esc fecha e a seta reabre`() = runComposeUiTest {
        autocomplete()
        type("mapa")

        press(Key.Escape.keyCode)
        onNode(option("Mapa da jornada")).assertDoesNotExist()
        press(Key.Enter.keyCode)
        assertEquals(emptyList(), chosen)

        press(Key.DirectionDown.keyCode)
        onNode(option("Mapa da jornada")).assertExists()
    }

    @Test
    fun `sair do campo ou esvaziar o texto fecha a lista`() = runComposeUiTest {
        autocomplete()
        type("m")
        onNode(option("Mapa da jornada")).assertExists()
        press(Key.Backspace.keyCode)
        onNode(option("Mapa da jornada")).assertDoesNotExist()

        type("m")
        onNodeWithTag("outro").performClick()
        waitForIdle()

        onNode(option("Mapa da jornada")).assertDoesNotExist()
    }

    @Test
    fun `sem sugestões a lista não abre`() = runComposeUiTest {
        autocomplete()

        type("xyz")

        onNode(option("Persona")).assertDoesNotExist()
        press(Key.Enter.keyCode)
        assertEquals(emptyList(), chosen)
    }
}

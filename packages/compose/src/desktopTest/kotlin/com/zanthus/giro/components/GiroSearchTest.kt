package com.zanthus.giro.components

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performImeAction
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.height
import com.zanthus.giro.tokens.GiroSearchSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroSearchTest {
    private val spec = GiroSearchSpec(light)
    private val clear = (hasContentDescription("Limpar campo") or hasContentDescription("Clear field")) and hasClickAction() and !hasSetTextAction()
    private var value by mutableStateOf("")

    @Test
    fun `o placeholder é o nome do campo com e sem texto`() = runComposeUiTest {
        giroContent { GiroSearch(value, { value = it }, "Buscar protótipo") }

        onNodeWithContentDescription("Buscar protótipo").performTextInput("mapa")

        assertEquals("mapa", value)
        onNodeWithContentDescription("Buscar protótipo").assertExists()
    }

    @Test
    fun `o onSearch espera o enter ou o botão do teclado virtual`() = runComposeUiTest {
        val searches = mutableListOf<String>()
        giroContent { GiroSearch(value, { value = it }, "Buscar", onSearch = { searches += it }) }
        val field = onNode(hasSetTextAction())

        field.performTextInput("mapa")
        assertEquals(emptyList(), searches)
        field.performKeyInput { pressKey(Key.Enter) }
        field.performImeAction()

        assertEquals(listOf("mapa", "mapa"), searches)
    }

    @Test
    fun `o limpar só aparece com texto esvazia o campo e mantém o foco`() = runComposeUiTest {
        giroContent { GiroSearch(value, { value = it }, "Buscar") }
        onNode(clear).assertDoesNotExist()
        onNode(hasSetTextAction()).performClick()
        onNode(hasSetTextAction()).performTextInput("mapa")

        onNode(clear).performMouseInput { moveTo(center) }
        assertTrue(onNode(clear).shows(spec.clearBackgroundHover))
        onNode(clear).performClick()

        assertEquals("", value)
        onNode(hasSetTextAction()).assertIsFocused()
        onNode(clear).assertDoesNotExist()
    }

    @Test
    fun `tem a altura do token vazio e com texto`() = runComposeUiTest {
        giroContent { GiroSearch(value, { value = it }, "Buscar") }

        for (text in listOf("", "mapa")) {
            value = text
            waitForIdle()
            assertEquals(GiroSearchSpec.height, onNode(hasSetTextAction()).getUnclippedBoundsInRoot().height)
        }
    }

    @Test
    fun `desabilitado não limpa nem aceita texto`() = runComposeUiTest {
        giroContent { GiroSearch("mapa", {}, "Buscar", enabled = false) }

        onNodeWithContentDescription("Buscar").assertIsNotEnabled()
        onNode(clear).assertDoesNotExist()
        assertTrue(onNodeWithContentDescription("Buscar").shows(spec.borderDisabled))
    }
}

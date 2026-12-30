package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertTextContains
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.performTextReplacement
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.test.withKeyDown
import androidx.compose.ui.unit.height
import com.zanthus.giro.tokens.GiroTextAreaSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroTextAreaTest {
    private val field = hasSetTextAction()
    private var value by mutableStateOf("")

    @Test
    fun `o leitor de tela lê rótulo ajuda e contador junto com o campo`() = runComposeUiTest {
        giroContent { GiroTextArea("ana", {}, label = "Notas", helperText = "Ajuda", required = true, maxLength = 10, showCounter = true) }

        onNode(field).assert(hasText("Notas, obrigatório") or hasText("Notas, required")).assertTextContains("Ajuda").assertTextContains("3/10")
    }

    @Test
    fun `o que passa do máximo é cortado e o contador acompanha`() = runComposeUiTest {
        giroContent { GiroTextArea(value, { value = it }, maxLength = 5, showCounter = true) }

        onNode(field).performTextInput("protótipo")

        assertEquals("protó", value)
        onNode(field).assertTextContains("5/5")
    }

    @Test
    fun `o corte não parte um emoji ao meio`() = runComposeUiTest {
        giroContent { GiroTextArea(value, { value = it }, maxLength = 4) }

        onNode(field).performTextInput("abc😀")

        assertEquals("abc", value)
    }

    @Test
    fun `começa na altura mínima cresce com o texto e para no maxLines`() = runComposeUiTest {
        giroContent { GiroTextArea(value, { value = it }, maxLines = 4) }
        fun height() = onNode(field).getUnclippedBoundsInRoot().height
        assertEquals(GiroTextAreaSpec.minHeight, height())

        onNode(field).performTextReplacement("1\n2\n3\n4")
        val four = height()
        onNode(field).performTextReplacement("1\n2\n3\n4\n5\n6")

        assertTrue(four > GiroTextAreaSpec.minHeight)
        assertEquals(four, height())
    }

    @Test
    fun `o enter quebra a linha e o tab segue para o próximo campo`() = runComposeUiTest {
        giroContent {
            Column {
                GiroTextArea(value, { value = it }, Modifier.testTag("notas"))
                GiroTextField("", {}, Modifier.testTag("nome"))
            }
        }
        onNodeWithTag("notas").performClick()

        onNodeWithTag("notas").performKeyInput { pressKey(Key.Enter); pressKey(Key.Tab) }
        assertEquals("\n", value)
        onNodeWithTag("nome").assertIsFocused()

        onNodeWithTag("nome").performKeyInput { withKeyDown(Key.ShiftLeft) { pressKey(Key.Tab) } }
        onNodeWithTag("notas").assertIsFocused()
    }

    @Test
    fun `o erro invalida o campo e toma o lugar da ajuda`() = runComposeUiTest {
        giroContent { GiroTextArea("x", {}, helperText = "Ajuda", errorMessage = "Escreva mais.") }

        onNode(field).assert(SemanticsMatcher.expectValue(SemanticsProperties.Error, "Escreva mais."))
        assertTrue(onNode(field).shows(GiroTextAreaSpec(light).borderError))
        onNode(hasText("Ajuda")).assertDoesNotExist()
        onNode(hasText("Escreva mais.")).assertExists()
    }

    @Test
    fun `desabilitado não aceita texto`() = runComposeUiTest {
        giroContent { GiroTextArea("ana", {}, enabled = false) }

        onNode(hasText("ana")).assertIsNotEnabled()
        assertTrue(onNode(hasText("ana")).shows(GiroTextAreaSpec(light).borderDisabled))
    }
}

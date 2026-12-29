package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.material3.Icon
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.toPixelMap
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.SemanticsNodeInteraction
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertTextContains
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.click
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.isRoot
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.height
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.tokens.GiroTextFieldSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroTextFieldTest {
    private val spec = GiroTextFieldSpec(light)
    private val clear = hasContentDescription("Limpar campo") or hasContentDescription("Clear field")

    @Test
    fun `digitar chama o onValueChange e o placeholder some`() = runComposeUiTest {
        var value by mutableStateOf("")
        giroContent { GiroTextField(value, { value = it }, placeholder = "nome@giro.com") }
        val field = onNode(hasSetTextAction()).assertTextContains("nome@giro.com")

        field.performTextInput("ana")

        assertEquals("ana", value)
        field.assertTextContains("ana")
        onNode(hasText("nome@giro.com")).assertDoesNotExist()
    }

    @Test
    fun `o leitor de tela lê rótulo obrigatório e ajuda junto com o campo`() = runComposeUiTest {
        giroContent { GiroTextField("", {}, label = "E-mail", helperText = "Usado para entrar.", required = true) }

        onNode(hasSetTextAction())
            .assert(hasText("E-mail, obrigatório") or hasText("E-mail, required"))
            .assertTextContains("Usado para entrar.")
    }

    @Test
    fun `o erro invalida o campo toma o lugar da ajuda e é anunciado`() = runComposeUiTest {
        giroContent { GiroTextField("x", {}, label = "E-mail", helperText = "Ajuda", errorMessage = "E-mail inválido.") }

        onNode(hasSetTextAction()).assert(SemanticsMatcher.expectValue(SemanticsProperties.Error, "E-mail inválido."))
        onNode(hasText("E-mail inválido.") and SemanticsMatcher.expectValue(SemanticsProperties.LiveRegion, LiveRegionMode.Polite)).assertExists()
        onNode(hasText("Ajuda")).assertDoesNotExist()
        assertTrue(onNode(isRoot()).shows(spec.borderError))
    }

    @Test
    fun `a borda acompanha o hover e o foco e o rótulo leva ao campo`() = runComposeUiTest {
        giroContent { GiroTextField("", {}, label = "Nome") }
        val field = onNode(hasSetTextAction())
        assertTrue(field.shows(spec.borderDefault))

        field.performMouseInput { enter(center) }
        assertTrue(field.shows(spec.borderHover))

        // O canto do campo é o rótulo.
        field.performMouseInput { click(topLeft) }
        field.assertIsFocused()
        assertTrue(field.shows(spec.borderFocus))
    }

    @Test
    fun `com foco e texto o limpar toma o lugar do ícone esvazia o campo e mantém o foco`() = runComposeUiTest {
        var value by mutableStateOf("ana")
        giroContent {
            GiroTextField(value, { value = it }, icon = { Icon(GiroIcons.Checkmark12Filled, null, Modifier.testTag("icon")) })
        }
        onNode(clear).assertDoesNotExist()
        onNodeWithTag("icon", useUnmergedTree = true).assertExists()

        onNode(hasSetTextAction()).performClick()
        onNodeWithTag("icon", useUnmergedTree = true).assertDoesNotExist()
        onNode(clear and hasClickAction()).performClick()

        assertEquals("", value)
        onNode(hasSetTextAction()).assertIsFocused()
        onNode(clear).assertDoesNotExist()
    }

    @Test
    fun `o texto digitado fica no mesmo lugar do placeholder`() = runComposeUiTest {
        var value by mutableStateOf("")
        giroContent { GiroTextField(value, { value = it }, placeholder = "HHHH") }
        val field = onNode(hasSetTextAction())
        val placeholder = field.inkTop()

        value = "HHHH"
        waitForIdle()

        assertEquals(placeholder, field.inkTop())
    }

    @Test
    fun `desabilitado não aceita texto e usa a borda do token`() = runComposeUiTest {
        giroContent { GiroTextField("ana", {}, label = "Nome", enabled = false) }

        onNode(hasText("ana")).assertIsNotEnabled()
        assertTrue(onNode(isRoot()).shows(spec.borderDisabled))
    }

    @Test
    fun `a senha não aparece para o leitor de tela`() = runComposeUiTest {
        giroContent { GiroTextField("segredo", {}, label = "Senha", visualTransformation = PasswordVisualTransformation()) }

        // O InputText guarda o valor para o app; quem lê a tela recebe o EditableText.
        onNode(hasSetTextAction())
            .assert(SemanticsMatcher.keyIsDefined(SemanticsProperties.Password))
            .assert(SemanticsMatcher.expectValue(SemanticsProperties.EditableText, AnnotatedString("•".repeat("segredo".length))))
    }

    @Test
    fun `a altura não muda entre vazio preenchido e com ícone`() = runComposeUiTest {
        giroContent {
            Column {
                GiroTextField("", {}, Modifier.testTag("vazio"))
                GiroTextField("ana", {}, Modifier.testTag("texto"), icon = { Icon(GiroIcons.Checkmark12Filled, null) })
            }
        }

        for (tag in listOf("vazio", "texto")) {
            assertEquals(GiroTextFieldSpec.height, onNodeWithTag(tag).getUnclippedBoundsInRoot().height)
        }
    }

    /** A primeira linha de pixels com texto, dentro da borda. */
    private fun SemanticsNodeInteraction.inkTop(): Int {
        val pixels = captureToImage().toPixelMap()
        val background = pixels[pixels.width / 2, pixels.height / 2]
        val inset = GiroTextFieldSpec.radius.value.toInt()
        return (inset until pixels.height - inset).first { y -> (inset until pixels.width - inset).any { x -> pixels[x, y] != background } }
    }
}

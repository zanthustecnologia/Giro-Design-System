package com.zanthus.giro.components

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertTextEquals
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.performTextReplacement
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.height
import androidx.compose.ui.unit.width
import com.zanthus.giro.tokens.GiroVerificationCodeSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroVerificationCodeTest {
    private val spec = GiroVerificationCodeSpec(light)
    private val completed = mutableListOf<String>()
    private var code by mutableStateOf("")

    private val ComposeUiTest.field get() = onNode(hasContentDescription("Código de verificação") or hasContentDescription("Verification code"))

    private fun ComposeUiTest.code(type: GiroVerificationCodeType = GiroVerificationCodeType.Numeric, errorMessage: String? = null, autoFocus: Boolean = false) =
        giroContent { GiroVerificationCode(code, { code = it }, type = type, onCompleted = { completed += it }, errorMessage = errorMessage, autoFocus = autoFocus) }

    @Test
    fun `digitar enche as caixas e avisa só quando completa`() = runComposeUiTest {
        code()

        for (digit in "12345") field.performTextInput(digit.toString())
        assertEquals(emptyList(), completed)
        field.performTextInput("6")

        assertEquals("123456", code)
        assertEquals(listOf("123456"), completed)
    }

    @Test
    fun `colar tira o que o código não aceita e o que passa do tamanho`() = runComposeUiTest {
        code()

        field.performTextInput("Código: 123-456 789")

        assertEquals("123456", code)
        assertEquals(listOf("123456"), completed)
    }

    @Test
    fun `completo não muda com mais um número nem avisa de novo`() = runComposeUiTest {
        code = "123456"
        code()

        field.performTextInput("7")

        assertEquals("123456", code)
        assertEquals(emptyList(), completed)
    }

    @Test
    fun `apagar tira o último e completar avisa de novo`() = runComposeUiTest {
        code = "123456"
        code()
        field.performClick()

        field.performKeyInput { pressKey(Key.Backspace) }
        assertEquals("12345", code)
        field.performTextInput("0")

        assertEquals(listOf("123450"), completed)
    }

    @Test
    fun `cada tipo aceita os caracteres dele`() {
        val expected = mapOf(
            GiroVerificationCodeType.Numeric to "123",
            GiroVerificationCodeType.Alphanumeric to "a1B2c3",
            GiroVerificationCodeType.Alpha to "aBc",
        )
        for ((type, text) in expected) runComposeUiTest {
            code = ""
            code(type)

            field.performTextInput("á a1-B2 c3")

            assertEquals(text, code, type.name)
        }
    }

    @Test
    fun `o app esvazia o código e a pessoa digita de novo`() = runComposeUiTest {
        code()
        field.performTextInput("123456")

        code = ""
        waitForIdle()
        field.performTextInput("9")

        assertEquals("9", code)
        field.assertTextEquals("9")
    }

    @Test
    fun `mostra o foco o hover e o erro`() = runComposeUiTest {
        var error by mutableStateOf<String?>(null)
        giroContent { GiroVerificationCode(code, { code = it }, errorMessage = error) }
        assertTrue(field.shows(spec.inputBorderDefault))

        field.performMouseInput { moveTo(centerLeft.copy(x = 10f)) }
        assertTrue(field.shows(spec.inputBorderHover))
        field.performClick()
        assertTrue(field.shows(spec.inputBorderFocus))
        error = ""
        waitForIdle()

        assertTrue(field.shows(spec.inputBorderError))
        assertFalse(field.shows(spec.inputBorderFocus))
    }

    @Test
    fun `a mensagem de erro aparece embaixo e no campo`() = runComposeUiTest {
        code(errorMessage = "O código não confere")

        onNodeWithText("O código não confere").assertExists()
        field.assert(SemanticsMatcher.expectValue(SemanticsProperties.Error, "O código não confere"))
    }

    @Test
    fun `com autoFocus já abre pronto para digitar`() = runComposeUiTest {
        code(autoFocus = true)

        field.assertIsFocused()
    }

    @Test
    fun `sem deixar mudar e desabilitado não aceita texto`() = runComposeUiTest {
        var readOnly by mutableStateOf(true)
        giroContent { GiroVerificationCode("123456", { code = it }, enabled = readOnly, readOnly = readOnly) }
        onNode(hasSetTextAction()).assertDoesNotExist()

        readOnly = false
        waitForIdle()

        field.assertIsNotEnabled()
        assertTrue(field.shows(spec.inputBorderDisabled))
        assertEquals("", code)
    }

    @Test
    fun `tem uma caixa por caractere nas medidas do token`() = runComposeUiTest {
        giroContent { GiroVerificationCode(code, { code = it }, length = 4) }
        val bounds = field.getUnclippedBoundsInRoot()

        assertEquals(GiroVerificationCodeSpec.inputHeight, bounds.height)
        assertEquals(GiroVerificationCodeSpec.inputWidth * 4 + GiroVerificationCodeSpec.gap * 3, bounds.width)
        field.performTextReplacement("12345")
        assertEquals("1234", code)
    }
}

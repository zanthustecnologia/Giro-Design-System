package com.zanthus.giro.components

import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.click
import androidx.compose.ui.test.isDialog
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performSemanticsAction
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.swipe
import androidx.compose.ui.test.v2.runComposeUiTest
import com.zanthus.giro.date.GiroTime
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull

@OptIn(ExperimentalTestApi::class)
class GiroTimePickerTest {
    private val isEnglish = Locale.getDefault().language == "en"
    private val hours = if (isEnglish) "Hours" else "Horas"
    private val minutes = if (isEnglish) "Minutes" else "Minutos"
    private val period = if (isEnglish) "Period" else "Período"
    private val save = if (isEnglish) "Save" else "Salvar"
    private var saved: GiroTime? = null
    private var dismissals = 0

    private fun ComposeUiTest.picker(selected: GiroTime? = GiroTime(14, 30), is24Hour: Boolean = true) = giroContent {
        GiroTimePicker(selected, { saved = it }, { dismissals++ }, is24Hour = is24Hour)
    }

    private fun ComposeUiTest.press(keys: List<Key>) = onNode(isDialog()).performKeyInput { keys.forEach { pressKey(it) } }

    private fun ComposeUiTest.assertValue(name: String, value: String) =
        onNodeWithContentDescription(name).assert(SemanticsMatcher.expectValue(SemanticsProperties.StateDescription, value))

    @Test
    fun `abre na hora marcada e só vale depois do Salvar`() = runComposeUiTest {
        picker()
        assertValue(hours, "14")
        assertValue(minutes, "30")

        // A linha logo abaixo da do meio.
        onNodeWithContentDescription(hours).performTouchInput { click(Offset(centerX, height * 0.7f)) }
        waitForIdle()
        assertValue(hours, "15")
        assertNull(saved)
        onNodeWithText(save).performClick()

        assertEquals(GiroTime(15, 30), saved)
    }

    @Test
    fun `arrastar rola e para com um valor no meio`() = runComposeUiTest {
        picker()
        val row = onNodeWithContentDescription(minutes).fetchSemanticsNode().size.height / 5f

        onNodeWithContentDescription(minutes).performTouchInput { swipe(center, center - Offset(0f, row * 3), durationMillis = 2000) }
        waitForIdle()
        onNodeWithText(save).performClick()

        val moved = saved!!.minute - 30
        assertEquals(true, moved in 2..4, "andou $moved")
    }

    @Test
    fun `no teclado as setas dão a volta e o Enter salva`() = runComposeUiTest {
        picker(GiroTime(23, 0))
        onNodeWithContentDescription(hours).assertIsFocused()

        press(listOf(Key.DirectionDown))
        waitForIdle()
        assertValue(hours, "00")
        press(listOf(Key.Tab))
        onNodeWithContentDescription(minutes).assertIsFocused()
        press(listOf(Key.DirectionUp, Key.DirectionUp))
        waitForIdle()
        press(listOf(Key.Enter))
        assertEquals(GiroTime(0, 58), saved)

        press(listOf(Key.MoveHome))
        waitForIdle()
        assertValue(minutes, "00")
        press(listOf(Key.MoveEnd))
        waitForIdle()
        assertValue(minutes, "59")
    }

    @Test
    fun `em 12 horas o meio-dia e a meia-noite aparecem como 12`() = runComposeUiTest {
        picker(GiroTime(0, 15), is24Hour = false)
        assertValue(hours, "12")
        assertValue(period, "AM")

        onNodeWithContentDescription(period).performTouchInput { click(Offset(centerX, height * 0.7f)) }
        waitForIdle()
        onNodeWithText(save).performClick()
        assertEquals(GiroTime(12, 15), saved)

        onNodeWithContentDescription(hours).performTouchInput { click(Offset(centerX, height * 0.7f)) }
        waitForIdle()
        onNodeWithText(save).performClick()
        assertEquals(GiroTime(13, 15), saved)
    }

    @Test
    fun `AM e PM não dão a volta`() = runComposeUiTest {
        picker(is24Hour = false)
        press(listOf(Key.Tab, Key.Tab, Key.DirectionDown))
        waitForIdle()

        assertValue(period, "PM")
    }

    @Test
    fun `o leitor de tela muda o valor`() = runComposeUiTest {
        picker()

        onNodeWithContentDescription(minutes).performSemanticsAction(SemanticsActions.SetProgress) { it(45f) }
        waitForIdle()

        assertValue(minutes, "45")
    }

    @Test
    fun `Cancelar avisa sem mudar nada`() = runComposeUiTest {
        picker()

        onNodeWithText(if (isEnglish) "Cancel" else "Cancelar").performClick()

        assertEquals(1, dismissals)
        assertNull(saved)
    }
}

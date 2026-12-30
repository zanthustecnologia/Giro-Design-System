package com.zanthus.giro.components

import androidx.compose.ui.input.key.Key
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.isDialog
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import com.zanthus.giro.date.GiroDate
import com.zanthus.giro.date.GiroDateRange
import com.zanthus.giro.tokens.GiroCalendarSpec
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroDatePickerTest {
    private val isEnglish = Locale.getDefault().language == "en"
    private val save = if (isEnglish) "Save" else "Salvar"
    private var saved: GiroDate? = null
    private var savedRange: GiroDateRange? = null
    private var dismissals = 0

    private fun day(day: Int, month: Int = 2, year: Int = 2027): String {
        val names = if (isEnglish) mapOf(1 to "January", 2 to "February", 3 to "March") else mapOf(1 to "janeiro", 2 to "fevereiro", 3 to "março")
        return if (isEnglish) "${names[month]} $day, $year" else "$day de ${names[month]} de $year"
    }

    private fun ComposeUiTest.picker(selected: GiroDate? = GiroDate(2027, 2, 9), first: GiroDate = GiroDate(2020, 1, 1), last: GiroDate = GiroDate(2030, 12, 31)) = giroContent {
        GiroDatePicker(selected, { saved = it }, { dismissals++ }, title = "Entrega", firstDate = first, lastDate = last)
    }

    private fun ComposeUiTest.rangePicker(selected: GiroDateRange? = null) = giroContent {
        GiroDatePicker(selected, { savedRange = it }, { dismissals++ }, firstDate = GiroDate(2027, 2, 1), lastDate = GiroDate(2027, 2, 28))
    }

    private fun ComposeUiTest.press(keys: List<Key>) = onNode(isDialog()).performKeyInput { keys.forEach { pressKey(it) } }

    @Test
    fun `a data só vale depois do Salvar`() = runComposeUiTest {
        picker()
        onNodeWithText("Entrega").assertExists()
        onNodeWithContentDescription(day(9)).assertIsSelected()

        onNodeWithContentDescription(day(20)).performClick()
        assertNull(saved)
        onNodeWithText(save).performClick()

        assertEquals(GiroDate(2027, 2, 20), saved)
    }

    @Test
    fun `sem data marcada não há o que salvar`() = runComposeUiTest {
        picker(selected = null)

        onNodeWithText(save).assertIsNotEnabled()
    }

    @Test
    fun `Cancelar avisa sem mudar nada`() = runComposeUiTest {
        picker()

        onNodeWithText(if (isEnglish) "Cancel" else "Cancelar").performClick()

        assertEquals(1, dismissals)
        assertNull(saved)
    }

    @Test
    fun `as setas trocam o mês até os limites`() = runComposeUiTest {
        picker(first = GiroDate(2027, 2, 5), last = GiroDate(2027, 3, 10))
        onNodeWithContentDescription(if (isEnglish) "Previous month" else "Mês anterior").assertIsNotEnabled()
        onNodeWithContentDescription(day(4)).assertIsNotEnabled()
        onNodeWithContentDescription(day(5)).assertIsEnabled()

        val next = onNodeWithContentDescription(if (isEnglish) "Next month" else "Próximo mês")
        next.performClick()

        next.assertIsNotEnabled()
        onNodeWithContentDescription(day(10, month = 3)).assertIsEnabled()
        onNodeWithContentDescription(day(11, month = 3)).assertIsNotEnabled()
    }

    @Test
    fun `o ano leva a outro mês de outro ano`() = runComposeUiTest {
        picker()

        onNodeWithText("2027").performClick()
        onNodeWithText("2025").performClick()
        onNodeWithText("Mar").performClick()

        onNodeWithContentDescription(day(9, month = 3, year = 2025)).assertExists()
    }

    @Test
    fun `no teclado as setas andam por dias semanas e meses`() = runComposeUiTest {
        picker()
        onNodeWithContentDescription(day(9)).assertIsFocused()

        press(listOf(Key.DirectionRight))
        onNodeWithContentDescription(day(10)).assertIsFocused()
        press(listOf(Key.DirectionUp, Key.DirectionUp))
        onNodeWithContentDescription(day(27, month = 1)).assertIsFocused()
        press(listOf(Key.PageDown, Key.MoveHome))
        onNodeWithContentDescription(day(21)).assertIsFocused()
        press(listOf(Key.Enter))

        onNodeWithContentDescription(day(21)).assertIsSelected()
    }

    @Test
    fun `o período pega os dois toques em qualquer ordem e recomeça no terceiro`() = runComposeUiTest {
        rangePicker()

        // Sem nada marcado, abre em hoje, ou no mês permitido mais perto.
        onNodeWithContentDescription(day(20)).performClick()
        onNodeWithContentDescription(day(10)).performClick()
        onNodeWithContentDescription(day(15)).assertIsSelected()
        assertTrue(onNodeWithContentDescription(day(10)).shows(GiroCalendarSpec(light).selectedBackground))
        onNodeWithText(save).performClick()
        assertEquals(GiroDateRange(GiroDate(2027, 2, 10), GiroDate(2027, 2, 20)), savedRange)

        onNodeWithContentDescription(day(12)).performClick()
        onNodeWithText(save).performClick()
        assertEquals(GiroDateRange(GiroDate(2027, 2, 12), GiroDate(2027, 2, 12)), savedRange)
    }

    @Test
    fun `tocar de novo no único dia desmarca`() = runComposeUiTest {
        rangePicker()

        onNodeWithContentDescription(day(12)).performClick()
        onNodeWithContentDescription(day(12)).performClick()

        onNodeWithText(save).assertIsNotEnabled()
    }
}

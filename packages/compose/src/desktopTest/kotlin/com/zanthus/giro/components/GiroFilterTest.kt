package com.zanthus.giro.components

import androidx.compose.material3.Text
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
import androidx.compose.ui.test.assertContentDescriptionContains
import androidx.compose.ui.test.assertContentDescriptionEquals
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsNotSelected
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.assertTextContains
import androidx.compose.ui.test.assertTextEquals
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.isDialog
import androidx.compose.ui.test.isSelectable
import androidx.compose.ui.test.isToggleable
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.requestFocus
import androidx.compose.ui.test.v2.runComposeUiTest
import com.zanthus.giro.date.GiroDate
import com.zanthus.giro.tokens.GiroBadgeSpec
import com.zanthus.giro.tokens.GiroFilterSpec
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroFilterTest {
    private val isEnglish = Locale.getDefault().language == "en"
    private val apply = if (isEnglish) "Apply" else "Aplicar"
    private val clear = if (isEnglish) "Clear" else "Limpar"
    private val close = if (isEnglish) "Close" else "Fechar"
    private val clearDate = if (isEnglish) "Clear date" else "Limpar data"
    private val save = if (isEnglish) "Save" else "Salvar"

    private val items = listOf(GiroFilterItem(1, "Cor"), GiroFilterItem(2, "Forma"), GiroFilterItem(3, "Texto", enabled = false), GiroFilterItem(4, "Ícone"))
    private var one by mutableStateOf<Int?>(null)
    private var many by mutableStateOf(emptySet<Int>())
    private var date by mutableStateOf<GiroDate?>(null)
    private val changes = mutableListOf<Boolean>()

    private fun item(text: String) = hasText(text) and (isSelectable() or isToggleable())

    private fun ComposeUiTest.single() = giroContent {
        GiroFilter("Tema", items, one, { one = it }, Modifier.testTag("filtro"), onOpenChange = { changes += it })
    }

    private fun ComposeUiTest.multiple(items: List<GiroFilterItem<Int>> = this@GiroFilterTest.items) = giroContent {
        GiroFilter("Tema", items, selectedValues = many, { many = it }, Modifier.testTag("filtro"))
    }

    private fun ComposeUiTest.open() = click("filtro")

    private fun ComposeUiTest.click(tag: String) {
        onNodeWithTag(tag).performClick()
        waitForIdle()
    }

    private fun ComposeUiTest.press(text: String) {
        onNodeWithText(text).performClick()
        waitForIdle()
    }

    @Test
    fun `a escolha só vale no aplicar, que fecha a folha`() = runComposeUiTest {
        single()
        onNodeWithTag("filtro").assertTextEquals("Tema")
        open()

        onNode(item("Forma")).assertHeightIsEqualTo(GiroFilterSpec.itemHeight).performClick().assertIsSelected()
        assertEquals(null, one)
        press(apply)

        assertEquals(2, one)
        onNode(isDialog()).assertDoesNotExist()
        onNodeWithTag("filtro").assertTextEquals("Forma").assertContentDescriptionEquals("Tema, Forma")
        assertEquals(listOf(true, false), changes)
    }

    @Test
    fun `tocar na escolhida desmarca e só há uma por vez`() = runComposeUiTest {
        one = 1
        single()
        open()

        onNode(item("Cor")).assertIsSelected().performClick().assertIsNotSelected()
        onNode(item("Forma")).performClick()
        onNode(item("Ícone")).performClick()
        onNode(item("Forma")).assertIsNotSelected()
        press(apply)

        assertEquals(4, one)
    }

    @Test
    fun `várias voltam na ordem da lista e o botão conta as outras`() = runComposeUiTest {
        multiple()
        open()

        onNode(item("Ícone")).performClick().assertIsOn()
        onNode(item("Cor")).performClick()
        onNode(item("Forma")).performClick()
        onNode(item("Texto")).assertIsNotEnabled()
        press(apply)

        assertEquals(listOf(1, 2, 4), many.toList())
        onNodeWithTag("filtro").assertTextEquals("Cor", "+2").assertContentDescriptionEquals("Tema, Cor, Forma, Ícone")
        assertTrue(onNodeWithTag("filtro").shows(GiroBadgeSpec(light).backgroundBrand))
    }

    @Test
    fun `limpar vale na hora e não fecha`() = runComposeUiTest {
        many = setOf(1, 2)
        multiple()
        open()

        press(clear)

        assertEquals(emptySet(), many)
        onNode(item("Cor")).assertIsOff()
        onNode(isDialog()).assertExists()
    }

    @Test
    fun `fechar sem aplicar descarta o que mudou`() = runComposeUiTest {
        many = setOf(1)
        multiple()
        open()
        onNode(item("Forma")).performClick()

        onNodeWithContentDescription(close).performClick()
        waitForIdle()

        assertEquals(setOf(1), many)
        open()
        onNode(item("Cor")).assertIsOn()
        onNode(item("Forma")).assertIsOff()
    }

    @Test
    fun `até quatro itens não há busca`() = runComposeUiTest {
        multiple()
        open()

        onNode(hasSetTextAction()).assertDoesNotExist()
    }

    @Test
    fun `buscar filtra a lista e não perde a escolha`() = runComposeUiTest {
        multiple(items + GiroFilterItem(5, "Espaço"))
        open()
        onNode(item("Cor")).performClick()

        onNode(hasSetTextAction()).performTextInput("fORma")
        onNode(item("Cor")).assertDoesNotExist()
        onNode(item("Forma")).performClick()
        onNode(hasSetTextAction()).performTextInput("zzz")
        onNodeWithText(if (isEnglish) "No results found" else "Nenhum resultado encontrado").assertIsDisplayed()
            .assert(SemanticsMatcher.keyIsDefined(SemanticsProperties.LiveRegion))
        press(apply)

        assertEquals(setOf(1, 2), many)
    }

    @Test
    fun `as setas andam pela lista e o espaço marca`() = runComposeUiTest {
        multiple()
        open()

        onNode(item("Cor")).requestFocus()
        onNode(isDialog()).performKeyInput { pressKey(Key.DirectionDown) }
        onNode(item("Forma")).assertIsFocused()
        onNode(isDialog()).performKeyInput { pressKey(Key.DirectionDown); pressKey(Key.Spacebar) }

        // O desabilitado fica de fora.
        onNode(item("Ícone")).assertIsFocused().assertIsOn()
    }

    @Test
    fun `a data abre o calendário, aparece no botão e se limpa ao lado`() = runComposeUiTest {
        date = GiroDate(2027, 2, 9)
        giroContent {
            GiroFilter("Entrega", date, { date = it }, Modifier.testTag("filtro"), onClear = { date = null })
        }
        onNode(hasText("09/02/2027") or hasText("02/09/2027")).assertContentDescriptionContains("Entrega", substring = true).performClick()
        waitForIdle()
        onNodeWithText("Entrega").assertIsDisplayed()

        onNodeWithContentDescription(if (isEnglish) "February 10, 2027" else "10 de fevereiro de 2027").performClick()
        press(save)
        assertEquals(GiroDate(2027, 2, 10), date)
        onNode(isDialog()).assertDoesNotExist()

        onNodeWithContentDescription(clearDate).performClick()
        waitForIdle()
        assertEquals(null, date)
        onNodeWithText("Entrega").assertIsDisplayed()
        onNodeWithContentDescription(clearDate).assertDoesNotExist()
    }

    @Test
    fun `o conjunto conta os filtros e só o aplicar fecha`() = runComposeUiTest {
        var applied = 0
        var cleared = 0
        giroContent {
            GiroFilter({ applied++ }, { cleared++ }, Modifier.testTag("filtro"), appliedCount = 3, onOpenChange = { changes += it }) { Text("Só os meus") }
        }
        onNodeWithTag("filtro").assertTextContains("3")
        open()
        onNodeWithText("Só os meus").assertIsDisplayed()

        press(clear)
        onNode(isDialog()).assertExists()
        press(apply)

        assertEquals(1 to 1, applied to cleared)
        onNode(isDialog()).assertDoesNotExist()
        assertEquals(listOf(true, false), changes)
    }

    @Test
    fun `sem filtro aplicado não há contador e desabilitado não abre`() = runComposeUiTest {
        giroContent { GiroFilter({}, {}, Modifier.testTag("filtro"), enabled = false) {} }

        onNodeWithTag("filtro").assertTextEquals(if (isEnglish) "Filter" else "Filtrar").assertIsNotEnabled().performClick()
        onNode(isDialog()).assertDoesNotExist()
    }

    @Test
    fun `o ícone do filtro tem a cor do botão`() = runComposeUiTest {
        // Sem texto, a única cor é a do ícone.
        giroContent { GiroFilter({}, {}, Modifier.testTag("filtro"), text = " ") {} }

        assertTrue(onNodeWithTag("filtro").shows(light.textBrand))
    }

    @Test
    fun `a variante Bar é recusada`() {
        assertFailsWith<IllegalArgumentException> {
            runComposeUiTest { giroContent { GiroFilter("Tema", items, one, {}, variant = GiroButtonVariant.Bar) } }
        }
    }
}

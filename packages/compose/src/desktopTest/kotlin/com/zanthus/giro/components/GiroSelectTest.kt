package com.zanthus.giro.components

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.assertTextContains
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasTestTag
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.isPopup
import androidx.compose.ui.test.isRoot
import androidx.compose.ui.test.isSelectable
import androidx.compose.ui.test.isToggleable
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.width
import com.zanthus.giro.tokens.GiroMenuSpec
import com.zanthus.giro.tokens.GiroSelectSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroSelectTest {
    private val spec = GiroSelectSpec(light)
    private val roles = listOf(GiroSelectItem(1, "Leitura"), GiroSelectItem(2, "Edição", enabled = false), GiroSelectItem(3, "Administração", subtext = "Muda tudo"))
    private var role by mutableStateOf<Int?>(null)
    private var many by mutableStateOf(emptySet<Int>())

    private fun option(text: String) = hasText(text) and (isSelectable() or isToggleable())

    private fun ComposeUiTest.open() {
        onNodeWithTag("campo").performClick()
        waitForIdle()
    }

    @Test
    fun `o leitor de tela lê rótulo escolha e ajuda junto com o campo`() = runComposeUiTest {
        giroContent { GiroSelect(roles, 1, {}, Modifier.testTag("campo"), label = "Papel", helperText = "Ajuda", required = true) }

        onNodeWithTag("campo")
            .assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.DropdownList))
            .assert(hasText("Papel, obrigatório") or hasText("Papel, required"))
            .assertTextContains("Leitura")
            .assertTextContains("Ajuda")
    }

    @Test
    fun `escolher fecha a folha e mostra a opção no campo`() = runComposeUiTest {
        giroContent { GiroSelect(roles, role, { role = it }, Modifier.testTag("campo"), placeholder = "Escolha") }
        onNodeWithTag("campo").assertTextContains("Escolha")

        open()
        onNode(option("Edição")).assertIsNotEnabled()
        onNode(option("Leitura")).assertHeightIsEqualTo(GiroSelectSpec.height)
        onNode(option("Administração")).performClick()
        waitForIdle()

        assertEquals(3, role)
        onNodeWithTag("campo").assertTextContains("Administração")
        onNode(option("Leitura")).assertDoesNotExist()
    }

    @Test
    fun `com um conjunto cada opção tem uma caixa e a lista continua aberta`() = runComposeUiTest {
        // Com a lista montada na chamada, só o nome do parâmetro diz ao compilador que são várias.
        giroContent { GiroSelect(roles.map { it }, selectedValues = many, { many = it }, Modifier.testTag("campo")) }
        open()

        onNode(option("Administração")).performClick()
        onNode(option("Leitura")).performClick().assertIsOn()
        assertEquals(setOf(1, 3), many)
        // Na ordem da lista, e não na da escolha.
        onNodeWithTag("campo").assertTextContains("Leitura, Administração")

        onNode(option("Leitura")).performClick().assertIsOff()
        assertEquals(setOf(3), many)
    }

    @Test
    fun `presa ao campo a lista tem a largura dele e marca a escolhida`() = runComposeUiTest {
        giroContent { GiroSelect(roles, 1, {}, Modifier.testTag("campo"), anchored = true) }

        open()

        val field = onNodeWithTag("campo").getUnclippedBoundsInRoot()
        val item = onNode(option("Leitura")).getUnclippedBoundsInRoot()
        assertEquals(field.width, item.width + (GiroSelectSpec.contentPadding + GiroMenuSpec.borderWidth) * 2)
        onNode(option("Leitura")).assertIsSelected()
        assertTrue(onNode(option("Leitura")).shows(spec.itemBackgroundHover))
        assertTrue(onNodeWithTag("campo").shows(spec.borderFocus))
    }

    @Test
    fun `pelo teclado abre na escolhida e as setas pulam a desabilitada`() = runComposeUiTest {
        role = 1
        giroContent { GiroSelect(roles, role, { role = it }, Modifier.testTag("campo"), anchored = true) }
        onAllNodes(isRoot()).onFirst().performKeyInput { pressKey(Key.Tab); pressKey(Key.Enter) }
        waitForIdle()
        onNode(option("Leitura")).assertIsFocused()

        onNode(isPopup()).performKeyInput { pressKey(Key.DirectionDown) }
        onNode(option("Administração")).assertIsFocused()
        onNode(isPopup()).performKeyInput { pressKey(Key.Enter) }
        waitForIdle()

        assertEquals(3, role)
    }

    @Test
    fun `numa lista longa abre na escolhida e as setas rolam até a próxima`() = runComposeUiTest {
        val numbers = (1..500).map { GiroSelectItem(it, "Opção $it") }
        giroContent { GiroSelect(numbers, 250, {}, Modifier.testTag("campo"), anchored = true) }

        open()
        onNode(option("Opção 250")).assertIsDisplayed().assertIsFocused()
        onNode(isPopup()).performKeyInput { repeat(20) { pressKey(Key.DirectionDown) } }
        waitForIdle()
        onNode(option("Opção 270")).assertIsDisplayed().assertIsFocused()
        onNode(isPopup()).performKeyInput { repeat(40) { pressKey(Key.DirectionUp) } }
        waitForIdle()

        onNode(option("Opção 230")).assertIsDisplayed().assertIsFocused()
    }

    @Test
    fun `sem opções diz que não há resultado`() = runComposeUiTest {
        giroContent { GiroSelect(emptyList<GiroSelectItem<Int>>(), null, {}, Modifier.testTag("campo")) }

        open()

        onNode(hasText("Nenhum resultado encontrado") or hasText("No results found")).assertIsDisplayed()
    }

    @Test
    fun `o erro invalida o campo e desabilitado não abre`() = runComposeUiTest {
        var enabled by mutableStateOf(true)
        giroContent { GiroSelect(roles, null, {}, Modifier.testTag("campo"), errorMessage = "Escolha um papel.", enabled = enabled) }
        onNodeWithTag("campo").assert(SemanticsMatcher.expectValue(SemanticsProperties.Error, "Escolha um papel."))
        assertTrue(onNodeWithTag("campo").shows(spec.borderError))

        enabled = false
        waitForIdle()
        open()

        onNode(hasTestTag("campo")).assertIsNotEnabled()
        onNode(option("Leitura")).assertDoesNotExist()
        assertTrue(onNodeWithTag("campo").shows(spec.borderDisabled))
    }
}

package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHasNoClickAction
import androidx.compose.ui.test.assertHeightIsAtLeast
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performSemanticsAction
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroCheckboxSpec
import com.zanthus.giro.tokens.GiroListItemSpec
import com.zanthus.giro.tokens.GiroSwitchSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroListItemTest {
    private val spec = GiroListItemSpec(light)

    private fun ComposeUiTest.list(content: @androidx.compose.runtime.Composable () -> Unit) = giroContent { Column(Modifier.width(300.dp)) { content() } }

    @Test
    fun `a linha inteira é um botão com os dois textos e a altura do token`() = runComposeUiTest {
        var clicks = 0
        list { GiroListItem("Cores", subtext = "Papéis e paleta", onClick = { clicks++ }) }
        val row = onNodeWithText("Cores").assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Button))

        row.assertHeightIsEqualTo(GiroListItemSpec.height).performClick()

        assertEquals(1, clicks)
        onNodeWithText("Papéis e paleta").performClick()
        assertEquals(2, clicks)
    }

    @Test
    fun `cresce com um subtexto longo`() = runComposeUiTest {
        list { GiroListItem("Cores", subtext = "Uma segunda linha longa, que não cabe na largura da lista e desce", onClick = {}) }

        onNodeWithText("Cores").assertHeightIsAtLeast(GiroListItemSpec.height + 1.dp)
    }

    @Test
    fun `mostra o fundo no hover e no foco do teclado e sem onClick não reage`() = runComposeUiTest {
        var onClick by mutableStateOf<(() -> Unit)?>({})
        list { GiroListItem("Cores", onClick = onClick) }
        val row = onNodeWithText("Cores")
        assertFalse(screenShows(spec.backgroundHover))

        row.performMouseInput { enter(center) }
        assertTrue(screenShows(spec.backgroundHover))
        row.performMouseInput { exit() }
        assertFalse(screenShows(spec.backgroundHover))

        onRoot().performKeyInput { pressKey(Key.Tab) }
        assertTrue(screenShows(spec.backgroundHover))

        onClick = null
        row.assertHasNoClickAction()
        assertFalse(screenShows(spec.backgroundHover))
    }

    @Test
    fun `numa lista de escolha diz qual é o escolhido`() = runComposeUiTest {
        list { GiroListItem("Cores", selected = true, onClick = {}) }

        onNodeWithText("Cores").assertIsSelected()
    }

    @Test
    fun `a caixa e a chave ligam pela linha inteira`() = runComposeUiTest {
        var checked by mutableStateOf(false)
        var control by mutableStateOf(GiroListItemControl.Checkbox)
        list { GiroListItem("Avisos", checked, { checked = it }, control = control) }
        val row = onNodeWithText("Avisos")

        row.assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Checkbox)).assertIsOff().performClick()
        row.assertIsOn()
        assertTrue(screenShows(GiroCheckboxSpec(light).backgroundChecked))

        control = GiroListItemControl.Switch
        row.assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Switch)).assertIsOn()
        assertTrue(screenShows(GiroSwitchSpec(light).backgroundChecked))
        row.performClick()
        assertEquals(false, checked)
    }

    @Test
    fun `abre e fecha as linhas de dentro pelo toque e pelo leitor de tela`() = runComposeUiTest {
        var expanded by mutableStateOf(false)
        list { GiroListItem("Fundamentos", expanded, { expanded = it }) { GiroListItem("Cores", onClick = {}) } }
        val row = onNodeWithText("Fundamentos").assert(SemanticsMatcher.keyIsDefined(SemanticsActions.Expand))
        onNodeWithText("Cores").assertDoesNotExist()

        row.performClick()
        onNodeWithText("Cores").assertIsDisplayed()
        assertEquals(GiroListItemSpec.childrenIndent, onNodeWithText("Cores").getUnclippedBoundsInRoot().left - row.getUnclippedBoundsInRoot().left)

        row.performSemanticsAction(SemanticsActions.Collapse)
        assertFalse(expanded)
        onNodeWithText("Cores").assertDoesNotExist()
    }

    @Test
    fun `desabilitado não responde em nenhuma forma`() = runComposeUiTest {
        var calls = 0
        list {
            GiroListItem("A", enabled = false, onClick = { calls++ })
            GiroListItem("B", checked = true, onCheckedChange = { calls++ }, enabled = false)
            GiroListItem("C", expanded = false, onExpandedChange = { calls++ }, enabled = false) {}
        }

        for (name in listOf("A", "B", "C")) onNodeWithText(name).assertIsNotEnabled().performClick()

        assertEquals(0, calls)
        onNodeWithText("C").assert(SemanticsMatcher.keyNotDefined(SemanticsActions.Expand))
    }
}

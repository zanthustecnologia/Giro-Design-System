package com.zanthus.giro.components

import androidx.compose.foundation.layout.width
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertCountEquals
import androidx.compose.ui.test.assertHeightIsAtLeast
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsNotSelected
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.click
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroRadioSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroRadioGroupTest {
    private val spec = GiroRadioSpec(light)
    private val items = listOf(
        GiroRadioItem("mensal", "Mensal"),
        GiroRadioItem("semestral", "Semestral", enabled = false),
        GiroRadioItem("anual", "Anual"),
    )

    @Test
    fun `escolhe uma opção de cada vez pelo rótulo`() = runComposeUiTest {
        var selected by mutableStateOf<String?>(null)
        giroContent { GiroRadioGroup(items, selected, { selected = it }) }
        onNodeWithText("Mensal").assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.RadioButton)).assertIsNotSelected()

        onNodeWithText("Mensal").performClick()
        onNodeWithText("Mensal").assertIsSelected()
        assertTrue(onNodeWithText("Mensal").shows(spec.indicatorBackgroundDefault))

        onNodeWithText("Anual").performClick()
        onNodeWithText("Mensal").assertIsNotSelected()
        assertEquals("anual", selected)
    }

    @Test
    fun `as opções formam um grupo para o leitor de tela`() = runComposeUiTest {
        giroContent { GiroRadioGroup(items, "mensal", {}) }

        onAllNodes(SemanticsMatcher.keyIsDefined(SemanticsProperties.SelectableGroup)).assertCountEquals(1)
    }

    @Test
    fun `as setas escolhem a vizinha pulam a desabilitada e dão a volta`() = runComposeUiTest {
        var selected by mutableStateOf("mensal")
        giroContent { GiroRadioGroup(items, selected, { selected = it }) }
        onRoot().performKeyInput { pressKey(Key.Tab) }
        onNodeWithText("Mensal").assertIsFocused()
        assertTrue(onNodeWithText("Mensal").shows(spec.wrapperBackgroundPressed))

        onRoot().performKeyInput { pressKey(Key.DirectionDown) }
        assertEquals("anual", selected)
        onNodeWithText("Anual").assertIsFocused()

        onRoot().performKeyInput { pressKey(Key.DirectionRight) }
        assertEquals("mensal", selected)

        onRoot().performKeyInput { pressKey(Key.DirectionUp) }
        assertEquals("anual", selected)
    }

    @Test
    fun `depois do clique a seta volta a mostrar o foco`() = runComposeUiTest {
        var selected by mutableStateOf("anual")
        giroContent { GiroRadioGroup(items, selected, { selected = it }) }
        onNodeWithText("Mensal").performMouseInput { click(); moveTo(Offset(-50f, -50f)) }

        onRoot().performKeyInput { pressKey(Key.DirectionDown) }

        assertEquals("anual", selected)
        assertTrue(onNodeWithText("Anual").shows(spec.wrapperBackgroundPressed))
    }

    @Test
    fun `a opção desabilitada não muda e usa a cor do token`() = runComposeUiTest {
        var changes = 0
        giroContent { GiroRadioGroup(items, "semestral", { changes++ }) }

        onNodeWithText("Semestral").assertIsNotEnabled().performClick()

        assertEquals(0, changes)
        assertTrue(onNodeWithText("Semestral").shows(spec.indicatorBackgroundDisabled))
    }

    @Test
    fun `mostra o hover`() = runComposeUiTest {
        giroContent { GiroRadioGroup(items, null, {}) }

        onNodeWithText("Mensal").performMouseInput { enter(center) }

        assertTrue(onNodeWithText("Mensal").shows(spec.wrapperBackgroundHover))
    }

    @Test
    fun `na horizontal fica lado a lado e desce de linha sem espaço`() = runComposeUiTest {
        var modifier by mutableStateOf<Modifier>(Modifier)
        giroContent { GiroRadioGroup(items, null, {}, modifier, GiroOrientation.Horizontal) }
        val top = { label: String -> onNodeWithText(label).getUnclippedBoundsInRoot().top }
        assertEquals(top("Mensal"), top("Anual"))

        modifier = Modifier.width(150.dp)

        assertTrue(top("Anual") > top("Mensal"))
    }

    @Test
    fun `tem a área de toque do token e o rótulo longo quebra a linha`() = runComposeUiTest {
        giroContent { GiroRadioGroup(listOf(GiroRadioItem(1, "Curto"), GiroRadioItem(2, "Um rótulo longo que ocupa mais de uma linha")), 1, {}, Modifier.width(150.dp)) }

        onNodeWithText("Curto").assertHeightIsEqualTo(GiroRadioSpec.wrapperSize)
        onNodeWithText("Um rótulo", substring = true).assertHeightIsAtLeast(GiroRadioSpec.wrapperSize + 1.dp)
    }
}

package com.zanthus.giro.components

import androidx.compose.material3.Text
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHasNoClickAction
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import com.zanthus.giro.tokens.GiroCardSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroCardTest {
    private val spec = GiroCardSpec(light)

    @Test
    fun `padrão tem a borda e o recuo do token e não é clicável`() = runComposeUiTest {
        giroContent { GiroCard(Modifier.testTag("card")) { Text("Conteúdo") } }
        val card = onNodeWithTag("card")
        val (outer, inner) = card.getUnclippedBoundsInRoot() to onNodeWithText("Conteúdo").getUnclippedBoundsInRoot()

        card.assertHasNoClickAction()
        assertTrue(card.shows(spec.borderDefault))
        assertEquals(GiroCardSpec.padding + GiroCardSpec.borderWidth, inner.left - outer.left)
    }

    @Test
    fun `filled tem o fundo rebaixado sem borda`() = runComposeUiTest {
        giroContent { GiroCard(Modifier.testTag("card"), GiroCardVariant.Filled) { Text("Conteúdo") } }

        assertTrue(onNodeWithTag("card").shows(spec.backgroundFilled))
        assertFalse(onNodeWithTag("card").shows(spec.borderDefault))
    }

    @Test
    fun `clicável é um botão com o nome do conteúdo e a borda fica da marca no hover`() = runComposeUiTest {
        var clicks = 0
        giroContent { GiroCard(onClick = { clicks++ }) { Text("Revisar") } }
        val card = onNodeWithText("Revisar").assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Button))

        card.performClick()
        assertEquals(1, clicks)

        card.performMouseInput { enter(center) }
        assertTrue(card.shows(spec.borderHover))
    }

    @Test
    fun `clicável funciona pelo teclado com a borda da marca no foco`() = runComposeUiTest {
        var clicks = 0
        giroContent { GiroCard(onClick = { clicks++ }) { Text("Revisar") } }

        onRoot().performKeyInput { pressKey(Key.Tab) }
        assertTrue(onNodeWithText("Revisar").shows(spec.borderHover))

        onNodeWithText("Revisar").performKeyInput { pressKey(Key.Enter) }
        assertEquals(1, clicks)
    }
}

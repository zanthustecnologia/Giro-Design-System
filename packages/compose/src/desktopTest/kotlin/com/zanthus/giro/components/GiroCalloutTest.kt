package com.zanthus.giro.components

import androidx.compose.material3.Icon
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.height
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.tokens.GiroCalloutSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroCalloutTest {
    private val spec = GiroCalloutSpec(light)
    private val close = (hasContentDescription("Fechar") or hasContentDescription("Close")) and hasClickAction()

    @Test
    fun `cada variante tem o fundo dela`() {
        val backgrounds = mapOf(
            GiroCalloutVariant.Neutral to spec.backgroundDefault,
            GiroCalloutVariant.Brand to spec.backgroundBrand,
            GiroCalloutVariant.Success to spec.backgroundSuccess,
            GiroCalloutVariant.Alert to spec.backgroundAlert,
        )
        for ((variant, background) in backgrounds) runComposeUiTest {
            giroContent { GiroCallout("O teste acabou.", variant = variant) }

            assertTrue(screenShows(background), variant.name)
        }
    }

    @Test
    fun `o app pode trocar o fundo e a cor do conteúdo`() = runComposeUiTest {
        giroContent { GiroCallout("O teste acabou.", icon = { Icon(GiroIcons.Dismiss24Regular, null) }, backgroundColor = Color.Yellow, contentColor = Color.Red) }

        assertTrue(screenShows(Color.Yellow))
        assertTrue(screenShows(Color.Red))
    }

    @Test
    fun `o leitor de tela lê o título e o texto juntos e o alerta interrompe`() = runComposeUiTest {
        giroContent { GiroCallout("Teste de novo.", title = "O protótipo mudou", variant = GiroCalloutVariant.Alert) }

        onNode(hasText("Teste de novo.") and hasText("O protótipo mudou"))
            .assert(SemanticsMatcher.expectValue(SemanticsProperties.LiveRegion, LiveRegionMode.Assertive))
    }

    @Test
    fun `os outros avisos esperam a vez de ser lidos`() = runComposeUiTest {
        giroContent { GiroCallout("O teste acabou.", variant = GiroCalloutVariant.Success) }

        onNodeWithText("O teste acabou.").assert(SemanticsMatcher.expectValue(SemanticsProperties.LiveRegion, LiveRegionMode.Polite))
    }

    @Test
    fun `o fechar só aparece com onDismiss e funciona no clique e no teclado`() {
        runComposeUiTest {
            giroContent { GiroCallout("O teste acabou.") }

            onNode(close).assertDoesNotExist()
        }
        runComposeUiTest {
            var dismissed = 0
            giroContent { GiroCallout("O teste acabou.", onDismiss = { dismissed++ }) }

            onNode(close).performClick()
            onRoot().performKeyInput { pressKey(Key.Tab); pressKey(Key.Enter) }

            assertEquals(2, dismissed)
            assertTrue(onNode(close).shows(spec.focusOutlineColor))
        }
    }

    @Test
    fun `com título tem a altura mínima do token`() = runComposeUiTest {
        giroContent { GiroCallout("O teste acabou.", Modifier.testTag("aviso"), title = "Título") }

        assertEquals(GiroCalloutSpec.minHeightWithTitle, onNodeWithTag("aviso").getUnclippedBoundsInRoot().height)
    }
}

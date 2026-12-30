package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroBadgeSpec
import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroBadgeTest {
    private val spec = GiroBadgeSpec(light)
    private val border = GiroBadgeSpec.borderWidth * 2

    @Test
    fun `mostra o número e acima de 99 mostra 99 mais`() = runComposeUiTest {
        giroContent {
            Column {
                GiroBadge(count = 1)
                GiroBadge(count = 99)
                GiroBadge(count = 100)
                GiroBadge(value = "Novo")
            }
        }

        for (text in listOf("1", "99", "99+", "Novo")) onNodeWithText(text).assertIsDisplayed()
    }

    @Test
    fun `zero negativo e vazio viram um ponto`() = runComposeUiTest {
        giroContent {
            Column {
                GiroBadge(count = 0, contentDescription = "zero")
                GiroBadge(count = -1, contentDescription = "negativo")
                GiroBadge(value = "", contentDescription = "vazio")
                GiroBadge(value = null, contentDescription = "nulo")
            }
        }

        for (name in listOf("zero", "negativo", "vazio", "nulo")) {
            onNodeWithContentDescription(name).assertWidthIsEqualTo(GiroBadgeSpec.dotSize + border).assertHeightIsEqualTo(GiroBadgeSpec.dotSize + border)
        }
    }

    @Test
    fun `um algarismo fica redondo e cada variante tem a sua cor`() = runComposeUiTest {
        giroContent {
            Column {
                GiroBadge(count = 5, contentDescription = "alerta")
                GiroBadge(count = 5, variant = GiroBadgeVariant.Brand, contentDescription = "marca")
            }
        }

        val alert = onNodeWithContentDescription("alerta")
        alert.assertWidthIsEqualTo(GiroBadgeSpec.size + border).assertHeightIsEqualTo(GiroBadgeSpec.size + border)
        assertTrue(alert.shows(spec.backgroundDefault))
        assertFalse(alert.shows(spec.backgroundBrand))
        assertTrue(onNodeWithContentDescription("marca").shows(spec.backgroundBrand))
    }

    @Test
    fun `sobre um elemento não muda o tamanho dele e sai do canto`() = runComposeUiTest {
        giroContent {
            GiroBadge(count = 5, modifier = Modifier.testTag("all"), contentDescription = "5 novas") { Box(Modifier.size(40.dp)) }
        }

        onNodeWithTag("all").assertWidthIsEqualTo(40.dp).assertHeightIsEqualTo(40.dp)
        val all = onNodeWithTag("all").getUnclippedBoundsInRoot()
        val badge = onNodeWithContentDescription("5 novas").getUnclippedBoundsInRoot()
        assertTrue(badge.right > all.right && badge.left < all.right)
        assertTrue(badge.top < all.top && badge.bottom > all.top)
    }

    @Test
    fun `da direita para a esquerda fica no outro canto`() = runComposeUiTest {
        giroContent {
            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                GiroBadge(count = 5, modifier = Modifier.testTag("all"), contentDescription = "5 novas") { Box(Modifier.size(40.dp)) }
            }
        }

        assertTrue(onNodeWithContentDescription("5 novas").getUnclippedBoundsInRoot().left < onNodeWithTag("all").getUnclippedBoundsInRoot().left)
    }

    @Test
    fun `o leitor de tela lê a descrição no lugar do número`() = runComposeUiTest {
        giroContent { GiroBadge(count = 5, contentDescription = "5 mensagens novas") }

        onNodeWithContentDescription("5 mensagens novas").assertIsDisplayed()
        onNodeWithText("5", useUnmergedTree = true).assert(SemanticsMatcher.keyIsDefined(SemanticsProperties.HideFromAccessibility))
    }
}

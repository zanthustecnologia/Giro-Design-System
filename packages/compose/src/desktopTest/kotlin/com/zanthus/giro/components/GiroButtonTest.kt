package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.assertIsFocused
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.click
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasStateDescription
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.width
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.tokens.GiroButtonSpec
import com.zanthus.giro.tokens.GiroColorScheme
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroButtonTest {
    private val spec = GiroButtonSpec(light)

    @Test
    fun `é um botão com o nome do texto e chama o onClick`() = runComposeUiTest {
        var clicks = 0
        giroContent { GiroButton("Salvar", onClick = { clicks++ }) }

        onNodeWithText("Salvar")
            .assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Button))
            .performClick()

        assertEquals(1, clicks)
    }

    @Test
    fun `cada tamanho tem a altura e a largura mínima do token`() = runComposeUiTest {
        giroContent {
            androidx.compose.foundation.layout.Column {
                GiroButton("L", onClick = {})
                GiroButton("S", onClick = {}, size = GiroButtonSize.Sm)
            }
        }

        onNodeWithText("L").assertHeightIsEqualTo(GiroButtonSpec.lgHeight).assertWidthIsEqualTo(GiroButtonSpec.lgMinWidth)
        onNodeWithText("S").assertHeightIsEqualTo(GiroButtonSpec.smHeight).assertWidthIsEqualTo(GiroButtonSpec.smMinWidth)
    }

    @Test
    fun `cada variante tem as cores do token no claro e no escuro`() {
        for (isDark in listOf(false, true)) {
            val colors = GiroButtonSpec(if (isDark) GiroColorScheme.dark() else light)
            for ((variant, expected) in mapOf(
                GiroButtonVariant.Filled to colors.filledBackgroundDefault,
                GiroButtonVariant.Outlined to colors.outlinedBorderDefault,
                GiroButtonVariant.Text to colors.colors.backgroundDefault,
            )) {
                runComposeUiTest {
                    giroContent(isDark) { GiroButton("Salvar", onClick = {}, variant = variant) }
                    assertTrue(onNodeWithText("Salvar").shows(expected), "$variant, escuro: $isDark")
                }
            }
        }
    }

    @Test
    fun `na barra é só o ícone na cor do conteúdo em volta`() = runComposeUiTest {
        giroContent {
            CompositionLocalProvider(LocalContentColor provides light.textSuccess) {
                GiroButton("Buscar", onClick = {}, variant = GiroButtonVariant.Bar, icon = { Box(Modifier.fillMaxSize().background(LocalContentColor.current)) })
            }
        }

        val button = onNodeWithContentDescription("Buscar")
        button.assertHeightIsEqualTo(GiroButtonSpec.lgIconSize).assertWidthIsEqualTo(GiroButtonSpec.lgIconSize)
        assertTrue(button.shows(light.textSuccess))
    }

    @Test
    fun `o fundo muda no hover e no toque`() = runComposeUiTest {
        giroContent { GiroButton("Salvar", onClick = {}) }
        val button = onNodeWithText("Salvar")

        button.performMouseInput { enter(center) }
        assertTrue(button.shows(spec.filledBackgroundHover))

        button.performMouseInput { press() }
        assertTrue(button.shows(spec.filledBackgroundPressed))
    }

    @Test
    fun `desabilitado não responde e muda de cor`() = runComposeUiTest {
        var clicks = 0
        giroContent { GiroButton("Salvar", onClick = { clicks++ }, enabled = false) }

        onNodeWithText("Salvar").assertIsNotEnabled().performClick()

        assertEquals(0, clicks)
        assertTrue(onNodeWithText("Salvar").shows(spec.filledBackgroundDisabled))
    }

    @Test
    fun `pelo teclado o foco aparece e Enter e Espaço acionam`() = runComposeUiTest {
        var clicks = 0
        giroContent { GiroButton("Salvar", onClick = { clicks++ }) }
        assertFalse(screenShows(spec.focusOutlineColor))

        onRoot().performKeyInput { pressKey(Key.Tab) }
        onNodeWithText("Salvar").assertIsFocused()
        assertTrue(screenShows(spec.focusOutlineColor))

        onNodeWithText("Salvar").performKeyInput {
            pressKey(Key.Enter)
            pressKey(Key.Spacebar)
        }
        assertEquals(2, clicks)
    }

    @Test
    fun `carregando mantém nome largura cor e foco e ignora o toque`() = runComposeUiTest {
        var clicks = 0
        var loading by mutableStateOf(false)
        giroContent { GiroButton("Salvar alterações", onClick = { clicks++ }, loading = loading) }
        val button = onNodeWithText("Salvar alterações")
        val before = button.getUnclippedBoundsInRoot().width
        onRoot().performKeyInput { pressKey(Key.Tab) }

        loading = true
        waitForIdle()
        button.performClick()

        button.assertIsEnabled().assertIsFocused().assert(hasStateDescription("Carregando").or(hasStateDescription("Loading")))
        assertEquals(before, button.getUnclippedBoundsInRoot().width)
        assertEquals(0, clicks)
    }

    @Test
    fun `desabilitado e carregando fica desabilitado`() = runComposeUiTest {
        giroContent { GiroButton("Salvar", onClick = {}, enabled = false, loading = true) }

        onNodeWithText("Salvar").assertIsNotEnabled()
        assertTrue(onNodeWithText("Salvar").shows(spec.filledBackgroundDisabled))
    }

    @Test
    fun `só com ícone é quadrado e usa o texto como nome`() = runComposeUiTest {
        giroContent { GiroButton("Fechar", onClick = {}, iconOnly = true, icon = { Icon(GiroIcons.Dismiss16Regular, null) }) }

        onNodeWithContentDescription("Fechar")
            .assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Button))
            .assertHeightIsEqualTo(GiroButtonSpec.lgIconSize)
            .assertWidthIsEqualTo(GiroButtonSpec.lgIconSize)
    }

    @Test
    fun `só com ícone exige o ícone`() {
        assertFailsWith<IllegalArgumentException> { runComposeUiTest { giroContent { GiroButton("Fechar", onClick = {}, iconOnly = true) } } }
    }

    @Test
    fun `largura total ocupa o espaço e o texto longo não estoura`() = runComposeUiTest {
        giroContent {
            androidx.compose.foundation.layout.Column(Modifier.width(200.dp)) {
                GiroButton("Salvar", onClick = {}, fullWidth = true)
                GiroButton("Um texto muito maior do que o espaço que existe", onClick = {}, icon = { Box(Modifier.size(1.dp)) })
            }
        }

        onNodeWithText("Salvar").assertWidthIsEqualTo(200.dp)
        onNodeWithText("Um texto", substring = true).assertWidthIsEqualTo(200.dp).assertHeightIsEqualTo(GiroButtonSpec.lgHeight)
    }

    @Test
    fun `o toque não mostra o foco do teclado`() = runComposeUiTest {
        giroContent { GiroButton("Salvar", onClick = {}) }

        onNodeWithText("Salvar").performTouchInput { click() }

        assertFalse(screenShows(GiroButtonSpec(light).focusOutlineColor))
    }
}

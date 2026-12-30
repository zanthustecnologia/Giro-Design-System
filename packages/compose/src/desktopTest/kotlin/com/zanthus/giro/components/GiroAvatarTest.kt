package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.material3.LocalContentColor
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.v2.runComposeUiTest
import com.zanthus.giro.tokens.GiroAvatarSpec
import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroAvatarTest {
    private val spec = GiroAvatarSpec(light)

    @Test
    fun `mostra só os dois primeiros caracteres e lê o nome inteiro`() = runComposeUiTest {
        giroContent {
            Column {
                GiroAvatar(text = "Ana")
                GiroAvatar(text = "B")
                GiroAvatar(text = "🙂C!")
                GiroAvatar(text = "", contentDescription = "Vazio")
            }
        }

        for (text in listOf("An", "B", "🙂C")) onNodeWithText(text, useUnmergedTree = true).assertIsDisplayed()
        onNodeWithContentDescription("Ana").assertIsDisplayed()
        onNodeWithContentDescription("Vazio").assertIsDisplayed()
    }

    @Test
    fun `cada tamanho usa o do token`() = runComposeUiTest {
        giroContent {
            Column {
                GiroAvatar(text = "AM", contentDescription = "grande")
                GiroAvatar(text = "AM", size = GiroAvatarSize.Sm, contentDescription = "pequeno")
            }
        }

        onNodeWithContentDescription("grande").assertWidthIsEqualTo(GiroAvatarSpec.lgSize).assertHeightIsEqualTo(GiroAvatarSpec.lgSize)
        onNodeWithContentDescription("pequeno").assertWidthIsEqualTo(GiroAvatarSpec.smSize).assertHeightIsEqualTo(GiroAvatarSpec.smSize)
        assertTrue(onNodeWithContentDescription("grande").shows(spec.background))
    }

    @Test
    fun `o ícone toma o lugar das iniciais com a cor do avatar`() = runComposeUiTest {
        giroContent {
            GiroAvatar(text = "AM", icon = { Box(Modifier.background(LocalContentColor.current)) }, contentDescription = "Convidado")
        }

        onNodeWithText("AM", useUnmergedTree = true).assertDoesNotExist()
        assertTrue(onNodeWithContentDescription("Convidado").shows(spec.color))
    }

    @Test
    fun `a foto cobre as iniciais e sem ela carregar as iniciais aparecem`() = runComposeUiTest {
        var isLoaded by mutableStateOf(false)
        giroContent {
            GiroAvatar(text = "AM", image = { Box(if (isLoaded) Modifier.background(Color.Magenta) else Modifier) }, contentDescription = "Ana")
        }
        val avatar = onNodeWithContentDescription("Ana").assert(SemanticsMatcher.expectValue(SemanticsProperties.Role, Role.Image))
        assertTrue(avatar.shows(spec.background))

        isLoaded = true

        assertTrue(avatar.shows(Color.Magenta))
        assertFalse(avatar.shows(spec.background))
    }
}

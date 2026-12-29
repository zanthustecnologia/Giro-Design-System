package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toPixelMap
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsNodeInteraction
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.unit.dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroColorScheme

/** Põe o componente no GiroTheme claro, com uma folga em volta (o anel de foco fica por fora). */
@OptIn(ExperimentalTestApi::class)
internal fun ComposeUiTest.giroContent(darkTheme: Boolean = false, content: @Composable () -> Unit) = setContent {
    GiroTheme(darkTheme) {
        Box(Modifier.background(GiroTheme.colors.backgroundDefault).padding(20.dp)) { content() }
    }
}

internal val light = GiroColorScheme.light()

/** `true` se a cor aparece na imagem do nó. Confere o que se vê, e não um valor interno. */
internal fun SemanticsNodeInteraction.shows(color: Color): Boolean {
    val pixels = captureToImage().toPixelMap()
    return (0 until pixels.width).any { x -> (0 until pixels.height).any { y -> pixels[x, y] == color } }
}

/** O mesmo, na tela inteira: para o que fica por fora do nó. */
@OptIn(ExperimentalTestApi::class)
internal fun ComposeUiTest.screenShows(color: Color): Boolean = onRoot().shows(color)

package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.ProvideTextStyle
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.semantics.paneTitle
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroDrawerSpec
import com.zanthus.giro.tokens.GiroTokens

/**
 * O painel que abre pela direita, por cima da tela, para um detalhe ou um formulário ligado ao que está nela.
 *
 * ```kotlin
 * var aberto by remember { mutableStateOf(false) }
 * GiroButton("Detalhes", onClick = { aberto = true })
 * GiroDrawer(open = aberto, onDismiss = { aberto = false }, title = "Detalhes") {
 *     Text("Criado em março, na segunda revisão.")
 * }
 * ```
 *
 * Fecha no botão, no toque fora, ao arrastar para a direita, no voltar do Android e com Esc. Numa janela estreita,
 * ocupa a tela inteira.
 *
 * Para o menu do app, use o [GiroNavigationDrawer].
 *
 * @param onDismiss pede para fechar: mude o [open].
 * @param headerContent entre o título e o fechar.
 * @param footer fixo embaixo, sem rolar com o conteúdo. O recuo é dele.
 */
@Composable
public fun GiroDrawer(
    open: Boolean,
    onDismiss: () -> Unit,
    title: String,
    modifier: Modifier = Modifier,
    width: Dp = GiroDrawerSpec.width,
    headerContent: (@Composable () -> Unit)? = null,
    footer: (@Composable () -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    val spec = GiroDrawerSpec(GiroTheme.colors)
    val isNarrow = LocalWindowInfo.current.containerDpSize.width <= NARROW_WINDOW.dp

    SlidingPanel(open, onDismiss, spec.overlay.copy(alpha = GiroTokens.opacityScrim), Orientation.Horizontal) { slide ->
        Column(
            slide
                .align(Alignment.CenterEnd)
                .then(modifier)
                .then(if (isNarrow) Modifier.fillMaxWidth() else Modifier.width(width))
                .fillMaxHeight()
                .background(spec.background)
                .border(GiroDrawerSpec.borderWidth, spec.border)
                .semantics { paneTitle = title }
                .windowInsetsPadding(WindowInsets.safeDrawing.only(if (isNarrow) WindowInsetsSides.Horizontal + WindowInsetsSides.Vertical else WindowInsetsSides.End + WindowInsetsSides.Vertical)),
        ) {
            PanelHeader(
                title = title,
                style = GiroTheme.typography.headlineSmall.copy(
                    color = spec.titleColor,
                    fontSize = GiroDrawerSpec.titleFontSize,
                    fontWeight = GiroDrawerSpec.titleFontWeight,
                ),
                gap = GiroDrawerSpec.headerGap,
                onClose = onDismiss,
                modifier = Modifier.padding(GiroDrawerSpec.padding, GiroDrawerSpec.padding, GiroDrawerSpec.padding, 0.dp),
                maxLines = 1,
                content = headerContent,
            )
            val text = GiroTheme.typography.bodyLarge.copy(
                color = spec.contentColor,
                fontSize = GiroDrawerSpec.contentFontSize,
                fontWeight = GiroDrawerSpec.contentFontWeight,
            )
            CompositionLocalProvider(LocalContentColor provides spec.contentColor) {
                ProvideTextStyle(text) {
                    Column(Modifier.weight(1f).fillMaxWidth().verticalScroll(rememberScrollState()).padding(GiroDrawerSpec.padding), content = content)
                }
            }
            footer?.invoke()
        }
    }
}

private const val NARROW_WINDOW = 768

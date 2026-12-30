package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.ProvideTextStyle
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.paneTitle
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroBottomSheetSpec
import com.zanthus.giro.tokens.GiroTokens

/**
 * A folha que sobe da borda de baixo, para escolher numa lista ou preencher algo curto sem sair da tela.
 *
 * ```kotlin
 * var aberta by remember { mutableStateOf(false) }
 * GiroButton("Ordenar", onClick = { aberta = true })
 * GiroBottomSheet(
 *     open = aberta,
 *     onDismiss = { aberta = false },
 *     title = "Ordenar por",
 *     actions = { GiroButton("Aplicar", onClick = ::aplicar, Modifier.weight(1f)) },
 * ) {
 *     GiroRadioGroup(ordens, ordem, { ordem = it })
 * }
 * ```
 *
 * Fecha no toque fora, ao arrastar para baixo, no voltar do Android e com Esc. Acompanha a altura do conteúdo, até
 * quase a tela inteira; daí em diante, ele rola, e o título e as ações ficam no lugar.
 *
 * Para uma pergunta que para a tela, use o [GiroDialog]; para um painel ao lado, em janelas largas, o [GiroDrawer].
 *
 * @param onDismiss pede para fechar: mude o [open].
 * @param title no alto, com o botão de fechar ao lado. Sem ele, o alto só tem a alça.
 * @param headerContent entre o título e o fechar, como um botão "Limpar".
 * @param actions os botões embaixo do conteúdo. Com `Modifier.weight(1f)`, dividem a largura.
 * @param scrollable `false` quando o [content] cuida da própria rolagem e do recuo, como uma `LazyColumn`.
 */
@Composable
public fun GiroBottomSheet(
    open: Boolean,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    headerContent: (@Composable () -> Unit)? = null,
    actions: (@Composable RowScope.() -> Unit)? = null,
    scrollable: Boolean = true,
    content: @Composable ColumnScope.() -> Unit,
) {
    val spec = GiroBottomSheetSpec(GiroTheme.colors)
    val shape = RoundedCornerShape(topStart = GiroBottomSheetSpec.radius, topEnd = GiroBottomSheetSpec.radius)
    val padding = GiroBottomSheetSpec.padding

    SlidingPanel(open, onDismiss, spec.overlay.copy(alpha = GiroTokens.opacityScrim), Orientation.Vertical) { slide ->
        Box(Modifier.align(Alignment.BottomCenter).fillMaxWidth().fillMaxHeight(GiroBottomSheetSpec.maxHeight), Alignment.BottomCenter) {
            Column(
                slide
                    .then(modifier)
                    .fillMaxWidth()
                    .clip(shape)
                    .background(spec.background)
                    .semantics { if (title != null) paneTitle = title }
                    // Sobe com o teclado virtual e não fica atrás da barra do sistema.
                    .windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Horizontal + WindowInsetsSides.Bottom)),
            ) {
                Box(Modifier.fillMaxWidth().height(GiroTokens.sizeComponentLg), Alignment.Center) {
                    Box(Modifier.size(HANDLE_WIDTH.dp, HANDLE_HEIGHT.dp).background(spec.handleColor, RoundedCornerShape(GiroTokens.radiusFull)))
                }
                if (title != null) {
                    PanelHeader(
                        title = title,
                        style = GiroTheme.typography.headlineSmall.copy(
                            color = spec.titleColor,
                            fontSize = GiroBottomSheetSpec.titleFontSize,
                            fontWeight = GiroBottomSheetSpec.titleFontWeight,
                        ),
                        gap = GiroBottomSheetSpec.headerGap,
                        onClose = onDismiss,
                        modifier = Modifier.padding(horizontal = padding),
                        content = headerContent,
                    )
                }
                val scroll = rememberScrollState()
                val body = if (!scrollable) Modifier else {
                    // Sem o que rolar, o arrastar é da folha.
                    Modifier.verticalScroll(scroll, enabled = scroll.maxValue > 0).padding(padding, if (title != null) padding else 0.dp, padding, padding)
                }
                val text = GiroTheme.typography.bodyLarge.copy(
                    color = spec.contentColor,
                    fontSize = GiroBottomSheetSpec.contentFontSize,
                    fontWeight = GiroBottomSheetSpec.contentFontWeight,
                )
                CompositionLocalProvider(LocalContentColor provides spec.contentColor) {
                    ProvideTextStyle(text) { Column(Modifier.weight(1f, fill = false).then(body), content = content) }
                }
                if (actions != null) {
                    val gap = Arrangement.spacedBy(GiroBottomSheetSpec.footerGap)
                    FlowRow(Modifier.fillMaxWidth().padding(padding), gap, gap) { actions() }
                }
            }
        }
    }
}

private const val HANDLE_WIDTH = 32
private const val HANDLE_HEIGHT = 4

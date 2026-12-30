package com.zanthus.giro.components

import androidx.compose.animation.core.Easing
import androidx.compose.animation.core.animate
import androidx.compose.animation.core.tween
import androidx.compose.foundation.MutatorMutex
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.dismiss
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_close
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/**
 * Um painel que entra por uma borda da tela, por cima de tudo: por baixo, com [Orientation.Vertical], ou pelo
 * fim da linha, com [Orientation.Horizontal]. Fecha no toque fora, ao arrastar de volta para a borda, no voltar do
 * Android e com Esc.
 *
 * @param panel o painel. Põe nele o modificador que recebe, que o move.
 */
@Composable
internal fun SlidingPanel(
    open: Boolean,
    onDismiss: () -> Unit,
    scrim: Color,
    orientation: Orientation,
    panel: @Composable BoxScope.(Modifier) -> Unit,
) {
    val slide = remember { Slide() }
    val isOpen by rememberUpdatedState(open)
    val dismiss by rememberUpdatedState(onDismiss)
    val isShown by remember { derivedStateOf { slide.progress > 0f } }
    LaunchedEffect(open) { if (open) slide.enter() else slide.exit() }
    // Fechado, sai da tela depois da animação.
    if (!open && !isShown) return

    // O sentido em que o painel sai: para baixo, ou para o fim da linha.
    val isVertical = orientation == Orientation.Vertical
    val sign = if (!isVertical && LocalLayoutDirection.current == LayoutDirection.Rtl) -1 else 1
    val fling = with(LocalDensity.current) { FLING.dp.toPx() }

    // Fechando, o voltar e o Esc já foram atendidos.
    DialogWindow({ if (isOpen) dismiss() }, Color.Transparent, fillsScreen = true) {
        Box(Modifier.fillMaxSize()) {
            Box(
                Modifier.fillMaxSize().graphicsLayer { alpha = slide.progress }.background(scrim)
                    .pointerInput(Unit) { detectTapGestures { if (isOpen) dismiss() } },
            )
            panel(
                Modifier
                    .onSizeChanged { slide.size = if (isVertical) it.height else it.width }
                    .graphicsLayer {
                        val out = (1 - slide.progress) * slide.size * sign
                        if (isVertical) translationY = out else translationX = out
                    }
                    .draggable(
                        state = rememberDraggableState { slide.drag(it * sign) },
                        orientation = orientation,
                        onDragStopped = { velocity ->
                            if (velocity * sign > fling || slide.progress < HALF) {
                                slide.exit()
                                if (isOpen) dismiss()
                                // O app decide: se ele não fechou, o painel volta.
                                withFrameNanos {}
                                withFrameNanos {}
                            }
                            if (isOpen) slide.enter()
                        },
                    )
                    .semantics { dismiss { dismiss(); true } },
            )
        }
    }
}

/** O quanto do painel está à vista: de 0, fora da tela, a 1. */
private class Slide {
    var progress by mutableFloatStateOf(0f)
        private set
    var size by mutableIntStateOf(0)
    private val mutex = MutatorMutex()

    suspend fun enter() = moveTo(1f, GiroTokens.motionDurationExpand, GiroTokens.motionEasingEnter)

    suspend fun exit() = moveTo(0f, GiroTokens.motionDurationCollapse, GiroTokens.motionEasingExit)

    fun drag(delta: Float) {
        if (size > 0) progress = (progress - delta / size).coerceIn(0f, 1f)
    }

    private suspend fun moveTo(target: Float, duration: Int, easing: Easing) = mutex.mutate {
        animate(progress, target, animationSpec = tween(duration, easing = easing)) { value, _ -> progress = value }
    }
}

/** O alto do painel: o título, algo do app e o botão de fechar. */
@Composable
internal fun PanelHeader(
    title: String,
    style: TextStyle,
    gap: Dp,
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    maxLines: Int = Int.MAX_VALUE,
    content: (@Composable () -> Unit)? = null,
) = Row(modifier, Arrangement.spacedBy(gap), Alignment.CenterVertically) {
    Text(title, Modifier.weight(1f).semantics { heading() }, overflow = TextOverflow.Ellipsis, maxLines = maxLines, style = style)
    content?.invoke()
    GiroButton(
        text = stringResource(Res.string.giro_close),
        onClick = onClose,
        variant = GiroButtonVariant.Outlined,
        icon = { Icon(GiroIcons.Dismiss16Regular, contentDescription = null) },
        iconOnly = true,
    )
}

private const val FLING = 125
private const val HALF = 0.5f

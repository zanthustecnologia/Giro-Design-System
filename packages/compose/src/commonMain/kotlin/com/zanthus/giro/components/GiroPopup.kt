package com.zanthus.giro.components

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.dropShadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntRect
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.window.PopupPositionProvider
import com.zanthus.giro.tokens.GiroTokens

/** O lado do elemento em que algo flutuante aparece. */
public enum class GiroSide { Top, Right, Bottom, Left }

/** O alinhamento de algo flutuante com o elemento, ao longo do lado. */
public enum class GiroAlign { Start, Center, End }

/** Aparece aos poucos. */
@Composable
internal fun Modifier.appears(): Modifier {
    val alpha = remember { Animatable(0f) }
    LaunchedEffect(Unit) { alpha.animateTo(1f, tween(GiroTokens.motionDurationAppear, easing = GiroTokens.motionEasingEnter)) }
    return graphicsLayer { this.alpha = alpha.value }
}

/** O fundo e a sombra de uma caixa que flutua sobre a tela. */
internal fun Modifier.floating(background: Color, shape: Shape): Modifier =
    GiroTokens.shadowOverlay.fold(this) { modifier, shadow -> modifier.dropShadow(shape, shadow) }.background(background, shape)

/**
 * Põe algo flutuante ao [side] do elemento, com a folga [gap]. Sem espaço nesse lado, vai para o oposto,
 * se couber lá; e nunca sai da janela.
 */
@Composable
internal fun rememberPopupPosition(side: GiroSide, align: GiroAlign, gap: Dp): PopupPositionProvider {
    val gapPx = with(LocalDensity.current) { gap.roundToPx() }
    return remember(side, align, gapPx) { PopupPosition(side, align, gapPx) }
}

internal class PopupPosition(private val side: GiroSide, private val align: GiroAlign, private val gap: Int) : PopupPositionProvider {
    override fun calculatePosition(anchorBounds: IntRect, windowSize: IntSize, layoutDirection: LayoutDirection, popupContentSize: IntSize): IntOffset {
        val place = { side: GiroSide -> place(side, anchorBounds, layoutDirection, popupContentSize) }
        val wanted = place(side)
        val position = if (fits(wanted, windowSize, popupContentSize)) wanted else place(side.opposite).takeIf { fits(it, windowSize, popupContentSize) } ?: wanted
        return IntOffset(
            position.x.coerceIn(0, (windowSize.width - popupContentSize.width).coerceAtLeast(0)),
            position.y.coerceIn(0, (windowSize.height - popupContentSize.height).coerceAtLeast(0)),
        )
    }

    private fun place(side: GiroSide, anchor: IntRect, direction: LayoutDirection, size: IntSize): IntOffset = when (side) {
        GiroSide.Top -> IntOffset(along(anchor.left, anchor.right, size.width, direction), anchor.top - gap - size.height)
        GiroSide.Bottom -> IntOffset(along(anchor.left, anchor.right, size.width, direction), anchor.bottom + gap)
        GiroSide.Left -> IntOffset(anchor.left - gap - size.width, along(anchor.top, anchor.bottom, size.height))
        GiroSide.Right -> IntOffset(anchor.right + gap, along(anchor.top, anchor.bottom, size.height))
    }

    private fun along(start: Int, end: Int, size: Int, direction: LayoutDirection = LayoutDirection.Ltr): Int = when {
        align == GiroAlign.Center -> (start + end - size) / 2
        (align == GiroAlign.Start) == (direction == LayoutDirection.Ltr) -> start
        else -> end - size
    }

    /** Só no sentido do lado: no outro, basta empurrar para dentro da janela. */
    private fun fits(position: IntOffset, window: IntSize, size: IntSize): Boolean = when (side) {
        GiroSide.Top, GiroSide.Bottom -> position.y >= 0 && position.y + size.height <= window.height
        GiroSide.Left, GiroSide.Right -> position.x >= 0 && position.x + size.width <= window.width
    }

    private val GiroSide.opposite: GiroSide
        get() = when (this) {
            GiroSide.Top -> GiroSide.Bottom
            GiroSide.Bottom -> GiroSide.Top
            GiroSide.Left -> GiroSide.Right
            GiroSide.Right -> GiroSide.Left
        }
}

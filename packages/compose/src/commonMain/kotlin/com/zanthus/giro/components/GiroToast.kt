package com.zanthus.giro.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.MutableTransitionState
import androidx.compose.animation.core.animate
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsDraggedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.platform.LocalAccessibilityManager
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.dismiss
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroToastSpec
import com.zanthus.giro.tokens.GiroTokens
import kotlinx.coroutines.delay
import kotlin.math.roundToInt

/** O assunto do Toast, que escolhe o ícone e a cor dele. */
public enum class GiroToastType { Info, Success, Alert }

/** Um aviso na tela, para o app fechar antes da hora com o [dismiss]. */
@Stable
public class GiroToast internal constructor(
    internal val title: String,
    internal val type: GiroToastType,
    internal val icon: (@Composable () -> Unit)?,
    internal val durationMillis: Long?,
) {
    internal val visible = MutableTransitionState(false).apply { targetState = true }

    /** Fecha o aviso. */
    public fun dismiss() {
        visible.targetState = false
    }
}

/** A fila de avisos do app. Crie com o [rememberGiroToastState] e mostre com o [GiroToastHost]. */
@Stable
public class GiroToastState {
    internal val toasts = mutableStateListOf<GiroToast>()

    /**
     * Mostra um aviso. Cabem cinco: com mais, o mais antigo sai.
     *
     * @param icon no lugar do ícone do tipo, na cor dele. É decorativo: diga no título o que ele mostra.
     * @param durationMillis quanto tempo fica na tela. Com `null`, fica até alguém fechar.
     */
    public fun show(
        title: String,
        type: GiroToastType = GiroToastType.Info,
        icon: (@Composable () -> Unit)? = null,
        durationMillis: Long? = DURATION_MILLIS,
    ): GiroToast {
        if (toasts.size == MAX_TOASTS) toasts.removeAt(0)
        return GiroToast(title, type, icon, durationMillis).also { toasts += it }
    }
}

/** Uma fila de avisos que dura enquanto a tela existir. */
@Composable
public fun rememberGiroToastState(): GiroToastState = remember { GiroToastState() }

/**
 * Onde os avisos que passam aparecem: embaixo, à esquerda, um sobre o outro.
 *
 * Ponha um só no app, por cima das telas:
 *
 * ```kotlin
 * val avisos = rememberGiroToastState()
 * Box {
 *     Telas(onSave = { avisos.show("Protótipo salvo", GiroToastType.Success) })
 *     GiroToastHost(avisos, Modifier.align(Alignment.BottomStart))
 * }
 * ```
 *
 * Num `Scaffold` do Material, ponha no `snackbarHost`.
 *
 * O aviso some sozinho, mas espera enquanto o mouse ou o foco está nele, e fica mais tempo para quem pediu isso na
 * acessibilidade do Android. Também fecha no botão e arrastando para a esquerda. O leitor de tela lê o título quando ele
 * aparece. Para um aviso que fica na página, use o [GiroCallout].
 */
@Composable
public fun GiroToastHost(state: GiroToastState, modifier: Modifier = Modifier) {
    // Sem aviso, não ocupa lugar: no Scaffold, a altura dele empurra o botão flutuante.
    if (state.toasts.isEmpty()) return
    BoxWithConstraints(modifier.fillMaxWidth()) {
        val padding = when {
            maxWidth <= SMALL_WIDTH.dp -> GiroToastSpec.viewportPaddingSm
            maxWidth <= MEDIUM_WIDTH.dp -> GiroToastSpec.viewportPaddingMd
            else -> GiroToastSpec.viewportPaddingLg
        }
        Column(Modifier.padding(padding), Arrangement.spacedBy(GiroToastSpec.viewportGap)) {
            for (toast in state.toasts) key(toast) { ToastItem(toast, onGone = { state.toasts -= toast }) }
        }
    }
}

@Composable
private fun ToastItem(toast: GiroToast, onGone: () -> Unit) {
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val isDragged by interaction.collectIsDraggedAsState()
    var hasFocus by remember { mutableStateOf(false) }
    val isHeld = isHovered || isDragged || hasFocus
    val accessibility = LocalAccessibilityManager.current

    LaunchedEffect(isHeld) {
        val duration = toast.durationMillis
        if (isHeld || duration == null) return@LaunchedEffect
        delay(accessibility?.calculateRecommendedTimeoutMillis(duration, containsIcons = true, containsText = true, containsControls = true) ?: duration)
        toast.dismiss()
    }
    val isGone = toast.visible.isIdle && !toast.visible.currentState
    LaunchedEffect(isGone) { if (isGone) onGone() }

    AnimatedVisibility(
        visibleState = toast.visible,
        enter = tween<Float>(GiroTokens.motionDurationPage, easing = GiroTokens.motionEasingEnter).let { fade ->
            fadeIn(fade) + slideInVertically(tween(GiroTokens.motionDurationPage, easing = GiroTokens.motionEasingEnter)) { it }
        },
        exit = fadeOut(tween(GiroTokens.motionDurationDisappear, easing = GiroTokens.motionEasingExit)),
    ) {
        ToastBox(toast, interaction, Modifier.onFocusChanged { hasFocus = it.hasFocus })
    }
}

@Composable
private fun ToastBox(toast: GiroToast, interaction: MutableInteractionSource, modifier: Modifier) {
    val spec = GiroToastSpec(GiroTheme.colors)
    val threshold = with(LocalDensity.current) { SWIPE_THRESHOLD.dp.toPx() }
    var x by remember { mutableFloatStateOf(0f) }
    val icon = when (toast.type) {
        GiroToastType.Info -> GiroIcons.Info20Filled
        GiroToastType.Success -> GiroIcons.CheckmarkCircle20Filled
        GiroToastType.Alert -> GiroIcons.Warning20Filled
    }
    val iconColor = when (toast.type) {
        GiroToastType.Info -> spec.iconInfo
        GiroToastType.Success -> spec.iconSuccess
        GiroToastType.Alert -> spec.iconAlert
    }

    Row(
        modifier = modifier
            .offset { IntOffset(x.roundToInt(), 0) }
            .hoverable(interaction)
            .draggable(
                // Só para a esquerda, por onde ele sai.
                state = rememberDraggableState { x = (x + it).coerceAtMost(0f) },
                orientation = Orientation.Horizontal,
                interactionSource = interaction,
                onDragStopped = { if (x < -threshold) toast.dismiss() else animate(x, 0f) { value, _ -> x = value } },
            )
            .semantics { dismiss { toast.dismiss(); true } }
            // Do tamanho do título, entre a menor e a maior largura.
            .widthIn(min = MIN_WIDTH.dp, max = MAX_WIDTH.dp)
            .width(IntrinsicSize.Max)
            .heightIn(min = GiroToastSpec.minHeight)
            .background(spec.background, RoundedCornerShape(GiroToastSpec.radius))
            .padding(horizontal = GiroToastSpec.paddingInline, vertical = GiroToastSpec.paddingBlock),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        CompositionLocalProvider(LocalContentColor provides iconColor) {
            IconSlot(GiroTokens.sizeIconMd, Modifier.clearAndSetSemantics {}) { toast.icon?.invoke() ?: Icon(icon, null) }
        }
        Text(
            text = toast.title,
            color = spec.color,
            style = GiroTheme.typography.bodyLarge.copy(
                fontSize = GiroToastSpec.titleFontSize,
                fontWeight = GiroToastSpec.titleFontWeight,
                lineHeight = GiroToastSpec.titleFontSize * TITLE_LINE_HEIGHT,
            ),
            modifier = Modifier
                .padding(start = GiroToastSpec.iconGap, end = GiroToastSpec.titleGap)
                .weight(1f)
                .semantics { liveRegion = if (toast.type == GiroToastType.Alert) LiveRegionMode.Assertive else LiveRegionMode.Polite },
        )
        CompositionLocalProvider(LocalContentColor provides spec.closeColor) {
            DismissButton(GiroIcons.Dismiss16Filled, GiroTokens.sizeComponentXs, GiroTokens.sizeIconSm, GiroTokens.radiusXs, toast::dismiss)
        }
    }
}

private const val DURATION_MILLIS = 5000L
private const val MAX_TOASTS = 5
private const val SMALL_WIDTH = 360
private const val MEDIUM_WIDTH = 1024
private const val MIN_WIDTH = 329
private const val MAX_WIDTH = 532
private const val SWIPE_THRESHOLD = 50
private const val TITLE_LINE_HEIGHT = 1.3f

package com.zanthus.giro.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.focusable
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsDraggedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.absoluteOffset
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.progressSemantics
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.AbsoluteAlignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.input.pointer.PointerType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.disabled
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.setProgress
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.window.Popup
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroSliderSpec
import com.zanthus.giro.tokens.GiroTokens
import com.zanthus.giro.tokens.GiroTooltipSpec
import kotlin.math.roundToInt

/**
 * Escolhe um valor numa faixa, arrastando ou tocando na trilha.
 *
 * ```kotlin
 * var volume by remember { mutableStateOf(40f) }
 * GiroSlider(
 *     value = volume,
 *     onValueChange = { volume = it },
 *     modifier = Modifier.semantics { contentDescription = "Volume" },
 *     valueRange = 0f..100f,
 *     valueLabel = "${volume.roundToInt()}%",
 * )
 * ```
 *
 * No teclado, as setas andam um passo, Page Up e Page Down andam dez, e Home e End vão às pontas.
 *
 * @param steps quantas paradas há entre as pontas. Com zero, o valor é livre.
 * @param valueLabel o valor por extenso. Aparece num balão durante o ajuste, e o leitor de tela o lê.
 * @param onValueChangeFinished a pessoa terminou o ajuste. É a hora de salvar.
 */
@Composable
public fun GiroSlider(
    value: Float,
    onValueChange: (Float) -> Unit,
    modifier: Modifier = Modifier,
    valueRange: ClosedFloatingPointRange<Float> = 0f..1f,
    steps: Int = 0,
    valueLabel: String? = null,
    enabled: Boolean = true,
    onValueChangeFinished: (() -> Unit)? = null,
) {
    require(steps >= 0) { "GiroSlider: steps não pode ser negativo." }
    require(valueRange.endInclusive > valueRange.start) { "GiroSlider: valueRange precisa de um fim maior que o começo." }

    val spec = GiroSliderSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isDragged by interaction.collectIsDraggedAsState()
    val isHovered by interaction.collectIsHoveredAsState()
    val isFocusVisible = interaction.isFocusVisible()
    val inputMode = LocalInputModeManager.current
    val focus = remember { FocusRequester() }
    val isRtl = LocalLayoutDirection.current == LayoutDirection.Rtl
    val thumbPx = with(LocalDensity.current) { GiroSliderSpec.thumbSize.toPx() }
    var width by remember { mutableFloatStateOf(0f) }
    var dragX by remember { mutableFloatStateOf(0f) }

    // Um objeto novo a cada recomposição: os gestos vivem mais que ela e leem sempre o atual.
    val track = SliderTrack(value, valueRange, steps, isRtl, thumbPx, onValueChange)
    val current by rememberUpdatedState(track)
    val finish by rememberUpdatedState(onValueChangeFinished)

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(GiroSliderSpec.haloSize)
            .onSizeChanged { width = it.width.toFloat() }
            .progressSemantics(value.coerceIn(valueRange), valueRange, steps)
            .semantics {
                if (valueLabel != null) stateDescription = valueLabel
                if (!enabled) disabled()
                setProgress { target ->
                    val moved = enabled && track.moveTo((target - valueRange.start) / track.span)
                    if (moved) onValueChangeFinished?.invoke()
                    moved
                }
            }
            .onKeyEvent { event ->
                if (!enabled) return@onKeyEvent false
                val step = if (steps > 0) 1f / (steps + 1) else FREE_STEP
                val forward = if (isRtl) -step else step
                val fraction = track.fraction
                val target = when (event.key) {
                    Key.DirectionRight -> fraction + forward
                    Key.DirectionLeft -> fraction - forward
                    Key.DirectionUp -> fraction + step
                    Key.DirectionDown -> fraction - step
                    Key.PageUp -> fraction + step * PAGE
                    Key.PageDown -> fraction - step * PAGE
                    Key.MoveHome -> 0f
                    Key.MoveEnd -> 1f
                    else -> return@onKeyEvent false
                }
                if (event.type == KeyEventType.KeyDown) {
                    // Depois de um clique, a seta sozinha não volta a mostrar o foco.
                    inputMode.requestInputMode(InputMode.Keyboard)
                    track.moveTo(target)
                } else {
                    onValueChangeFinished?.invoke()
                }
                true
            }
            .hoverable(interaction, enabled)
            .leavesKeyboardOnTouch()
            .focusRequester(focus)
            .focusable(enabled, interaction)
            .pointerInput(enabled) {
                if (!enabled) return@pointerInput
                // O clique dá o foco, para as setas seguirem dali. O toque não: tiraria o de um campo de texto.
                awaitEachGesture { if (awaitFirstDown(requireUnconsumed = false).type == PointerType.Mouse) focus.requestFocus() }
            }
            .pointerInput(enabled) {
                if (!enabled) return@pointerInput
                detectTapGestures {
                    current.moveToX(it.x, width)
                    finish?.invoke()
                }
            }
            .draggable(
                state = rememberDraggableState { delta ->
                    dragX += delta
                    current.moveToX(dragX, width)
                },
                orientation = Orientation.Horizontal,
                enabled = enabled,
                interactionSource = interaction,
                onDragStarted = {
                    dragX = it.x
                    current.moveToX(it.x, width)
                },
                onDragStopped = { finish?.invoke() },
            ),
    ) {
        val hasHalo = enabled && (isDragged || isHovered || isFocusVisible)
        Canvas(Modifier.fillMaxSize()) {
            val middle = size.height / 2
            val line = GiroSliderSpec.trackHeight.toPx()

            fun at(fraction: Float) = Offset(track.x(fraction, size.width), middle)

            drawLine(if (enabled) spec.trackColor else spec.trackColorDisabled, at(0f), at(1f), line, StrokeCap.Round)
            drawLine(if (enabled) spec.trackColorActive else spec.trackColorActiveDisabled, at(0f), at(track.fraction), line, StrokeCap.Round)
            // Cada parada é um ponto com a metade da altura da trilha.
            if (steps > 0) {
                for (tick in 0..steps + 1) {
                    val position = tick / (steps + 1f)
                    drawCircle(if (enabled && position < track.fraction) spec.tickColorActive else spec.tickColor, line / 2 / 2, at(position))
                }
            }
            if (hasHalo) drawCircle(spec.haloColor, GiroSliderSpec.haloSize.toPx() / 2, at(track.fraction))
            drawCircle(if (enabled) spec.thumbColor else spec.thumbColorDisabled, thumbPx / 2, at(track.fraction))
        }
        if (valueLabel != null && enabled && (isDragged || isFocusVisible)) {
            Box(
                Modifier
                    // A posição já conta a direção da leitura.
                    .align(AbsoluteAlignment.CenterLeft)
                    .absoluteOffset { IntOffset((track.x(track.fraction, width) - thumbPx / 2).roundToInt(), 0) }
                    .size(GiroSliderSpec.thumbSize),
            ) {
                Popup(rememberPopupPosition(GiroSide.Top, GiroAlign.Center, GiroTokens.spaceGapSm)) { ValueBubble(valueLabel, spec) }
            }
        }
    }
}

/** A conta entre o valor, a fração da faixa e a posição na trilha, em pixels. */
private class SliderTrack(
    private val value: Float,
    private val range: ClosedFloatingPointRange<Float>,
    private val steps: Int,
    private val isRtl: Boolean,
    private val thumb: Float,
    private val onValueChange: (Float) -> Unit,
) {
    val span: Float = range.endInclusive - range.start
    val fraction: Float = ((value - range.start) / span).coerceIn(0f, 1f)

    // A bolinha não sai do componente nas pontas: a trilha começa e acaba no meio dela.
    private fun length(width: Float) = (width - thumb).coerceAtLeast(1f)

    /** O ponto da fração num slider com a largura [width], contando a direção da leitura. */
    fun x(fraction: Float, width: Float): Float = thumb / 2 + (if (isRtl) 1f - fraction else fraction) * length(width)

    /** Muda para a parada mais próxima da fração. Devolve se mudou. */
    fun moveTo(target: Float): Boolean {
        val parts = steps + 1
        val inside = target.coerceIn(0f, 1f)
        val snapped = if (steps == 0) inside else (inside * parts).roundToInt() / parts.toFloat()
        val next = (range.start + snapped * span).coerceIn(range)
        if (next != value) onValueChange(next)
        return next != value
    }

    fun moveToX(x: Float, width: Float) {
        val fraction = (x - thumb / 2) / length(width)
        moveTo(if (isRtl) 1f - fraction else fraction)
    }
}

@Composable
private fun ValueBubble(text: String, spec: GiroSliderSpec) = Text(
    text = text,
    color = spec.valueIndicatorColor,
    style = GiroTheme.typography.bodyMedium.copy(fontSize = GiroSliderSpec.valueIndicatorFontSize),
    modifier = Modifier
        .background(spec.valueIndicatorBackground, RoundedCornerShape(GiroTooltipSpec.radius))
        .padding(horizontal = GiroTokens.spaceInsetSm, vertical = GiroTokens.spaceInset2xs)
        // O leitor de tela já recebe o valor no próprio slider.
        .clearAndSetSemantics {},
)

// O passo do teclado num valor livre, 1% da faixa, e quantos passos anda o Page Up. São os do Material.
private const val FREE_STEP = 0.01f
private const val PAGE = 10

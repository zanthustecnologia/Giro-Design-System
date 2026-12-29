package com.zanthus.giro.components

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.waitForUpOrCancellation
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onPreviewKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.PointerEventTimeoutCancellationException
import androidx.compose.ui.input.pointer.PointerType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Popup
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens
import com.zanthus.giro.tokens.GiroTooltipSpec
import kotlinx.coroutines.delay

/**
 * Uma dica curta sobre um elemento da tela.
 *
 * ```kotlin
 * GiroTooltip("Exclui o arquivo para sempre") {
 *     GiroButton("Excluir", onClick = ::excluir)
 * }
 * ```
 *
 * Abre com o mouse parado em cima, com o foco do teclado e, no toque, ao segurar. Esc a fecha.
 *
 * É um complemento: o que a pessoa precisa saber para usar a tela fica visível, e o nome de um botão só
 * com ícone é dele mesmo (o `text` do [GiroButton]).
 *
 * @param enabled desligado, a dica não abre, e o [content] continua no lugar.
 * @param side o lado em que aparece. Sem espaço, vai para o oposto.
 * @param maxWidth a largura máxima. O texto que não cabe quebra a linha.
 */
@Composable
public fun GiroTooltip(
    text: String,
    modifier: Modifier = Modifier,
    side: GiroSide = GiroSide.Bottom,
    align: GiroAlign = GiroAlign.Start,
    maxWidth: Dp = Dp.Unspecified,
    enabled: Boolean = true,
    content: @Composable () -> Unit,
) {
    val anchor = remember { MutableInteractionSource() }
    val bubble = remember { MutableInteractionSource() }
    val isAnchorHovered by anchor.collectIsHoveredAsState()
    val isBubbleHovered by bubble.collectIsHoveredAsState()
    val isKeyboard = LocalInputModeManager.current.inputMode == InputMode.Keyboard
    var hasFocus by remember { mutableStateOf(false) }
    var isOpen by remember { mutableStateOf(false) }
    var isHeld by remember { mutableStateOf(false) }

    // Dá para levar o mouse até a dica, para ler com calma: ela espera um pouco antes de fechar.
    val isHovered = isAnchorHovered || isBubbleHovered
    LaunchedEffect(isHovered) {
        if (isHovered && !isOpen) {
            delay(OPEN_DELAY)
            isOpen = true
        } else if (!isHovered && isOpen && !isHeld) {
            delay(CLOSE_DELAY)
            isOpen = false
        }
    }
    val isFocused = hasFocus && isKeyboard
    LaunchedEffect(isFocused) { isOpen = isFocused }
    // Desligada aberta, ela não volta sozinha quando religar.
    LaunchedEffect(enabled) { if (!enabled) isOpen = false }
    LaunchedEffect(isHeld) {
        if (!isHeld) return@LaunchedEffect
        delay(READING_TIME)
        isHeld = false
        isOpen = false
    }

    Box(
        modifier
            .leavesKeyboardOnTouch()
            .hoverable(anchor, enabled)
            .onFocusChanged { hasFocus = it.hasFocus }
            .onPreviewKeyEvent { event ->
                val closes = isOpen && enabled && event.key == Key.Escape && event.type == KeyEventType.KeyDown
                if (closes) isOpen = false
                closes
            }
            .pointerInput(enabled) {
                if (!enabled) return@pointerInput
                awaitEachGesture {
                    // Antes do conteúdo, para saber que ele foi segurado sem tirar o clique dele.
                    val down = awaitFirstDown(requireUnconsumed = false, pass = PointerEventPass.Initial)
                    if (down.type == PointerType.Mouse) {
                        isOpen = false
                        return@awaitEachGesture
                    }
                    try {
                        withTimeout(viewConfiguration.longPressTimeoutMillis) { waitForUpOrCancellation(PointerEventPass.Initial) }
                    } catch (_: PointerEventTimeoutCancellationException) {
                        isOpen = true
                        isHeld = true
                        // Segurar abriu a dica: soltar não conta como clique.
                        do {
                            val event = awaitPointerEvent(PointerEventPass.Initial)
                            event.changes.forEach { it.consume() }
                        } while (event.changes.any { it.pressed })
                    }
                }
            },
    ) {
        content()
        if (isOpen && enabled) {
            Popup(rememberPopupPosition(side, align, GAP.dp), onDismissRequest = { isOpen = false }) {
                Bubble(text, Modifier.hoverable(bubble).widthIn(max = maxWidth))
            }
        }
    }
}

@Composable
private fun Bubble(text: String, modifier: Modifier) {
    val spec = GiroTooltipSpec(GiroTheme.colors)
    val alpha = remember { Animatable(0f) }
    LaunchedEffect(Unit) { alpha.animateTo(1f, tween(GiroTokens.motionDurationAppear, easing = GiroTokens.motionEasingEnter)) }
    Text(
        text = text,
        color = spec.color,
        style = GiroTheme.typography.bodyMedium.copy(fontSize = GiroTooltipSpec.fontSize),
        modifier = modifier
            .graphicsLayer { this.alpha = alpha.value }
            .background(spec.background, RoundedCornerShape(GiroTooltipSpec.radius))
            .semantics { liveRegion = LiveRegionMode.Polite }
            .padding(horizontal = GiroTooltipSpec.paddingInline, vertical = GiroTooltipSpec.paddingBlock),
    )
}

// A folga e a espera são as do React; o tempo de leitura, o do Material. Não há token para eles.
private const val GAP = 10
private const val OPEN_DELAY = 700L
private const val CLOSE_DELAY = 300L
private const val READING_TIME = 1500L

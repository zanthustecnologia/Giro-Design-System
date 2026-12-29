package com.zanthus.giro.components

import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.PointerType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.unit.Dp

/** O valor do estado atual, na ordem do CSS: desabilitado, pressionado, hover e normal. */
@Composable
internal fun <T> InteractionSource.pick(enabled: Boolean, normal: T, hover: T, pressed: T, disabled: T): T {
    val isPressed by collectIsPressedAsState()
    val isHovered by collectIsHoveredAsState()
    return when {
        !enabled -> disabled
        isPressed -> pressed
        isHovered -> hover
        else -> normal
    }
}

/** O foco que se mostra: só o do teclado, como o `:focus-visible` do CSS. */
@Composable
internal fun InteractionSource.isFocusVisible(): Boolean {
    val isFocused by collectIsFocusedAsState()
    return isFocused && LocalInputModeManager.current.inputMode == InputMode.Keyboard
}

/**
 * No toque, tira o Compose do modo teclado, como o Android faz sozinho. Sem isto, no desktop e na web o
 * componente tocado mostraria o foco do teclado.
 */
@Composable
internal fun Modifier.leavesKeyboardOnTouch(): Modifier {
    val manager = LocalInputModeManager.current
    return pointerInput(manager) {
        awaitEachGesture {
            // Antes do componente, que pede o foco ao receber o toque.
            val down = awaitFirstDown(requireUnconsumed = false, pass = PointerEventPass.Initial)
            if (down.type != PointerType.Mouse) manager.requestInputMode(InputMode.Touch)
        }
    }
}

/** O fundo redondo em volta da caixa do Checkbox e do Radio: aparece no hover, no toque e no foco do teclado. */
@Composable
internal fun InteractionSource.halo(enabled: Boolean, hover: Color, pressed: Color): Color =
    if (enabled && isFocusVisible()) pressed else pick(enabled, Color.Transparent, hover, pressed, Color.Transparent)

/** Um traço por fora do componente (o `outline` com `outline-offset` do CSS), como o anel de foco. */
internal fun Modifier.outline(visible: Boolean, color: Color, width: Dp, offset: Dp, radius: Dp): Modifier =
    if (!visible) this else drawWithContent {
        drawContent()
        // O traço é centrado na linha: ela fica no afastamento mais metade da largura.
        val out = (offset + width / 2).toPx()
        drawRoundRect(
            color = color,
            topLeft = Offset(-out, -out),
            size = Size(size.width + 2 * out, size.height + 2 * out),
            cornerRadius = CornerRadius(radius.toPx().coerceAtMost(size.minDimension / 2) + out),
            style = Stroke(width.toPx()),
        )
    }

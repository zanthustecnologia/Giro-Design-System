package com.zanthus.giro.components

import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.InputModeManager
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection

/** As setas do teclado num grupo: levam o foco ao vizinho habilitado, dando a volta no fim. */
internal class ArrowKeys(
    private val inputMode: InputModeManager,
    private val requesters: List<FocusRequester>,
    private val forward: Set<Key>,
    private val back: Set<Key>,
    private val canFocus: (Int) -> Boolean,
    private val onMove: (Int) -> Unit,
) {
    fun item(index: Int): Modifier = Modifier.focusRequester(requesters[index]).onKeyEvent { event ->
        val step = when (event.key) {
            in forward -> 1
            in back -> -1
            else -> return@onKeyEvent false
        }
        if (event.type == KeyEventType.KeyDown) move(index, step)
        true
    }

    private fun move(from: Int, step: Int) {
        val next = (1..requesters.size).map { (from + it * step).mod(requesters.size) }.firstOrNull(canFocus) ?: return
        // Depois de um clique, a seta sozinha não volta a mostrar o foco.
        inputMode.requestInputMode(InputMode.Keyboard)
        requesters[next].requestFocus()
        onMove(next)
    }
}

/**
 * @param vertical atende também as setas para cima e para baixo. Num grupo deitado, elas ficam para rolar a página.
 * @param onMove o que mais acontece com o item que recebeu o foco, como escolhê-lo.
 */
@Composable
internal fun rememberArrowKeys(count: Int, vertical: Boolean, canFocus: (Int) -> Boolean = { true }, onMove: (Int) -> Unit = {}): ArrowKeys {
    val isLtr = LocalLayoutDirection.current == LayoutDirection.Ltr
    val forward = setOfNotNull(if (isLtr) Key.DirectionRight else Key.DirectionLeft, Key.DirectionDown.takeIf { vertical })
    val back = setOfNotNull(if (isLtr) Key.DirectionLeft else Key.DirectionRight, Key.DirectionUp.takeIf { vertical })
    return ArrowKeys(LocalInputModeManager.current, remember(count) { List(count) { FocusRequester() } }, forward, back, canFocus, onMove)
}

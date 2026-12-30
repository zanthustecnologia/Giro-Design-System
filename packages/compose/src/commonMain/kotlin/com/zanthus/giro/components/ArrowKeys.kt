package com.zanthus.giro.components

import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusDirection
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.InputModeManager
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection

/** As setas do teclado num grupo: levam o foco ao vizinho habilitado, dando a volta no fim. */
internal class ArrowKeys(
    private val inputMode: InputModeManager,
    private val requesters: List<FocusRequester>,
    private val steps: Map<Key, Int>,
    private val canFocus: (Int) -> Boolean,
    private val onMove: (Int) -> Unit,
) {
    fun item(index: Int): Modifier = Modifier.focusRequester(requesters[index]).onKeyEvent { event ->
        val step = steps[event.key] ?: return@onKeyEvent false
        if (event.type == KeyEventType.KeyDown) move(index, step)
        true
    }

    /** Leva o foco ao primeiro item habilitado, sem escolhê-lo. */
    fun focusFirst() {
        requesters.indices.firstOrNull(canFocus)?.let { requesters[it].requestFocus() }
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
 * @param columns quantos itens há em cada linha de uma grade: é o quanto andam as setas para cima e para baixo.
 * @param onMove o que mais acontece com o item que recebeu o foco, como escolhê-lo.
 */
@Composable
internal fun rememberArrowKeys(
    count: Int,
    vertical: Boolean,
    columns: Int = 1,
    canFocus: (Int) -> Boolean = { true },
    onMove: (Int) -> Unit = {},
): ArrowKeys {
    val isLtr = LocalLayoutDirection.current == LayoutDirection.Ltr
    val steps = buildMap {
        put(if (isLtr) Key.DirectionRight else Key.DirectionLeft, 1)
        put(if (isLtr) Key.DirectionLeft else Key.DirectionRight, -1)
        if (vertical) {
            put(Key.DirectionDown, columns)
            put(Key.DirectionUp, -columns)
        }
    }
    return ArrowKeys(LocalInputModeManager.current, remember(count) { List(count) { FocusRequester() } }, steps, canFocus, onMove)
}

/** As setas para cima e para baixo numa lista longa, que só monta o que está à vista: levam o foco ao vizinho. */
@Composable
internal fun Modifier.arrowsMoveFocus(): Modifier {
    val focus = LocalFocusManager.current
    val inputMode = LocalInputModeManager.current
    return onKeyEvent { event ->
        val direction = when (event.key) {
            Key.DirectionDown -> FocusDirection.Down
            Key.DirectionUp -> FocusDirection.Up
            else -> return@onKeyEvent false
        }
        if (event.type == KeyEventType.KeyDown) {
            // Depois de um clique, a seta sozinha não volta a mostrar o foco.
            inputMode.requestInputMode(InputMode.Keyboard)
            focus.moveFocus(direction)
        }
        true
    }
}

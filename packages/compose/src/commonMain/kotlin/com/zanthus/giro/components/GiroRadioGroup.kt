package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroRadioSpec

/** Uma opção do [GiroRadioGroup]. */
public class GiroRadioItem<out T>(public val value: T, public val label: String, public val enabled: Boolean = true)

/** A direção em que as opções se alinham. */
public enum class GiroOrientation { Vertical, Horizontal }

/**
 * Um grupo de opções em que só uma fica escolhida.
 *
 * ```kotlin
 * var plano by remember { mutableStateOf("mensal") }
 * GiroRadioGroup(
 *     items = listOf(GiroRadioItem("mensal", "Mensal"), GiroRadioItem("anual", "Anual")),
 *     selected = plano,
 *     onSelect = { plano = it },
 *     modifier = Modifier.semantics { contentDescription = "Plano" },
 * )
 * ```
 *
 * No teclado, as setas passam para a opção vizinha e já a escolhem.
 *
 * @param selected o valor escolhido. `null` começa sem escolha.
 * @param orientation lado a lado, as opções que não cabem descem de linha.
 */
@Composable
public fun <T> GiroRadioGroup(
    items: List<GiroRadioItem<T>>,
    selected: T?,
    onSelect: (T) -> Unit,
    modifier: Modifier = Modifier,
    orientation: GiroOrientation = GiroOrientation.Vertical,
) {
    val inputMode = LocalInputModeManager.current
    val requesters = remember(items.size) { items.map { FocusRequester() } }

    /** A próxima opção habilitada na direção de [step], dando a volta no fim. */
    fun move(from: Int, step: Int) {
        val next = (1..items.size).map { (from + it * step).mod(items.size) }.firstOrNull { items[it].enabled } ?: return
        // Depois de um clique, a seta sozinha não volta a mostrar o foco.
        inputMode.requestInputMode(InputMode.Keyboard)
        requesters[next].requestFocus()
        if (items[next].value != selected) onSelect(items[next].value)
    }

    val options: @Composable () -> Unit = {
        items.forEachIndexed { index, item ->
            Radio(
                item = item,
                isSelected = item.value == selected,
                onClick = { onSelect(item.value) },
                modifier = Modifier.focusRequester(requesters[index]).onKeyEvent { event ->
                    val step = when (event.key) {
                        Key.DirectionDown, Key.DirectionRight -> 1
                        Key.DirectionUp, Key.DirectionLeft -> -1
                        else -> return@onKeyEvent false
                    }
                    if (event.type == KeyEventType.KeyDown) move(index, step)
                    true
                },
            )
        }
    }
    val gap = Arrangement.spacedBy(GiroRadioSpec.gap)
    when (orientation) {
        GiroOrientation.Vertical -> Column(modifier.selectableGroup(), gap) { options() }
        GiroOrientation.Horizontal -> FlowRow(modifier.selectableGroup(), gap, gap) { options() }
    }
}

@Composable
private fun Radio(item: GiroRadioItem<*>, isSelected: Boolean, onClick: () -> Unit, modifier: Modifier) {
    val spec = GiroRadioSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val enabled = item.enabled
    val halo = interaction.halo(enabled, spec.wrapperBackgroundHover, spec.wrapperBackgroundPressed)
    val border = when {
        !enabled -> spec.borderDisabled
        isSelected -> spec.borderChecked
        else -> spec.borderDefault
    }
    val style = GiroTheme.typography.bodyLarge.copy(fontSize = GiroRadioSpec.labelFontSize, fontWeight = GiroRadioSpec.labelFontWeight)

    Row(
        modifier = modifier.leavesKeyboardOnTouch().selectable(isSelected, interaction, indication = null, enabled = enabled, role = Role.RadioButton, onClick = onClick),
        horizontalArrangement = Arrangement.spacedBy(GiroRadioSpec.labelGap),
    ) {
        Box(
            modifier = Modifier.size(GiroRadioSpec.wrapperSize).background(halo, RoundedCornerShape(GiroRadioSpec.wrapperRadius)),
            contentAlignment = Alignment.Center,
        ) {
            Box(
                modifier = Modifier.size(CIRCLE.dp).border(GiroRadioSpec.borderWidth, border, RoundedCornerShape(GiroRadioSpec.radius)),
                contentAlignment = Alignment.Center,
            ) {
                if (isSelected) {
                    val fill = if (enabled) spec.indicatorBackgroundDefault else spec.indicatorBackgroundDisabled
                    Box(Modifier.size(INDICATOR.dp).background(fill, RoundedCornerShape(GiroRadioSpec.indicatorRadius)))
                }
            }
        }
        Text(
            text = item.label,
            color = if (enabled) spec.labelColorDefault else spec.labelColorDisabled,
            style = style,
            // Com várias linhas, o círculo fica no meio da primeira.
            modifier = Modifier.padding(vertical = (GiroRadioSpec.wrapperSize - style.lineHeight.value.dp) / 2),
        )
    }
}

// As medidas são as do React. Não há token para elas.
private const val CIRCLE = 20
private const val INDICATOR = 10

package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.triStateToggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroCheckboxSpec

/**
 * A caixa de seleção do Giro, com o rótulo ao lado. Tocar no rótulo também marca.
 *
 * ```kotlin
 * var aceito by remember { mutableStateOf(false) }
 * GiroCheckbox(checked = aceito, onCheckedChange = { aceito = it }, label = "Aceito os termos")
 * ```
 *
 * @param label o texto ao lado. Sem ele, dê um nome à caixa com `Modifier.semantics { contentDescription = … }`.
 * @param indeterminate parte dos itens marcada, no "selecionar todos". O toque marca todos.
 */
@Composable
public fun GiroCheckbox(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    indeterminate: Boolean = false,
    enabled: Boolean = true,
) {
    val spec = GiroCheckboxSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val state = if (indeterminate) ToggleableState.Indeterminate else ToggleableState(checked)
    val halo = interaction.halo(enabled, spec.wrapperBackgroundHover, spec.wrapperBackgroundPressed)

    Row(
        modifier = modifier.leavesKeyboardOnTouch().triStateToggleable(state, interaction, indication = null, enabled = enabled, role = Role.Checkbox) {
            onCheckedChange(indeterminate || !checked)
        },
        horizontalArrangement = Arrangement.spacedBy(GiroCheckboxSpec.gap),
    ) {
        CheckboxBox(state, enabled, halo)
        if (label != null) {
            Text(
                text = label,
                color = if (enabled) spec.labelColorDefault else spec.labelColorDisabled,
                style = GiroTheme.typography.bodyLarge.copy(
                    fontSize = GiroCheckboxSpec.labelFontSize,
                    lineHeight = GiroCheckboxSpec.labelLineHeight,
                    fontWeight = GiroCheckboxSpec.labelFontWeight,
                ),
                // Com várias linhas, a caixa fica no meio da primeira.
                modifier = Modifier.padding(vertical = (GiroCheckboxSpec.wrapperSize - GiroCheckboxSpec.labelLineHeight.value.dp) / 2),
            )
        }
    }
}

/** O desenho da caixa, sem o toque: num item de lista, quem responde é a linha inteira. */
@Composable
internal fun CheckboxBox(state: ToggleableState, enabled: Boolean, halo: Color) {
    val spec = GiroCheckboxSpec(GiroTheme.colors)
    val isMarked = state != ToggleableState.Off

    Box(
        modifier = Modifier.size(GiroCheckboxSpec.wrapperSize).background(halo, RoundedCornerShape(GiroCheckboxSpec.wrapperRadius)),
        contentAlignment = Alignment.Center,
    ) {
        val shape = RoundedCornerShape(GiroCheckboxSpec.radius)
        val fill = if (enabled) spec.backgroundChecked else spec.backgroundDisabled
        val border = when {
            !enabled -> spec.borderDisabled
            isMarked -> spec.borderChecked
            else -> spec.borderDefault
        }
        Box(
            modifier = Modifier
                .size(BOX_SIZE.dp)
                .background(if (isMarked) fill else Color.Transparent, shape)
                .border(GiroCheckboxSpec.borderWidth, border, shape),
            contentAlignment = Alignment.Center,
        ) {
            if (isMarked) {
                Icon(
                    imageVector = if (state == ToggleableState.Indeterminate) GiroIcons.Subtract12Filled else GiroIcons.Checkmark12Filled,
                    contentDescription = null,
                    tint = spec.iconColor,
                    modifier = Modifier.size(GiroCheckboxSpec.iconSize),
                )
            }
        }
    }
}

/** O lado da caixa: 18 no React e no Material. Não há token para ele. */
private const val BOX_SIZE = 18

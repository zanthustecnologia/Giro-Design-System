package com.zanthus.giro.components

import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroSwitchSpec
import com.zanthus.giro.tokens.GiroTokens

/**
 * A chave do Giro: liga e desliga algo que vale na hora, sem um botão de salvar.
 *
 * ```kotlin
 * GiroSwitch(
 *     checked = avisos,
 *     onCheckedChange = { avisos = it },
 *     modifier = Modifier.semantics { contentDescription = "Avisos" },
 * )
 * ```
 *
 * Não tem rótulo próprio: dê um nome a ela para o leitor de tela, como no exemplo.
 */
@Composable
public fun GiroSwitch(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
) {
    val interaction = remember { MutableInteractionSource() }

    SwitchTrack(
        checked = checked,
        enabled = enabled,
        interaction = interaction,
        modifier = modifier
            .leavesKeyboardOnTouch()
            .toggleable(checked, interaction, indication = null, enabled = enabled, role = Role.Switch, onValueChange = onCheckedChange),
    )
}

/** O desenho da chave, sem o toque: num item de lista, quem responde é a linha inteira. */
@Composable
internal fun SwitchTrack(checked: Boolean, enabled: Boolean, interaction: InteractionSource, modifier: Modifier = Modifier) {
    val spec = GiroSwitchSpec(GiroTheme.colors)
    val isFocusVisible = enabled && interaction.isFocusVisible()
    val track = if (checked) {
        interaction.pick(enabled, spec.backgroundChecked, spec.backgroundCheckedHover, spec.backgroundCheckedHover, spec.backgroundCheckedDisabled)
    } else {
        interaction.pick(enabled, spec.backgroundDefault, spec.backgroundHover, spec.backgroundHover, spec.backgroundDisabled)
    }
    val thumb = (if (checked) THUMB_CHECKED else THUMB).dp
    val move = tween<Dp>(GiroTokens.motionDurationInteract, easing = GiroTokens.motionEasingEnter)
    val thumbSize by animateDpAsState(thumb, move)
    val thumbOffset by animateDpAsState(if (checked) WIDTH.dp - GiroSwitchSpec.padding * 2 - thumb else 0.dp, move)

    Box(
        modifier = modifier
            .size(WIDTH.dp, HEIGHT.dp)
            .outline(
                visible = isFocusVisible || !checked,
                color = if (isFocusVisible) spec.focusOutlineColor else spec.border,
                width = if (isFocusVisible) GiroSwitchSpec.focusOutlineWidth else GiroSwitchSpec.borderWidth,
                offset = 0.dp,
                shape = RoundedCornerShape(GiroSwitchSpec.radius),
            )
            .background(track, RoundedCornerShape(GiroSwitchSpec.radius))
            .padding(GiroSwitchSpec.padding),
        contentAlignment = Alignment.CenterStart,
    ) {
        Box(
            Modifier
                .offset { IntOffset(thumbOffset.roundToPx(), 0) }
                .size(thumbSize)
                .background(if (checked) spec.thumbBackgroundChecked else spec.thumbBackgroundDefault, RoundedCornerShape(GiroSwitchSpec.thumbRadius)),
        )
    }
}

// As medidas são as do React. Não há token para elas.
private const val WIDTH = 54
private const val HEIGHT = 34
private const val THUMB = 22
private const val THUMB_CHECKED = 26

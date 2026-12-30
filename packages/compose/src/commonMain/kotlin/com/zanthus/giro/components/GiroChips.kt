package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_remove
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroChipsSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/** O sentido do [GiroChips], dado pela cor do fundo. */
public enum class GiroChipsVariant { Neutral, Brand, Success, Alert }

/**
 * Uma etiqueta curta: mostra um estado, liga um filtro ou guarda um valor que se pode remover.
 *
 * ```kotlin
 * GiroChips("Publicado", variant = GiroChipsVariant.Success)
 *
 * // Um filtro
 * GiroChips("Só ícones", selected = ligado, onClick = { ligado = !ligado })
 *
 * // Um valor escolhido
 * GiroChips("Tipografia", onRemove = { valores -= "Tipografia" })
 * ```
 *
 * Para vários, use uma `FlowRow` com `Arrangement.spacedBy(GiroTokens.spaceGapSm)`.
 *
 * @param icon um `Icon` sem descrição, antes do texto. O chip dá o tamanho e a cor.
 * @param selected para um chip de escolha: `true` mostra o fundo da marca e o sinal de marcado, no lugar do [icon].
 * @param onClick a ação do toque. Sem ela, o chip só informa.
 * @param onRemove mostra o botão de remover, depois do texto.
 */
@Composable
public fun GiroChips(
    text: String,
    modifier: Modifier = Modifier,
    variant: GiroChipsVariant = GiroChipsVariant.Neutral,
    icon: (@Composable () -> Unit)? = null,
    selected: Boolean? = null,
    enabled: Boolean = true,
    onClick: (() -> Unit)? = null,
    onRemove: (() -> Unit)? = null,
) {
    val colors = GiroTheme.colors
    val spec = GiroChipsSpec(colors)
    val shape = RoundedCornerShape(GiroChipsSpec.radius)
    val interaction = remember { MutableInteractionSource() }
    val background = when {
        !enabled -> spec.backgroundDisabled
        selected == true || variant == GiroChipsVariant.Brand -> spec.backgroundBrand
        variant == GiroChipsVariant.Success -> spec.backgroundSuccess
        variant == GiroChipsVariant.Alert -> spec.backgroundAlert
        else -> spec.backgroundDefault
    }
    val leading: (@Composable () -> Unit)? = if (selected == true) ({ Icon(GiroIcons.Checkmark16Regular, null) }) else icon

    CompositionLocalProvider(LocalContentColor provides if (enabled) spec.colorDefault else spec.colorDisabled) {
        Row(
            modifier = modifier
                // O chip não tem token de foco: o anel é o dos outros componentes.
                .outline(interaction.isFocusVisible(), colors.borderDefault, GiroTokens.borderWidthStrong, 0.dp, shape)
                .background(background, shape)
                .then(if (onClick == null) Modifier else Modifier.leavesKeyboardOnTouch().tappable(selected, interaction, enabled, onClick)),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (leading != null) IconSlot(GiroChipsSpec.iconSize, Modifier.padding(horizontal = GiroChipsSpec.iconPaddingInline), leading)
            Text(
                text = text,
                style = GiroTheme.typography.labelLarge.copy(
                    fontSize = GiroChipsSpec.fontSize,
                    fontWeight = GiroChipsSpec.fontWeight,
                    lineHeight = TextUnit.Unspecified,
                ),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                modifier = Modifier.weight(1f, fill = false).padding(
                    start = if (leading == null) GiroChipsSpec.paddingInline else 0.dp,
                    end = if (onRemove == null) GiroChipsSpec.paddingInline else 0.dp,
                    top = GiroChipsSpec.paddingBlock,
                    bottom = GiroChipsSpec.paddingBlock,
                ),
            )
            if (onRemove != null) RemoveButton(text, enabled, onRemove)
        }
    }
}

/** Um alvo próprio dentro do chip: tem foco e nome só dele. A área de toque vai até a borda. */
@Composable
private fun RemoveButton(text: String, enabled: Boolean, onClick: () -> Unit) {
    val interaction = remember { MutableInteractionSource() }
    val name = stringResource(Res.string.giro_remove, text)

    IconSlot(
        size = GiroChipsSpec.iconSize + GiroChipsSpec.iconPaddingInline * 2,
        modifier = Modifier
            // Por dentro, para não cobrir o texto, e na cor dele, para aparecer sobre qualquer fundo do chip.
            .outline(interaction.isFocusVisible(), LocalContentColor.current, GiroTokens.borderWidthFocus, -GiroTokens.borderWidthFocus, RoundedCornerShape(GiroChipsSpec.radius))
            .leavesKeyboardOnTouch()
            .clickable(interaction, indication = null, enabled = enabled, role = Role.Button, onClick = onClick),
    ) {
        Icon(GiroIcons.DismissCircle16Regular, name, Modifier.padding(GiroChipsSpec.iconPaddingInline))
    }
}

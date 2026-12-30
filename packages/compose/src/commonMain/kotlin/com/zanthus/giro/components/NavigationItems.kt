package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens

/**
 * Um destino da navegação do app. A [GiroNavigationBar], o [GiroNavigationRail] e o [GiroNavigationDrawer]
 * recebem os mesmos: dá para trocar um pelo outro conforme a largura da janela.
 *
 * ```kotlin
 * GiroNavigationItem("Início", icon = { Icon(casa, null) }, selectedIcon = { Icon(casaCheia, null) })
 * ```
 *
 * @param label o nome, sempre à vista: o destino não depende só do ícone.
 * @param icon um `Icon` sem descrição. Para avisar de algo novo, ponha-o num [GiroBadge] com `count = 0`, o ponto: um
 * número cobriria o ícone.
 * @param selectedIcon o ícone do destino escolhido, em geral a versão cheia do [icon].
 */
public class GiroNavigationItem(
    public val label: String,
    public val icon: @Composable () -> Unit,
    public val selectedIcon: @Composable () -> Unit = icon,
    public val enabled: Boolean = true,
)

/** As cores de um destino, dos tokens de quem o mostra. */
internal class NavigationColors(
    val indicator: Color,
    val icon: Color,
    val iconSelected: Color,
    val iconDisabled: Color,
    val label: Color,
    val labelSelected: Color,
    val labelDisabled: Color,
) {
    fun icon(isSelected: Boolean, enabled: Boolean): Color = if (!enabled) iconDisabled else if (isSelected) iconSelected else icon

    fun label(isSelected: Boolean, enabled: Boolean): Color = if (!enabled) labelDisabled else if (isSelected) labelSelected else label
}

/** O toque num destino, para o leitor de tela uma aba escolhida ou não. */
@Composable
internal fun Modifier.destination(item: GiroNavigationItem, isSelected: Boolean, interaction: MutableInteractionSource, onClick: () -> Unit): Modifier =
    leavesKeyboardOnTouch().selectable(isSelected, interaction, indication = null, enabled = item.enabled, role = Role.Tab, onClick = onClick)

/** O fundo do destino: o indicador do escolhido, o hover e o anel de foco. */
@Composable
internal fun Modifier.indicator(interaction: InteractionSource, isSelected: Boolean, enabled: Boolean, color: Color, radius: Dp): Modifier {
    val shape = RoundedCornerShape(radius)
    val colors = GiroTheme.colors
    val background = if (isSelected) color else interaction.pick(enabled, Color.Transparent, colors.surfaceSunken, colors.surfacePressed, Color.Transparent)
    return outline(interaction.isFocusVisible(), colors.focusRingDefault, GiroTokens.borderWidthFocus, GiroTokens.borderWidthMedium, shape).background(background, shape)
}

@Composable
internal fun NavigationIcon(item: GiroNavigationItem, isSelected: Boolean, size: Dp, colors: NavigationColors) {
    CompositionLocalProvider(LocalContentColor provides colors.icon(isSelected, item.enabled)) {
        IconSlot(size, icon = if (isSelected) item.selectedIcon else item.icon)
    }
}

/** O destino em pé, com o nome embaixo do ícone: o da barra e o da coluna. */
@Composable
internal fun StackedDestination(
    item: GiroNavigationItem,
    isSelected: Boolean,
    onClick: () -> Unit,
    colors: NavigationColors,
    radius: Dp,
    iconSize: Dp,
    iconPadding: Dp,
    labelStyle: TextStyle,
    modifier: Modifier = Modifier,
) {
    val interaction = remember { MutableInteractionSource() }

    Column(
        modifier = modifier.destination(item, isSelected, interaction, onClick),
        verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStack2xs, Alignment.CenterVertically),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(Modifier.indicator(interaction, isSelected, item.enabled, colors.indicator, radius).padding(horizontal = iconPadding, vertical = GiroTokens.spaceInset2xs)) {
            NavigationIcon(item, isSelected, iconSize, colors)
        }
        Text(
            text = item.label,
            color = colors.label(isSelected, item.enabled),
            style = labelStyle,
            textAlign = TextAlign.Center,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
    }
}

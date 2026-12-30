package com.zanthus.giro.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.collapse
import androidx.compose.ui.semantics.expand
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroListItemSpec
import com.zanthus.giro.tokens.GiroTokens

/** O controle de um [GiroListItem] que liga e desliga. */
public enum class GiroListItemControl {
    /** A caixa, antes do texto: para marcar itens. */
    Checkbox,

    /** A chave, depois do texto: para algo que vale na hora. */
    Switch,
}

/**
 * Uma linha de lista, com um ícone e uma segunda linha opcionais.
 *
 * ```kotlin
 * Column(verticalArrangement = Arrangement.spacedBy(GiroListItemSpec.spacing)) {
 *     GiroListItem("Cores", subtext = "Papéis e paleta", icon = { Icon(pasta, null) }, onClick = ::abrirCores)
 *     GiroListItem("Tipografia", onClick = ::abrirTipografia)
 * }
 * ```
 *
 * @param icon um `Icon` sem descrição, antes do texto. O item dá a cor.
 * @param trailing o que fica no fim da linha, como um [GiroBadge].
 * @param selected numa lista de escolha, se este é o item escolhido. Só o leitor de tela diz: para mostrar na
 * tela, use o [trailing].
 * @param onClick a ação do toque, na linha inteira. Sem ela, a linha só informa.
 */
@Composable
public fun GiroListItem(
    text: String,
    modifier: Modifier = Modifier,
    subtext: String? = null,
    icon: (@Composable () -> Unit)? = null,
    trailing: (@Composable () -> Unit)? = null,
    selected: Boolean? = null,
    enabled: Boolean = true,
    onClick: (() -> Unit)? = null,
) {
    val interaction = remember { MutableInteractionSource() }

    ListItemRow(
        interaction = interaction,
        enabled = enabled,
        modifier = modifier,
        input = if (onClick == null) Modifier else Modifier.tappable(selected, interaction, enabled, onClick),
    ) {
        icon?.invoke()
        Texts(text, subtext)
        trailing?.invoke()
    }
}

/**
 * Uma linha que liga e desliga, com uma caixa ou uma chave. A linha inteira responde ao toque.
 *
 * ```kotlin
 * GiroListItem("Avisos", checked = avisos, onCheckedChange = { avisos = it }, control = GiroListItemControl.Switch)
 * ```
 *
 * Para escolher uma opção só, use o [GiroRadioGroup].
 */
@Composable
public fun GiroListItem(
    text: String,
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    subtext: String? = null,
    control: GiroListItemControl = GiroListItemControl.Checkbox,
    enabled: Boolean = true,
) {
    val interaction = remember { MutableInteractionSource() }
    val isCheckbox = control == GiroListItemControl.Checkbox

    ListItemRow(
        interaction = interaction,
        enabled = enabled,
        modifier = modifier,
        input = Modifier.toggleable(
            value = checked,
            interactionSource = interaction,
            indication = null,
            enabled = enabled,
            role = if (isCheckbox) Role.Checkbox else Role.Switch,
            onValueChange = onCheckedChange,
        ),
        // A caixa já tem um espaço em volta.
        start = if (isCheckbox) GiroListItemSpec.checkboxPaddingStart else GiroListItemSpec.paddingInline,
        gap = if (isCheckbox) 0.dp else GiroListItemSpec.gap,
    ) {
        if (isCheckbox) CheckboxBox(ToggleableState(checked), enabled, halo = Color.Transparent)
        Texts(text, subtext)
        // O hover e o foco aparecem na linha, e não na chave.
        if (!isCheckbox) SwitchTrack(checked, enabled, remember { MutableInteractionSource() })
    }
}

/**
 * Uma linha que abre e fecha outras, recuadas embaixo dela.
 *
 * ```kotlin
 * GiroListItem("Fundamentos", expanded = aberto, onExpandedChange = { aberto = it }) {
 *     GiroListItem("Cores", onClick = ::abrirCores)
 *     GiroListItem("Tipografia", onClick = ::abrirTipografia)
 * }
 * ```
 *
 * @param children as linhas de dentro. Fechado, elas saem da tela.
 */
@Composable
public fun GiroListItem(
    text: String,
    expanded: Boolean,
    onExpandedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    subtext: String? = null,
    icon: (@Composable () -> Unit)? = null,
    enabled: Boolean = true,
    children: @Composable ColumnScope.() -> Unit,
) {
    val interaction = remember { MutableInteractionSource() }
    val turn by animateFloatAsState(
        targetValue = if (expanded) HALF_TURN else 0f,
        animationSpec = if (expanded) tween(GiroTokens.motionDurationExpand, easing = GiroTokens.motionEasingEnter) else tween(GiroTokens.motionDurationCollapse, easing = GiroTokens.motionEasingExit),
    )

    Column(modifier) {
        ListItemRow(
            interaction = interaction,
            enabled = enabled,
            input = Modifier
                .tappable(selected = null, interaction, enabled) { onExpandedChange(!expanded) }
                // São elas que fazem o leitor de tela dizer se a linha está aberta.
                .semantics {
                    if (enabled && expanded) collapse { onExpandedChange(false); true }
                    if (enabled && !expanded) expand { onExpandedChange(true); true }
                },
        ) {
            icon?.invoke()
            Texts(text, subtext)
            Icon(
                imageVector = GiroIcons.ChevronDown16Regular,
                contentDescription = null,
                modifier = Modifier
                    .size(GiroTokens.sizeIconLg)
                    .padding((GiroTokens.sizeIconLg - GiroTokens.sizeIconSm) / 2)
                    .graphicsLayer { rotationZ = turn },
            )
        }
        AnimatedVisibility(
            visible = expanded,
            enter = expandVertically(tween(GiroTokens.motionDurationExpand, easing = GiroTokens.motionEasingEnter)),
            exit = shrinkVertically(tween(GiroTokens.motionDurationCollapse, easing = GiroTokens.motionEasingExit)),
        ) {
            Column(
                modifier = Modifier.padding(start = GiroListItemSpec.childrenIndent, top = GiroListItemSpec.spacing),
                verticalArrangement = Arrangement.spacedBy(GiroListItemSpec.spacing),
                content = children,
            )
        }
    }
}

/** A linha: a altura, o recuo e o fundo do hover e do foco. O [input] é o que ela faz no toque. */
@Composable
private fun ListItemRow(
    interaction: InteractionSource,
    enabled: Boolean,
    modifier: Modifier = Modifier,
    input: Modifier = Modifier,
    start: Dp = GiroListItemSpec.paddingInline,
    gap: Dp = GiroListItemSpec.gap,
    content: @Composable RowScope.() -> Unit,
) {
    val spec = GiroListItemSpec(GiroTheme.colors)
    val isHovered by interaction.collectIsHoveredAsState()
    val isActive = enabled && (isHovered || interaction.isFocusVisible())

    CompositionLocalProvider(LocalContentColor provides if (enabled) spec.color else spec.colorDisabled) {
        Row(
            modifier = modifier
                .fillMaxWidth()
                .heightIn(min = GiroListItemSpec.height)
                .background(if (isActive) spec.backgroundHover else Color.Transparent, RoundedCornerShape(GiroListItemSpec.radius))
                .leavesKeyboardOnTouch()
                .then(input)
                .padding(start = start, end = GiroListItemSpec.paddingInline),
            horizontalArrangement = Arrangement.spacedBy(gap),
            verticalAlignment = Alignment.CenterVertically,
            content = content,
        )
    }
}

@Composable
private fun RowScope.Texts(text: String, subtext: String?) {
    // A altura natural da fonte, como no React: as duas linhas cabem na altura do item.
    val style = GiroTheme.typography.bodyLarge.copy(fontWeight = GiroListItemSpec.fontWeight, lineHeight = TextUnit.Unspecified)

    Column(Modifier.weight(1f), Arrangement.spacedBy(GiroListItemSpec.textGap)) {
        Text(text, style = style.copy(fontSize = GiroListItemSpec.titleFontSize), maxLines = 1, overflow = TextOverflow.Ellipsis)
        if (subtext != null) Text(subtext, style = style.copy(fontSize = GiroListItemSpec.subtextFontSize))
    }
}

private const val HALF_TURN = 180f

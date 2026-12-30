package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.zIndex
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroToggleButtonSpec

/** O tamanho do [GiroToggleButton]. */
public enum class GiroToggleButtonSize { Lg, Sm }

/**
 * Um botão do grupo do [GiroToggleButton].
 *
 * @param label o texto. Com [iconOnly], não aparece: é o nome que o leitor de tela lê.
 * @param icon um `Icon` sem descrição, antes do texto. O botão dá o tamanho e a cor.
 */
public class GiroToggleItem<out T>(
    public val value: T,
    public val label: String,
    public val icon: (@Composable () -> Unit)? = null,
    public val iconOnly: Boolean = false,
    public val enabled: Boolean = true,
) {
    init {
        require(!iconOnly || icon != null) { "GiroToggleItem: iconOnly precisa do icon." }
    }
}

/**
 * Um botão que fica ligado ou desligado.
 *
 * ```kotlin
 * GiroToggleButton("Negrito", pressed = negrito, onPressedChange = { negrito = it })
 * ```
 *
 * @param label o texto. Com [iconOnly], não aparece: é o nome que o leitor de tela lê.
 * @param icon um `Icon` sem descrição, antes do texto. O botão dá o tamanho e a cor.
 */
@Composable
public fun GiroToggleButton(
    label: String,
    pressed: Boolean,
    onPressedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    size: GiroToggleButtonSize = GiroToggleButtonSize.Lg,
    icon: (@Composable () -> Unit)? = null,
    iconOnly: Boolean = false,
    enabled: Boolean = true,
) {
    val interaction = remember { MutableInteractionSource() }
    val item = GiroToggleItem(Unit, label, icon, iconOnly, enabled)

    Toggle(item, pressed, size, RoundedCornerShape(GiroToggleButtonSpec.radius), interaction, modifier) {
        toggleable(pressed, interaction, indication = null, enabled = enabled, role = Role.Checkbox, onValueChange = onPressedChange)
    }
}

/**
 * Um grupo de botões, para trocar de opção sem sair da tela.
 *
 * ```kotlin
 * var modo by remember { mutableStateOf("lista") }
 * GiroToggleButton(
 *     items = listOf(GiroToggleItem("lista", "Lista"), GiroToggleItem("grade", "Grade")),
 *     selected = setOf(modo),
 *     onSelectedChange = { modo = it.first() },
 *     requireSelection = true,
 * )
 * ```
 *
 * Os botões têm a largura do maior. No teclado, as setas passam de um para o outro.
 *
 * @param selected os valores ligados.
 * @param multiple deixa ligar mais de um.
 * @param requireSelection não deixa desligar o último.
 */
@Composable
public fun <T> GiroToggleButton(
    items: List<GiroToggleItem<T>>,
    selected: Set<T>,
    onSelectedChange: (Set<T>) -> Unit,
    modifier: Modifier = Modifier,
    multiple: Boolean = false,
    requireSelection: Boolean = false,
    size: GiroToggleButtonSize = GiroToggleButtonSize.Lg,
) {
    val arrows = rememberArrowKeys(items.size, vertical = false, canFocus = { items[it].enabled })

    fun toggle(value: T) {
        val next = when (value) {
            in selected -> selected - value
            else -> if (multiple) selected + value else setOf(value)
        }
        if (next.isNotEmpty() || !requireSelection) onSelectedChange(next)
    }

    Row(
        modifier = modifier.then(if (multiple) Modifier else Modifier.selectableGroup()).width(IntrinsicSize.Max),
        // Os vizinhos dividem a borda.
        horizontalArrangement = Arrangement.spacedBy(-GiroToggleButtonSpec.offBorderWidth),
    ) {
        items.forEachIndexed { index, item ->
            val interaction = remember { MutableInteractionSource() }
            val isOn = item.value in selected
            val start = if (index == 0) GiroToggleButtonSpec.radius else 0.dp
            val end = if (index == items.lastIndex) GiroToggleButtonSpec.radius else 0.dp
            Toggle(
                item = item,
                isOn = isOn,
                size = size,
                shape = RoundedCornerShape(topStart = start, bottomStart = start, topEnd = end, bottomEnd = end),
                interaction = interaction,
                // O anel de foco passa por cima dos vizinhos.
                modifier = Modifier.weight(1f).zIndex(if (interaction.isFocusVisible()) 1f else 0f).then(arrows.item(index)),
            ) {
                if (multiple) {
                    toggleable(isOn, interaction, indication = null, enabled = item.enabled, role = Role.Checkbox) { toggle(item.value) }
                } else {
                    selectable(isOn, interaction, indication = null, enabled = item.enabled, role = Role.RadioButton) { toggle(item.value) }
                }
            }
        }
    }
}

@Composable
private fun Toggle(
    item: GiroToggleItem<*>,
    isOn: Boolean,
    size: GiroToggleButtonSize,
    shape: RoundedCornerShape,
    interaction: MutableInteractionSource,
    modifier: Modifier,
    input: Modifier.() -> Modifier,
) {
    val spec = GiroToggleButtonSpec(GiroTheme.colors)
    val enabled = item.enabled
    val isLg = size == GiroToggleButtonSize.Lg
    val height = if (isLg) GiroToggleButtonSpec.lgHeight else GiroToggleButtonSpec.smHeight
    val background = if (isOn) {
        interaction.pick(enabled, spec.onBackgroundDefault, spec.onBackgroundHover, spec.onBackgroundPressed, spec.onBackgroundDisabled)
    } else {
        interaction.pick(enabled, spec.offBackgroundDefault, spec.offBackgroundHover, spec.offBackgroundPressed, spec.offBackgroundDisabled)
    }
    val border = if (enabled) spec.offBorderDefault else spec.offBorderDisabled
    val withIcon = if (isLg) GiroToggleButtonSpec.lgPaddingInlineWithIcon else GiroToggleButtonSpec.smPaddingInlineWithIcon
    val side = GiroToggleButtonSpec.paddingInline

    CompositionLocalProvider(
        LocalContentColor provides when {
            !enabled -> spec.offColorDisabled
            isOn -> spec.onColorDefault
            else -> spec.offColorDefault
        },
    ) {
        Row(
            modifier = modifier
                .height(height)
                .widthIn(min = height)
                .outline(interaction.isFocusVisible(), spec.focusOutlineColor, GiroToggleButtonSpec.focusOutlineWidth, 0.dp, shape)
                .background(background, shape)
                .then(if (isOn && enabled) Modifier else Modifier.border(GiroToggleButtonSpec.offBorderWidth, border, shape))
                .leavesKeyboardOnTouch()
                .input()
                .padding(if (item.iconOnly) PaddingValues() else PaddingValues(start = if (item.icon == null) side else withIcon, end = side)),
            horizontalArrangement = Arrangement.spacedBy(GiroToggleButtonSpec.gap, Alignment.CenterHorizontally),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            item.icon?.let {
                IconSlot(GiroToggleButtonSpec.iconSize, if (item.iconOnly) Modifier.semantics { contentDescription = item.label } else Modifier, it)
            }
            if (!item.iconOnly) {
                Text(
                    text = item.label,
                    style = GiroTheme.typography.labelLarge.copy(fontSize = GiroToggleButtonSpec.fontSize, fontWeight = GiroToggleButtonSpec.fontWeight),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f, fill = false),
                )
            }
        }
    }
}

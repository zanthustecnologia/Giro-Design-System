package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Popup
import androidx.compose.ui.window.PopupProperties
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroMenuSpec
import com.zanthus.giro.tokens.GiroTokens

/** Uma ação do [GiroMenu]. O [icon] é um `Icon` sem descrição: o menu dá o tamanho e a cor. */
public class GiroMenuItem(
    public val label: String,
    public val onClick: () -> Unit,
    public val icon: (@Composable () -> Unit)? = null,
    public val enabled: Boolean = true,
)

/**
 * Uma lista de ações ligada a um botão.
 *
 * ```kotlin
 * GiroMenu(
 *     items = listOf(GiroMenuItem("Editar", ::editar), GiroMenuItem("Excluir", ::excluir)),
 *     title = "Protótipo",
 * ) { open ->
 *     GiroButton("Ações", onClick = open)
 * }
 * ```
 *
 * Abre numa [GiroBottomSheet], com itens grandes para o dedo. Em janelas largas, com [anchored], abre preso ao
 * botão. O item fecha o menu e chama a ação dele. Para escolher um valor de formulário, use o [GiroSelect].
 *
 * @param title do que é o menu, no alto da folha. Preso ao botão, não aparece.
 * @param align o lado do botão em que o menu preso a ele se alinha.
 * @param trigger o botão. Recebe a função que abre.
 */
@Composable
public fun GiroMenu(
    items: List<GiroMenuItem>,
    modifier: Modifier = Modifier,
    title: String? = null,
    anchored: Boolean = false,
    align: GiroAlign = GiroAlign.Start,
    trigger: @Composable (open: () -> Unit) -> Unit,
) {
    var isOpen by remember { mutableStateOf(false) }
    val close = { isOpen = false }

    Box(modifier) {
        trigger { isOpen = true }
        if (!anchored) {
            GiroBottomSheet(isOpen, close, title = title) { MenuItems(items, close) }
        } else if (isOpen) {
            Popup(rememberPopupPosition(GiroSide.Bottom, align, GiroTokens.spaceGapXs), close, PopupProperties(focusable = true)) {
                Box(
                    Modifier
                        .menuSurface()
                        .widthIn(min = GiroMenuSpec.minWidth)
                        .width(IntrinsicSize.Max)
                        .heightIn(max = MAX_HEIGHT.dp)
                        .padding(GiroMenuSpec.borderWidth)
                        .verticalScroll(rememberScrollState())
                        .padding(GiroMenuSpec.padding),
                ) { MenuItems(items, close) }
            }
        }
    }
}

/** A superfície de uma lista que flutua: a do menu, e a das opções de um campo. */
@Composable
internal fun Modifier.menuSurface(): Modifier {
    val spec = GiroMenuSpec(GiroTheme.colors)
    val shape = RoundedCornerShape(GiroMenuSpec.radius)
    return appears().floating(spec.background, shape).border(GiroMenuSpec.borderWidth, spec.border, shape)
}

@Composable
private fun MenuItems(items: List<GiroMenuItem>, close: () -> Unit) {
    val arrows = rememberArrowKeys(items.size, vertical = true, canFocus = { items[it].enabled })
    // Aberto pelo teclado, já dá para andar com as setas.
    LaunchedEffect(Unit) { arrows.focusFirst() }
    Column(verticalArrangement = Arrangement.spacedBy(GiroMenuSpec.gap)) {
        items.forEachIndexed { index, item ->
            MenuItem(item, arrows.item(index)) {
                close()
                item.onClick()
            }
        }
    }
}

/** @param isHighlighted com o fundo do hover, mesmo sem o mouse: é onde estão as setas de quem digita. */
@Composable
internal fun MenuItem(item: GiroMenuItem, modifier: Modifier, isHighlighted: Boolean = false, onClick: () -> Unit) {
    val spec = GiroMenuSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val isPressed by interaction.collectIsPressedAsState()
    val isActive = item.enabled && (isHighlighted || isHovered || isPressed || interaction.isFocusVisible())

    Row(
        modifier = modifier
            .leavesKeyboardOnTouch()
            .fillMaxWidth()
            .heightIn(min = GiroMenuSpec.itemHeight)
            .background(if (isActive) spec.itemBackgroundHover else Color.Transparent, RoundedCornerShape(GiroMenuSpec.radius))
            .clickable(interaction, indication = null, enabled = item.enabled, role = Role.Button, onClick = onClick)
            .padding(horizontal = GiroMenuSpec.itemPaddingInline),
        horizontalArrangement = Arrangement.spacedBy(GiroMenuSpec.itemGap),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (item.icon != null) {
            CompositionLocalProvider(LocalContentColor provides if (item.enabled) spec.itemIconColor else spec.itemIconColorDisabled) {
                IconSlot(GiroTokens.sizeIconSm, icon = item.icon)
            }
        }
        Text(
            text = item.label,
            color = if (item.enabled) spec.itemColor else spec.itemColorDisabled,
            style = GiroTheme.typography.bodyLarge.copy(fontSize = GiroMenuSpec.itemFontSize, fontWeight = GiroMenuSpec.itemFontWeight),
        )
    }
}

private const val MAX_HEIGHT = 400

package com.zanthus.giro.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.layout.onPlaced
import androidx.compose.ui.layout.positionInParent
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.util.lerp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTabBarSpec
import com.zanthus.giro.tokens.GiroTokens
import kotlin.math.ceil
import kotlin.math.floor
import kotlin.math.roundToInt

/**
 * As abas que dividem uma página em partes do mesmo assunto.
 *
 * ```kotlin
 * var aba by remember { mutableIntStateOf(0) }
 * GiroTabBar(listOf("Visão geral", "Código", "Histórico"), selectedIndex = aba, onSelect = { aba = it })
 * when (aba) {
 *     0 -> VisaoGeral()
 *     1 -> Codigo()
 *     2 -> Historico()
 * }
 * ```
 *
 * No teclado, as setas passam para a aba vizinha e já a abrem. Não há aba desabilitada: se uma parte não está
 * disponível, tire a aba ou explique no conteúdo dela.
 *
 * @param scrollable para mais abas do que cabem: cada uma fica com a largura do texto, e a barra rola de lado.
 * Sem ele, elas dividem a largura.
 */
@Composable
public fun GiroTabBar(
    tabs: List<String>,
    selectedIndex: Int,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier,
    scrollable: Boolean = false,
) {
    require(selectedIndex in tabs.indices) { "GiroTabBar: não há aba $selectedIndex, são ${tabs.size}." }

    val spec = GiroTabBarSpec(GiroTheme.colors)
    val arrows = rememberArrowKeys(tabs.size, vertical = false) { if (it != selectedIndex) onSelect(it) }
    // Entre duas abas, um número quebrado: o traço passa por elas no caminho.
    val position by animateFloatAsState(selectedIndex.toFloat(), tween(GiroTokens.motionDurationExpand, easing = GiroTokens.motionEasingEnter))

    val scroll = rememberScrollState()
    val edges = remember { mutableStateMapOf<Int, IntRange>() }
    val selectedEdges = edges[selectedIndex]
    // A aba aberta aparece inteira. Rola só a barra, e não a página em volta dela.
    LaunchedEffect(selectedEdges, scroll.viewportSize) {
        if (!scrollable || selectedEdges == null) return@LaunchedEffect
        if (selectedEdges.first < scroll.value) scroll.animateScrollTo(selectedEdges.first)
        if (selectedEdges.last > scroll.value + scroll.viewportSize) scroll.animateScrollTo(selectedEdges.last - scroll.viewportSize)
    }

    Box(
        modifier
            .fillMaxWidth()
            .drawBehind {
                val line = GiroTabBarSpec.dividerWidth.toPx()
                drawRect(spec.dividerColor, Offset(0f, size.height - line), Size(size.width, line))
            }
            .then(if (scrollable) Modifier.horizontalScroll(scroll) else Modifier),
    ) {
        Layout(
            modifier = Modifier.selectableGroup(),
            content = {
                tabs.forEachIndexed { index, label ->
                    val place = Modifier.onPlaced { tab ->
                        val left = tab.positionInParent().x.roundToInt()
                        edges[index] = left..left + tab.size.width
                    }
                    Tab(label, index == selectedIndex, { onSelect(index) }, place.then(arrows.item(index)))
                }
                Box(Modifier.height(GiroTabBarSpec.indicatorWidth).background(spec.indicatorColor))
            },
        ) { measurables, constraints ->
            val count = tabs.size
            // Rolando, a largura não tem limite, e cada aba fica com a do texto.
            val widths = if (constraints.hasBoundedWidth) {
                List(count) { constraints.maxWidth * (it + 1) / count - constraints.maxWidth * it / count }
            } else {
                measurables.take(count).map { it.maxIntrinsicWidth(Constraints.Infinity) }
            }
            val lefts = widths.runningFold(0, Int::plus)
            val height = measurables.take(count).mapIndexed { index, tab -> tab.minIntrinsicHeight(widths[index]) }.max()
            val placeables = measurables.take(count).mapIndexed { index, tab -> tab.measure(Constraints.fixed(widths[index], height)) }

            val from = floor(position).toInt().coerceIn(0, count - 1)
            val to = ceil(position).toInt().coerceIn(0, count - 1)
            val part = position - floor(position)
            val indicator = measurables.last().measure(Constraints.fixedWidth(lerp(widths[from].toFloat(), widths[to].toFloat(), part).roundToInt()))

            layout(lefts.last(), height) {
                placeables.forEachIndexed { index, tab -> tab.placeRelative(lefts[index], 0) }
                indicator.placeRelative(lerp(lefts[from].toFloat(), lefts[to].toFloat(), part).roundToInt(), height - indicator.height)
            }
        }
    }
}

@Composable
private fun Tab(label: String, isSelected: Boolean, onClick: () -> Unit, modifier: Modifier) {
    val spec = GiroTabBarSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val normal = if (interaction.isFocusVisible()) spec.backgroundHover else Color.Transparent

    Box(
        modifier = modifier
            .heightIn(min = GiroTabBarSpec.height)
            .background(interaction.pick(enabled = true, normal, spec.backgroundHover, spec.backgroundPressed, normal))
            .leavesKeyboardOnTouch()
            .selectable(isSelected, interaction, indication = null, role = Role.Tab, onClick = onClick)
            // O traço fica embaixo do texto, dentro da altura da barra.
            .padding(start = GiroTabBarSpec.paddingInline, end = GiroTabBarSpec.paddingInline, bottom = GiroTabBarSpec.indicatorWidth),
        contentAlignment = Alignment.Center,
    ) {
        Text(
            text = label,
            color = if (isSelected) spec.labelColorSelected else spec.labelColor,
            style = GiroTheme.typography.labelLarge.copy(fontSize = GiroTabBarSpec.labelFontSize, fontWeight = GiroTabBarSpec.labelFontWeight),
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
    }
}

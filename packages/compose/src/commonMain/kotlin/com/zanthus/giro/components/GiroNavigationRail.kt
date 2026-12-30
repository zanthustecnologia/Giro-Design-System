package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.displayCutout
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroNavigationRailSpec
import com.zanthus.giro.tokens.GiroTokens

/**
 * A coluna de navegação à esquerda, para janelas largas, como a de um tablet ou do desktop. Os destinos são os
 * mesmos da [GiroNavigationBar], em pé.
 *
 * ```kotlin
 * Row {
 *     GiroNavigationRail(secoes, selectedIndex = atual, onSelect = { atual = it })
 *     GiroDivider(orientation = GiroOrientation.Vertical, space = 0.dp)
 *     Secao(atual, Modifier.weight(1f))
 * }
 * ```
 *
 * A coluna não desenha borda: o [GiroDivider] a separa do conteúdo. Numa janela baixa, os destinos rolam.
 *
 * No teclado, as setas levam o foco ao destino vizinho, e Enter o abre.
 *
 * @param selectedIndex `null` numa tela que não é de nenhum dos destinos.
 * @param alignment onde os destinos ficam na altura da coluna.
 * @param header acima dos destinos, como a marca do app ou a ação principal.
 * @param footer embaixo de tudo, o que não é destino.
 */
@Composable
public fun GiroNavigationRail(
    items: List<GiroNavigationItem>,
    selectedIndex: Int?,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier,
    alignment: Alignment.Vertical = Alignment.Top,
    header: (@Composable () -> Unit)? = null,
    footer: (@Composable () -> Unit)? = null,
) {
    val spec = GiroNavigationRailSpec(GiroTheme.colors)
    val colors = NavigationColors(
        indicator = spec.indicatorBackground,
        icon = spec.iconColor,
        iconSelected = spec.iconColorSelected,
        iconDisabled = GiroTheme.colors.iconDisabled,
        label = spec.labelColor,
        labelSelected = spec.labelColorSelected,
        labelDisabled = GiroTheme.colors.textDisabled,
    )
    val arrows = rememberArrowKeys(items.size, vertical = true, canFocus = { items[it].enabled })

    Column(
        modifier = modifier
            .fillMaxHeight()
            .background(spec.background)
            .windowInsetsPadding(WindowInsets.systemBars.union(WindowInsets.displayCutout).only(WindowInsetsSides.Start + WindowInsetsSides.Vertical))
            .widthIn(min = GiroNavigationRailSpec.minWidth)
            .width(IntrinsicSize.Max)
            .padding(vertical = GiroTokens.spaceStackSm),
        verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStackSm),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        header?.invoke()
        Column(
            modifier = Modifier.weight(1f).fillMaxWidth().verticalScroll(rememberScrollState()).selectableGroup(),
            verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStackSm, alignment),
        ) {
            items.forEachIndexed { index, item ->
                StackedDestination(
                    item = item,
                    isSelected = index == selectedIndex,
                    onClick = { onSelect(index) },
                    colors = colors,
                    radius = GiroNavigationRailSpec.indicatorRadius,
                    iconSize = GiroNavigationRailSpec.iconSize,
                    iconPadding = GiroTokens.spaceInsetMd,
                    labelStyle = GiroTheme.typography.labelSmall.copy(fontSize = GiroNavigationRailSpec.labelFontSize, fontWeight = GiroNavigationRailSpec.labelFontWeight),
                    // A folga em cima e embaixo é a do anel de foco, que a coluna rolando cortaria.
                    modifier = Modifier.fillMaxWidth().then(arrows.item(index)).padding(horizontal = GiroTokens.spaceInset2xs, vertical = GiroTokens.spaceInset2xs),
                )
            }
        }
        footer?.invoke()
    }
}

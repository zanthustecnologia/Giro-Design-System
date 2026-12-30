package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.displayCutout
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroNavigationBarSpec

/**
 * A barra de baixo com as seções principais do app, de três a cinco.
 *
 * ```kotlin
 * Scaffold(bottomBar = { GiroNavigationBar(secoes, selectedIndex = atual, onSelect = { atual = it }) }) { folga ->
 *     Secao(atual, Modifier.padding(folga))
 * }
 * ```
 *
 * Com mais seções, use o [GiroNavigationDrawer]. Numa janela larga, o [GiroNavigationRail]. O fundo vai até a
 * borda da tela, e os destinos ficam acima da barra do sistema.
 *
 * No teclado, as setas levam o foco ao destino vizinho, e Enter o abre.
 *
 * @param selectedIndex `null` numa tela que não é de nenhum dos destinos.
 */
@Composable
public fun GiroNavigationBar(
    items: List<GiroNavigationItem>,
    selectedIndex: Int?,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier,
) {
    val spec = GiroNavigationBarSpec(GiroTheme.colors)
    val colors = NavigationColors(
        indicator = spec.indicatorBackground,
        icon = spec.iconColor,
        iconSelected = spec.iconColorSelected,
        iconDisabled = spec.iconColorDisabled,
        label = spec.labelColor,
        labelSelected = spec.labelColorSelected,
        labelDisabled = spec.labelColorDisabled,
    )
    val arrows = rememberArrowKeys(items.size, vertical = false, canFocus = { items[it].enabled })

    Row(
        modifier = modifier
            .fillMaxWidth()
            .background(spec.background)
            .windowInsetsPadding(WindowInsets.systemBars.union(WindowInsets.displayCutout).only(WindowInsetsSides.Horizontal + WindowInsetsSides.Bottom))
            .selectableGroup(),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        items.forEachIndexed { index, item ->
            StackedDestination(
                item = item,
                isSelected = index == selectedIndex,
                onClick = { onSelect(index) },
                colors = colors,
                radius = GiroNavigationBarSpec.indicatorRadius,
                iconSize = GiroNavigationBarSpec.iconSize,
                iconPadding = IconPadding,
                labelStyle = GiroTheme.typography.labelSmall.copy(fontSize = GiroNavigationBarSpec.labelFontSize, fontWeight = GiroNavigationBarSpec.labelFontWeight),
                modifier = Modifier.weight(1f).heightIn(min = GiroNavigationBarSpec.height).then(arrows.item(index)),
            )
        }
    }
}

// Com o ícone, dá o indicador de 64 de largura do Material, o mesmo do Flutter. Sem token.
private val IconPadding: Dp = 20.dp

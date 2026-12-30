package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroDividerSpec

/**
 * A linha fina que separa grupos de conteúdo. Entre itens do mesmo grupo, o espaço já separa.
 *
 * ```kotlin
 * Column {
 *     Text("Cores")
 *     GiroDivider()
 *     Text("Ajustes")
 * }
 * ```
 *
 * Para recuar a linha, use `Modifier.padding(horizontal = GiroTokens.spaceInsetMd)`.
 *
 * @param orientation em pé, a linha ocupa a altura disponível: numa `Row`, ponha `Modifier.height(IntrinsicSize.Min)`.
 * @param space o espaço que a linha ocupa, com ela no meio. `0.dp` a deixa colada no conteúdo.
 */
@Composable
public fun GiroDivider(
    modifier: Modifier = Modifier,
    orientation: GiroOrientation = GiroOrientation.Horizontal,
    space: Dp = GiroDividerSpec.space,
) {
    val color = GiroDividerSpec(GiroTheme.colors).color
    val total = maxOf(space, GiroDividerSpec.thickness)
    val isHorizontal = orientation == GiroOrientation.Horizontal

    Box(modifier.then(if (isHorizontal) Modifier.fillMaxWidth().height(total) else Modifier.fillMaxHeight().width(total)), Alignment.Center) {
        val line = if (isHorizontal) Modifier.fillMaxWidth().height(GiroDividerSpec.thickness) else Modifier.fillMaxHeight().width(GiroDividerSpec.thickness)
        Box(line.background(color))
    }
}

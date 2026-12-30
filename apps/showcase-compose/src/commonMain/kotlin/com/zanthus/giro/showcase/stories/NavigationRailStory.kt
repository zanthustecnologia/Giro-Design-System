package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroDivider
import com.zanthus.giro.components.GiroNavigationRail
import com.zanthus.giro.components.GiroOrientation
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens

internal object NavigationRailStory : Story("NavigationRail", "A coluna de navegação das janelas largas, com os destinos da barra.") {
    private val count by choice("items", "Quantos destinos a coluna tem.", mapOf("4" to 4, "3" to 3, "5" to 5))
    private val alignment by choice(
        "alignment",
        "Onde os destinos ficam na altura da coluna.",
        mapOf("Top" to Alignment.Top, "CenterVertically" to Alignment.CenterVertically, "Bottom" to Alignment.Bottom),
    )
    private val header by toggle("header", "A ação principal, acima dos destinos.")

    @Composable
    override fun Playground() = Sample(count, alignment, header)

    @Composable
    override fun Variations() {
        Example("Três destinos, em cima") { Sample(count = 3) }
        Example("Com a ação principal, no meio") { Sample(count = 3, Alignment.CenterVertically, header = true) }
    }

    @Composable
    private fun Sample(count: Int, alignment: Alignment.Vertical = Alignment.Top, header: Boolean = false) = Screen(height = 440.dp) {
        var selected by remember(count) { mutableIntStateOf(0) }
        val items = sections(count)
        Row {
            GiroNavigationRail(
                items = items,
                selectedIndex = selected,
                onSelect = { selected = it },
                alignment = alignment,
                header = if (header) ({ GiroButton("Criar", onClick = {}, iconOnly = true, icon = { Icon(ShowcaseIcons.Add20Regular, null) }) }) else null,
            )
            GiroDivider(orientation = GiroOrientation.Vertical, space = 0.dp)
            Text(items[selected].label, Modifier.padding(GiroTokens.spaceInsetMd), style = GiroTheme.typography.bodyLarge)
        }
    }
}

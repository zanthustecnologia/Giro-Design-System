package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroAppBar
import com.zanthus.giro.components.GiroNavigationDrawer
import com.zanthus.giro.components.GiroNavigationGroup
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens

internal object NavigationDrawerStory : Story("NavigationDrawer", "A gaveta com todas as seções do app, aberta pelo menu.") {
    private val hasGroups by toggle("Grupos", "Separa os destinos em grupos, com uma linha e um título.", initial = true)
    private val disabledLast by toggle("Último destino desabilitado", "O enabled = false no último GiroNavigationItem.")
    private val header by toggle("header", "A marca do app, acima dos destinos.")

    @Composable
    override fun Playground() = Sample(hasGroups, disabledLast, header)

    @Composable
    override fun Variations() {
        Example("Aberta, com grupos") { Sample(initiallyOpen = true, header = true) }
        Example("Sem grupos, com um destino desabilitado") { Sample(hasGroups = false, disabledLast = true, initiallyOpen = true) }
    }

    @Composable
    private fun Sample(hasGroups: Boolean = true, disabledLast: Boolean = false, header: Boolean = false, initiallyOpen: Boolean = false) = Screen(height = 480.dp) {
        var open by remember { mutableStateOf(initiallyOpen) }
        var selected by remember { mutableIntStateOf(0) }
        val items = sections(count = 5, disabledLast)
        GiroNavigationDrawer(
            open = open,
            onDismiss = { open = false },
            groups = if (hasGroups) listOf(GiroNavigationGroup(items.take(3)), GiroNavigationGroup(items.drop(3), title = "Mais")) else listOf(GiroNavigationGroup(items)),
            selectedIndex = selected,
            onSelect = { selected = it },
            header = if (header) ({ Text("Giro", Modifier.padding(horizontal = GiroTokens.spaceInsetMd, vertical = GiroTokens.spaceStackSm), style = GiroTheme.typography.titleLarge) }) else null,
        ) {
            Column {
                GiroAppBar(items[selected].label, onMenu = { open = true })
                Text("Toque no menu para abrir a gaveta.", Modifier.padding(GiroTokens.spaceInsetMd), style = GiroTheme.typography.bodyLarge)
            }
        }
    }
}

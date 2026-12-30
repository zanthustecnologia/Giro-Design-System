package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroTabBar
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens

internal object TabBarStory : Story("TabBar", "Abas que dividem uma página em partes do mesmo assunto.") {
    private val names = listOf("Visão geral", "Código", "Histórico", "Acessibilidade", "Tokens", "Exemplos")

    private val count by choice("tabs", "Quantas abas a barra tem.", mapOf("3" to 3, "2" to 2, "6" to 6))
    private val scrollable by toggle("scrollable", "Cada aba fica com a largura do texto, e a barra rola de lado.")

    @Composable
    override fun Playground() = Sample(names.take(count), scrollable)

    @Composable
    override fun Variations() {
        Example("Dividem a largura") { Sample(names.take(3)) }
        Example("Rolam de lado") { Sample(names, scrollable = true, modifier = Modifier.widthIn(max = 360.dp)) }
    }

    @Composable
    private fun Sample(tabs: List<String>, scrollable: Boolean = false, modifier: Modifier = Modifier) {
        var selected by remember(tabs.size) { mutableIntStateOf(0) }
        Column(modifier) {
            GiroTabBar(tabs, selected, { selected = it }, scrollable = scrollable)
            Text(tabs[selected], Modifier.padding(GiroTokens.spaceInsetMd), style = GiroTheme.typography.bodyLarge)
        }
    }
}

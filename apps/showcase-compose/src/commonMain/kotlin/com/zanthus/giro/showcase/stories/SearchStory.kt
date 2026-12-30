package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroSearch
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.tokens.GiroTokens

private val FieldWidth = Modifier.widthIn(max = 320.dp)

internal object SearchStory : Story("Search", "Recebe o texto de uma busca.") {
    private var value by text("value", "O texto do campo.")
    private val placeholder by text("placeholder", "O que se busca. Também é o nome do campo para o leitor de tela.", "Buscar protótipo")
    private val enabled by toggle("enabled", "Desligado, não aceita texto.", initial = true)

    @Composable
    override fun Playground() {
        var searched by remember { mutableStateOf<String?>(null) }
        Column(verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStackXs)) {
            GiroSearch(value, { value = it }, placeholder, FieldWidth, onSearch = { searched = it }, enabled)
            Text(searched?.let { "Buscado com o Enter: $it" } ?: "Tecle Enter para buscar.")
        }
    }

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Sample("Vazio", "")
        Sample("Com texto", "Mapa")
        Sample("Desabilitado", "Mapa", enabled = false)
    }

    @Composable
    private fun Sample(title: String, initial: String, enabled: Boolean = true) {
        var value by remember { mutableStateOf(initial) }
        Example(title) { GiroSearch(value, { value = it }, "Buscar protótipo", FieldWidth, enabled = enabled) }
    }
}

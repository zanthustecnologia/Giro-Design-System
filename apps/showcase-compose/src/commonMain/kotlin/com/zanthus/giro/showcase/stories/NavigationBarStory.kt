package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroNavigationBar
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story

internal object NavigationBarStory : Story("NavigationBar", "A barra de baixo com as seções principais do app.") {
    private val count by choice("items", "Quantos destinos a barra tem: de três a cinco.", mapOf("4" to 4, "3" to 3, "5" to 5))
    private val badge by toggle("Aviso no segundo destino", "Um GiroBadge em volta do ícone, com o ponto.")
    private val disabledLast by toggle("Último destino desabilitado", "O enabled = false no último GiroNavigationItem.")

    @Composable
    override fun Playground() = Sample(count, disabledLast, badge)

    @Composable
    override fun Variations() {
        Example("Três destinos") { Sample(count = 3) }
        Example("Cinco destinos, com aviso") { Sample(count = 5, badge = true) }
        Example("Com um destino desabilitado") { Sample(count = 4, disabledLast = true) }
    }

    @Composable
    private fun Sample(count: Int, disabledLast: Boolean = false, badge: Boolean = false) {
        var selected by remember(count) { mutableIntStateOf(0) }
        GiroNavigationBar(sections(count, disabledLast, badge), selected, { selected = it })
    }
}

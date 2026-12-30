package com.zanthus.giro.showcase.stories

import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroAppBar
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroTabBar
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

internal object AppBarStory : Story("AppBar", "A barra do topo: o título, o voltar ou o menu e as ações.") {
    private enum class Leading { None, Back, Menu }

    private val title by text("title", "O título da página. Longo demais, é cortado com reticências.", "Cores")
    private val leading by choice("onBack / onMenu", "À esquerda do título: o voltar, o menu ou nada.", Leading.entries)
    private val actions by choice("actions", "Quantas ações ficam à direita. Use no máximo três.", mapOf("1" to 1, "0" to 0, "2" to 2, "3" to 3))
    private val tabs by toggle("bottom", "Uma barra de abas logo abaixo do título.")

    @Composable
    override fun Playground() = Sample(title, leading, actions, tabs)

    @Composable
    override fun Variations() {
        Example("Só o título") { Sample("Início") }
        Example("Voltar e uma ação") { Sample("Cores", Leading.Back, actions = 1) }
        Example("Menu e três ações") { Sample("Componentes", Leading.Menu, actions = 3) }
        Example("Com abas embaixo") { Sample("Fundamentos", Leading.Back, tabs = true) }
    }

    @Composable
    private fun Sample(title: String, leading: Leading = Leading.None, actions: Int = 0, tabs: Boolean = false) {
        var tab by remember { mutableIntStateOf(0) }
        GiroAppBar(
            title = title,
            onBack = { }.takeIf { leading == Leading.Back },
            onMenu = { }.takeIf { leading == Leading.Menu },
            bottom = if (tabs) ({ GiroTabBar(listOf("Visão geral", "Código", "Histórico"), tab, { tab = it }) }) else null,
        ) {
            for ((name, icon) in all.take(actions)) GiroButton(name, onClick = {}, variant = GiroButtonVariant.Bar, icon = { Icon(icon, null) })
        }
    }

    private val all = listOf(
        "Buscar" to ShowcaseIcons.Search24Regular,
        "Ajustes" to ShowcaseIcons.Settings24Regular,
        "Mais ações" to ShowcaseIcons.MoreVertical24Regular,
    )
}

package com.zanthus.giro.showcase.stories

import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroAlign
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroMenu
import com.zanthus.giro.components.GiroMenuItem
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

internal object MenuStory : Story("Menu", "Uma lista de ações ligada a um botão.") {
    private val title by text("title", "Do que é o menu, no alto da folha.", "Protótipo")
    private val anchored by toggle("anchored", "Preso ao botão, para janelas largas, em vez de na folha de baixo.")
    private val align by choice("align", "O alinhamento do menu preso ao botão.", GiroAlign.entries)
    private val hasIcons by toggle("icon", "Um ícone em cada item.", initial = true)
    private val disabledLast by toggle("Último item desabilitado", "O enabled = false no último GiroMenuItem.")

    override val window: @Composable () -> Unit = {
        GiroMenu(actions(disabledLast = true) {}, title = "Protótipo") { open -> LaunchedEffect(Unit) { open() } }
    }

    @Composable
    override fun Playground() = Sample("Ações", title.ifEmpty { null }, anchored, align, hasIcons, disabledLast)

    @Composable
    override fun Variations() {
        Example("Na folha de baixo") { Sample("Ações") }
        Example("Preso ao botão") { Sample("Ações", anchored = true) }
        Example("Sem ícones, com um item desabilitado") { Sample("Ações", anchored = true, hasIcons = false, disabledLast = true) }
    }

    @Composable
    private fun Sample(
        text: String,
        title: String? = "Protótipo",
        anchored: Boolean = false,
        align: GiroAlign = GiroAlign.Start,
        hasIcons: Boolean = true,
        disabledLast: Boolean = false,
    ) {
        var last by remember { mutableStateOf<String?>(null) }
        GiroMenu(actions(hasIcons, disabledLast) { last = it }, title = title, anchored = anchored, align = align) { open ->
            GiroButton(last ?: text, onClick = open, variant = GiroButtonVariant.Outlined)
        }
    }

    private fun actions(hasIcons: Boolean = true, disabledLast: Boolean = false, onClick: (String) -> Unit): List<GiroMenuItem> {
        val icons = listOf("Mover para a pasta" to ShowcaseIcons.Folder20Regular, "Enviar por e-mail" to ShowcaseIcons.Mail20Regular, "Excluir" to ShowcaseIcons.Delete20Regular)
        return icons.mapIndexed { index, (label, icon) ->
            GiroMenuItem(
                label = label,
                onClick = { onClick(label) },
                icon = if (hasIcons) ({ Icon(icon, contentDescription = null) }) else null,
                enabled = !disabledLast || index < icons.lastIndex,
            )
        }
    }
}

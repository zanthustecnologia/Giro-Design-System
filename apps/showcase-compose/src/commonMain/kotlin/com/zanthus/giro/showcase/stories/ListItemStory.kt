package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroBadge
import com.zanthus.giro.components.GiroBadgeVariant
import com.zanthus.giro.components.GiroListItem
import com.zanthus.giro.components.GiroListItemControl
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.tokens.GiroListItemSpec

internal object ListItemStory : Story("ListItem", "Uma linha de lista: abre algo, liga e desliga ou guarda outras linhas.") {
    private enum class Kind { Text, Checkbox, Switch, Children }

    private val kind by choice("tipo", "Text abre algo. Checkbox e Switch ligam e desligam. Children guarda outras linhas.", Kind.entries)
    private val text by text("text", "O texto principal, numa linha só.", "Cores")
    private val subtext by text("subtext", "A segunda linha. Vazia, o item tem uma linha só.", "Papéis e paleta")
    private val icon by toggle("icon", "Um ícone antes do texto. Vale para Text e Children.")
    private var isOn by toggle("checked / expanded", "Ligado ou aberto. O toque no item também muda.")
    private val enabled by toggle("enabled", "Desligado, o item não responde ao toque.", initial = true)

    @Composable
    override fun Playground() = List {
        val second = subtext.ifEmpty { null }
        val image = if (icon) folder else null
        when (kind) {
            Kind.Text -> GiroListItem(text, subtext = second, icon = image, enabled = enabled, onClick = {})
            Kind.Checkbox -> GiroListItem(text, isOn, { isOn = it }, subtext = second, enabled = enabled)
            Kind.Switch -> GiroListItem(text, isOn, { isOn = it }, subtext = second, control = GiroListItemControl.Switch, enabled = enabled)
            Kind.Children -> GiroListItem(text, isOn, { isOn = it }, subtext = second, icon = image, enabled = enabled) { Children() }
        }
    }

    @Composable
    override fun Variations() {
        Example("Texto e ícone") {
            List {
                GiroListItem("Só texto", onClick = {})
                GiroListItem("Com ícone", subtext = "E uma segunda linha", icon = folder, onClick = {})
                GiroListItem("Com algo no fim", trailing = { GiroBadge(count = 3, variant = GiroBadgeVariant.Brand) }, onClick = {})
                GiroListItem("Desabilitado", icon = folder, enabled = false, onClick = {})
            }
        }
        Example("Liga e desliga") {
            List {
                Sample("Com caixa", GiroListItemControl.Checkbox)
                Sample("Com chave", GiroListItemControl.Switch)
                Sample("Desabilitado", GiroListItemControl.Checkbox, enabled = false)
            }
        }
        Example("Com outras linhas dentro") {
            List {
                var expanded by remember { mutableStateOf(true) }
                GiroListItem("Aberto", expanded, { expanded = it }, icon = folder) { Children() }
                GiroListItem("Fechado", expanded = false, onExpandedChange = {}, icon = folder) { Children() }
            }
        }
    }

    @Composable
    private fun List(content: @Composable ColumnScope.() -> Unit) =
        Column(Modifier.widthIn(max = 400.dp), Arrangement.spacedBy(GiroListItemSpec.spacing), content = content)

    @Composable
    private fun Sample(text: String, control: GiroListItemControl, enabled: Boolean = true) {
        var checked by remember { mutableStateOf(true) }
        GiroListItem(text, checked, { checked = it }, control = control, enabled = enabled)
    }

    @Composable
    private fun Children() {
        GiroListItem("Tipografia", onClick = {})
        GiroListItem("Ícones", onClick = {})
    }

    private val folder = @Composable { Icon(ShowcaseIcons.Folder20Regular, null) }
}

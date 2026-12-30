package com.zanthus.giro.showcase.stories

import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.graphics.vector.ImageVector
import com.zanthus.giro.components.GiroToggleButton
import com.zanthus.giro.components.GiroToggleButtonSize
import com.zanthus.giro.components.GiroToggleItem
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

internal object ToggleButtonStory : Story("ToggleButton", "Um botão que fica ligado, sozinho ou num grupo de opções.") {
    private val group by toggle("items", "Um grupo de botões. Sem ele, um botão sozinho.", initial = true)
    private val label by text("label", "O texto do primeiro botão. Só com ícone, vira o nome lido pelo leitor de tela.", "Lista")
    private val icon by toggle("icon", "Um ícone antes do texto.")
    private val iconOnly by toggle("iconOnly", "Mostra só o ícone.")
    private val multiple by toggle("multiple", "No grupo, deixa ligar mais de um.")
    private val required by toggle("requireSelection", "No grupo, não deixa desligar o último.")
    private val size by choice("size", "A altura: Lg (padrão) ou Sm, para áreas densas.", GiroToggleButtonSize.entries)
    private val enabled by toggle("enabled", "Desligado, não responde ao toque.", initial = true)
    private var selected by mutableStateOf(setOf("list"))

    @Composable
    override fun Playground() {
        val withIcon = icon || iconOnly
        if (group) {
            GiroToggleButton(
                items = items(label, withIcon, iconOnly, enabled),
                selected = selected,
                onSelectedChange = { selected = it },
                multiple = multiple,
                requireSelection = required,
                size = size,
            )
        } else {
            GiroToggleButton(
                label = label,
                pressed = "list" in selected,
                onPressedChange = { selected = if (it) setOf("list") else emptySet() },
                size = size,
                icon = if (withIcon) image(ShowcaseIcons.List16Regular) else null,
                iconOnly = iconOnly,
                enabled = enabled,
            )
        }
    }

    @Composable
    override fun Variations() {
        for (size in GiroToggleButtonSize.entries) {
            Example("Grupo, $size") {
                Examples {
                    Group(items(), size = size)
                    Group(items(withIcon = true), size = size)
                    Group(items(withIcon = true, iconOnly = true), size = size)
                    Group(items(enabled = false), size = size)
                }
            }
            Example("Sozinho, $size") {
                Examples {
                    Single(size, pressed = false)
                    Single(size, pressed = true)
                    Single(size, pressed = true, iconOnly = true)
                    Single(size, pressed = false, enabled = false)
                }
            }
        }
        Example("Mais de um ligado") { Group(items(), setOf("list", "tags"), multiple = true) }
    }

    @Composable
    private fun Group(items: List<GiroToggleItem<String>>, initial: Set<String> = setOf("list"), multiple: Boolean = false, size: GiroToggleButtonSize = GiroToggleButtonSize.Lg) {
        var selected by remember { mutableStateOf(initial) }
        GiroToggleButton(items, selected, { selected = it }, multiple = multiple, requireSelection = !multiple, size = size)
    }

    @Composable
    private fun Single(size: GiroToggleButtonSize, pressed: Boolean, iconOnly: Boolean = false, enabled: Boolean = true) {
        var isOn by remember { mutableStateOf(pressed) }
        GiroToggleButton("Etiquetas", isOn, { isOn = it }, size = size, icon = image(ShowcaseIcons.Tag16Regular), iconOnly = iconOnly, enabled = enabled)
    }

    private fun items(first: String = "Lista", withIcon: Boolean = false, iconOnly: Boolean = false, enabled: Boolean = true) = listOf(
        Triple("list", first, ShowcaseIcons.List16Regular),
        Triple("grid", "Grade", ShowcaseIcons.Grid16Regular),
        Triple("tags", "Etiquetas", ShowcaseIcons.Tag16Regular),
    ).map { (value, label, icon) -> GiroToggleItem(value, label, if (withIcon) image(icon) else null, iconOnly, enabled) }

    private fun image(icon: ImageVector) = @Composable { Icon(icon, null) }
}

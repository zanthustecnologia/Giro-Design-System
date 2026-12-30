package com.zanthus.giro.showcase.stories

import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroChips
import com.zanthus.giro.components.GiroChipsVariant
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

internal object ChipsStory : Story("Chips", "Uma etiqueta curta: um estado, um filtro ou um valor que se remove.") {
    private val text by text("text", "O texto: curto, uma ou duas palavras.", "Etiqueta")
    private val variant by choice("variant", "O sentido, dado pela cor do fundo.", GiroChipsVariant.entries)
    private val icon by toggle("icon", "Um ícone antes do texto.")
    private var selected by toggle("selected", "Escolhido: o fundo da marca e o sinal de marcado. O toque no chip também muda.")
    private val removable by toggle("onRemove", "O botão de remover, depois do texto.")
    private val enabled by toggle("enabled", "Desligado, o chip não responde ao toque.", initial = true)

    @Composable
    override fun Playground() = GiroChips(
        text = text,
        variant = variant,
        icon = if (icon) tag else null,
        selected = selected,
        enabled = enabled,
        onClick = { selected = !selected },
        onRemove = if (removable) ({}) else null,
    )

    @Composable
    override fun Variations() {
        Example("Variantes") {
            Examples {
                for (variant in GiroChipsVariant.entries) GiroChips("$variant", variant = variant)
                GiroChips("Desabilitado", enabled = false)
            }
        }
        Example("Com ícone e com remover") {
            Examples {
                GiroChips("Com ícone", icon = tag)
                GiroChips("Com remover", onRemove = {})
                GiroChips("Ícone e remover", icon = tag, onRemove = {})
            }
        }
        Example("De escolha") {
            var chosen by remember { mutableStateOf("Ícones") }
            Examples {
                for (name in listOf("Cores", "Ícones", "Tipografia")) {
                    GiroChips(name, selected = name == chosen, onClick = { chosen = name })
                }
            }
        }
    }

    private val tag = @Composable { Icon(ShowcaseIcons.Tag16Regular, null) }
}

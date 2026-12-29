package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroCheckbox
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story

internal object CheckboxStory : Story("Checkbox", "Marca uma ou mais opções, ou aceita um termo.") {
    private var checked by toggle("checked", "Marcado ou não. O toque no componente também muda.")
    private val label by text("label", "O texto ao lado, que também marca. Sem ele, dê um nome pelo modifier.", "Aceito os termos")
    private var indeterminate by toggle("indeterminate", "Parte das opções de um grupo está marcada.")
    private val enabled by toggle("enabled", "Desligado, não responde ao toque.", initial = true)

    @Composable
    override fun Playground() = GiroCheckbox(
        checked = checked,
        onCheckedChange = {
            checked = it
            indeterminate = false
        },
        label = label.ifEmpty { null },
        indeterminate = indeterminate,
        enabled = enabled,
    )

    @Composable
    override fun Variations() {
        Example("Desmarcado, marcado e indeterminado") {
            Examples {
                Sample("Desmarcado")
                Sample("Marcado", initial = true)
                GiroCheckbox(checked = false, onCheckedChange = {}, label = "Indeterminado", indeterminate = true)
            }
        }
        Example("Desabilitado") {
            Examples {
                Sample("Desmarcado", enabled = false)
                Sample("Marcado", initial = true, enabled = false)
                GiroCheckbox(checked = false, onCheckedChange = {}, label = "Indeterminado", indeterminate = true, enabled = false)
            }
        }
        Example("Rótulo longo") { Sample("Quero receber as novidades da biblioteca, os avisos de versão e os convites para as revisões de design") }
    }

    @Composable
    private fun Sample(label: String, initial: Boolean = false, enabled: Boolean = true) {
        var checked by remember { mutableStateOf(initial) }
        GiroCheckbox(checked, { checked = it }, label = label, enabled = enabled)
    }
}

package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import com.zanthus.giro.components.GiroSwitch
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story

internal object SwitchStory : Story("Switch", "Liga e desliga algo que vale na hora.") {
    private var checked by toggle("checked", "Ligado ou não. O toque no componente também muda.")
    private val enabled by toggle("enabled", "Desligado, não responde ao toque.", initial = true)

    @Composable
    override fun Playground() = GiroSwitch(checked, { checked = it }, Modifier.semantics { contentDescription = "Avisos" }, enabled)

    @Composable
    override fun Variations() {
        Example("Desligado e ligado") {
            Examples {
                Sample("Avisos por e-mail", initial = false)
                Sample("Avisos no celular", initial = true)
            }
        }
        Example("Desabilitado") {
            Examples {
                Sample("Modo offline", initial = false, enabled = false)
                Sample("Sincronização", initial = true, enabled = false)
            }
        }
    }

    @Composable
    private fun Sample(name: String, initial: Boolean, enabled: Boolean = true) {
        var checked by remember { mutableStateOf(initial) }
        GiroSwitch(checked, { checked = it }, Modifier.semantics { contentDescription = name }, enabled)
    }
}

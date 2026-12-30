package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroQuantity
import com.zanthus.giro.components.GiroQuantitySize
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story

internal object QuantityStory : Story("Quantity", "Um número que muda nos botões ou digitando.") {
    private val decimal by toggle("decimal", "Com um valor Double, aparecem as casas decimais.")
    private val size by choice("size", "O tamanho dos botões, do número e do espaço.", GiroQuantitySize.entries)
    private val enabled by toggle("enabled", "Desligado, o número não muda.", initial = true)

    @Composable
    override fun Playground() {
        var copies by remember { mutableStateOf(1) }
        var scale by remember { mutableStateOf(1.0) }
        if (decimal) GiroQuantity(scale, { scale = it }, step = 0.25, size = size, enabled = enabled, label = "Escala")
        else GiroQuantity(copies, { copies = it }, size = size, enabled = enabled, label = "Cópias")
    }

    @Composable
    override fun Variations() = Examples {
        Example("Lg") { Copies(12) }
        Example("Sm") { Copies(12, GiroQuantitySize.Sm) }
        Example("No mínimo") { Copies(0) }
        Example("Com casas decimais") {
            var scale by remember { mutableStateOf(1.5) }
            GiroQuantity(scale, { scale = it }, step = 0.25, label = "Escala")
        }
        Example("Com largura fixa") { Copies(7, inputSize = 4) }
        Example("Desabilitado") { GiroQuantity(3, {}, enabled = false, label = "Cópias") }
    }

    @Composable
    private fun Copies(initial: Int, size: GiroQuantitySize = GiroQuantitySize.Lg, inputSize: Int? = null) {
        var copies by remember { mutableStateOf(initial) }
        GiroQuantity(copies, { copies = it }, size = size, inputSize = inputSize, label = "Cópias")
    }
}

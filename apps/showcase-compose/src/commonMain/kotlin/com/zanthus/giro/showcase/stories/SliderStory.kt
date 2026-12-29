package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.widthIn
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroSlider
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story
import kotlin.math.roundToInt

internal object SliderStory : Story("Slider", "Escolhe um valor numa faixa, quando o número exato importa pouco.") {
    private val steps by choice("steps", "As paradas entre as pontas. Sem elas, o valor é livre.", mapOf("0" to 0, "3" to 3, "9" to 9))
    private val hasLabel by toggle("valueLabel", "O valor por extenso, num balão durante o ajuste.", initial = true)
    private val enabled by toggle("enabled", "Desligado, não responde ao toque.", initial = true)

    @Composable
    override fun Playground() = Sample(steps, enabled, hasLabel)

    @Composable
    override fun Variations() {
        Example("Valor livre") { Sample() }
        Example("Com paradas") { Sample(steps = 4) }
        Example("Desabilitado") { Sample(enabled = false) }
    }

    @Composable
    private fun Sample(steps: Int = 0, enabled: Boolean = true, hasLabel: Boolean = true) {
        var value by remember { mutableStateOf(40f) }
        GiroSlider(
            value = value,
            onValueChange = { value = it },
            modifier = Modifier.widthIn(max = 320.dp).semantics { contentDescription = "Opacidade" },
            valueRange = 0f..100f,
            steps = steps,
            valueLabel = if (hasLabel) "${value.roundToInt()}%" else null,
            enabled = enabled,
        )
    }
}

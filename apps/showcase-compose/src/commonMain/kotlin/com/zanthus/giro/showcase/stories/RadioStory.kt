package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import com.zanthus.giro.components.GiroOrientation
import com.zanthus.giro.components.GiroRadioGroup
import com.zanthus.giro.components.GiroRadioItem
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story

internal object RadioStory : Story("Radio", "Escolhe uma opção entre poucas, todas à vista.") {
    private val orientation by choice("orientation", "A direção das opções.", GiroOrientation.entries)
    private val enabled by toggle("enabled", "De cada opção. Aqui, muda a última.", initial = true)
    private var selected by mutableStateOf("png")

    @Composable
    override fun Playground() = GiroRadioGroup(formats(enabled), selected, { selected = it }, named("Formato"), orientation)

    @Composable
    override fun Variations() {
        Example("Vertical") { Sample(GiroOrientation.Vertical) }
        Example("Horizontal") { Sample(GiroOrientation.Horizontal) }
        Example("Com opções desabilitadas") {
            GiroRadioGroup(
                items = listOf(GiroRadioItem(1, "Escolhida", enabled = false), GiroRadioItem(2, "Livre", enabled = false)),
                selected = 1,
                onSelect = {},
                modifier = named("Desabilitadas"),
                orientation = GiroOrientation.Horizontal,
            )
        }
    }

    @Composable
    private fun Sample(orientation: GiroOrientation) {
        var selected by remember { mutableStateOf("svg") }
        GiroRadioGroup(formats(true), selected, { selected = it }, named("Formato"), orientation)
    }

    private fun formats(lastEnabled: Boolean) =
        listOf(GiroRadioItem("svg", "SVG"), GiroRadioItem("png", "PNG"), GiroRadioItem("pdf", "PDF", lastEnabled))

    private fun named(name: String) = Modifier.semantics { contentDescription = name }
}

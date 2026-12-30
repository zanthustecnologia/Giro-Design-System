package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroTimePicker
import com.zanthus.giro.date.GiroTime
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story

internal object TimePickerStory : Story("TimePicker", "Escolhe uma hora do dia em colunas que rolam.") {
    private val title by text("title", "O que se escolhe, no alto da caixa.", "Início da oficina")
    private val is24Hour by toggle("is24Hour", "As horas de 0 a 23. Desligado, de 1 a 12, com AM e PM.", initial = true)

    override val window: @Composable () -> Unit = {
        GiroTimePicker(GiroTime(14, 30), onSelect = {}, onDismiss = {}, title = "Início da oficina", is24Hour = false)
    }

    @Composable
    override fun Playground() = Sample(title, is24Hour)

    @Composable
    override fun Variations() {
        Example("24 horas") { Sample("Início da oficina") }
        Example("12 horas") { Sample("Início da oficina", is24Hour = false) }
    }

    @Composable
    private fun Sample(title: String, is24Hour: Boolean = true) {
        var time by remember { mutableStateOf<GiroTime?>(GiroTime(14, 30)) }
        Opener("Escolher horário", time?.toString()) { close ->
            GiroTimePicker(time, { time = it; close() }, close, title = title, is24Hour = is24Hour)
        }
    }
}

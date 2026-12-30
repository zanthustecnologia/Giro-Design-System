package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroDatePicker
import com.zanthus.giro.date.GiroDate
import com.zanthus.giro.date.GiroDateRange
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story

internal object DatePickerStory : Story("DatePicker", "Escolhe uma data ou um período num calendário.") {
    private val isRange by toggle("Período", "Escolhe o início e o fim, com o GiroDateRange.")
    private val title by text("title", "O que se escolhe, no alto da caixa.", "Data da revisão")
    private val hasLimits by toggle("firstDate", "Só de hoje em diante.")

    override val window: @Composable () -> Unit = {
        GiroDatePicker(GiroDateRange(GiroDate(2026, 3, 11), GiroDate(2026, 3, 24)), onSelectRange = {}, onDismiss = {}, title = "Período da pesquisa")
    }

    @Composable
    override fun Playground() {
        val first = if (hasLimits) GiroDate.today() else GiroDate(2000, 1, 1)
        if (isRange) Range(title, first) else Single(title, first)
    }

    @Composable
    override fun Variations() {
        Example("Uma data") { Single("Data da revisão") }
        Example("Um período") { Range("Período da pesquisa") }
        Example("Só de hoje em diante") { Single("Data de lançamento", GiroDate.today()) }
    }

    @Composable
    private fun Single(title: String, first: GiroDate = GiroDate(2000, 1, 1)) {
        var date by remember { mutableStateOf<GiroDate?>(null) }
        Opener("Escolher data", date?.toString()) { close ->
            GiroDatePicker(date, { date = it; close() }, close, title = title, firstDate = first)
        }
    }

    @Composable
    private fun Range(title: String, first: GiroDate = GiroDate(2000, 1, 1)) {
        var range by remember { mutableStateOf<GiroDateRange?>(null) }
        Opener("Escolher período", range?.let { "${it.start} a ${it.end}" }) { close ->
            GiroDatePicker(range, { range = it; close() }, close, title = title, firstDate = first)
        }
    }
}

package com.zanthus.giro.date

import java.time.LocalDate
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

class GiroDateTest {
    private val LocalDate.giro get() = GiroDate(year, monthValue, dayOfMonth)

    @Test
    fun `a conta de dias e de meses bate com a do Java em dois séculos`() {
        var day = LocalDate.of(1900, 1, 1)
        while (day.year <= 2100) {
            val date = day.giro
            assertEquals(day.dayOfWeek.value % 7, date.weekday, "$day")
            assertEquals(day.lengthOfMonth(), date.asMonth.length, "$day")
            assertEquals(day.plusDays(7).giro, date.plusDays(7), "$day")
            assertEquals(day.minusDays(40).giro, date.plusDays(-40), "$day")
            assertEquals(day.plusMonths(1).giro, date.plusMonths(1), "$day")
            assertEquals(day.minusMonths(13).giro, date.plusMonths(-13), "$day")
            day = day.plusDays(1)
        }
    }

    @Test
    fun `uma data ou uma hora que não existe é recusada`() {
        for (wrong in listOf({ GiroDate(2027, 2, 29) }, { GiroDate(2027, 13, 1) }, { GiroDate(2027, 1, 0) }, { GiroTime(24, 0) }, { GiroTime(0, 60) })) {
            assertFailsWith<IllegalArgumentException> { wrong() }
        }
        assertFailsWith<IllegalArgumentException> { GiroDateRange(GiroDate(2027, 2, 9), GiroDate(2027, 2, 8)) }
    }

    @Test
    fun `o texto sai no formato ISO e a comparação segue o calendário`() {
        assertEquals("2027-02-09", GiroDate(2027, 2, 9).toString())
        assertEquals("09:05", GiroTime(9, 5).toString())
        assertEquals(listOf(GiroDate(2026, 12, 31), GiroDate(2027, 1, 2), GiroDate(2027, 2, 1)), listOf(GiroDate(2027, 2, 1), GiroDate(2027, 1, 2), GiroDate(2026, 12, 31)).sorted())
    }

    @Test
    fun `hoje é a data do aparelho`() = assertEquals(LocalDate.now().giro, GiroDate.today())
}

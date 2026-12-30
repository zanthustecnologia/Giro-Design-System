package com.zanthus.giro.date

/**
 * Um dia do calendário, sem hora nem fuso: o que o seletor de data recebe e devolve.
 *
 * ```kotlin
 * val entrega = GiroDate(2027, 2, 9)
 * LocalDate.of(entrega.year, entrega.month, entrega.day)
 * ```
 *
 * @param month de 1, janeiro, a 12.
 */
public data class GiroDate(public val year: Int, public val month: Int, public val day: Int) : Comparable<GiroDate> {
    init {
        require(year in 1..9999 && month in 1..12 && day in 1..Month(year, month).length) { "GiroDate: $this não existe." }
    }

    override fun compareTo(other: GiroDate): Int = compareValuesBy(this, other, GiroDate::year, GiroDate::month, GiroDate::day)

    /** No formato ISO: `2027-02-09`. */
    override fun toString(): String = "${year.padded(4)}-${month.padded()}-${day.padded()}"

    public companion object {
        /** O dia de hoje, no fuso do aparelho. */
        public fun today(): GiroDate = currentDate()

        internal val first = GiroDate(1900, 1, 1)
        internal val last = GiroDate(2100, 12, 31)
    }
}

/** Um período de dias. O [end] faz parte dele. */
public data class GiroDateRange(public val start: GiroDate, public val end: GiroDate) {
    init {
        require(start <= end) { "GiroDateRange: o fim ($end) vem antes do início ($start)." }
    }

    public operator fun contains(date: GiroDate): Boolean = date in start..end
}

/** Uma hora do dia, de 0:00 a 23:59: o que o seletor de hora recebe e devolve. */
public data class GiroTime(public val hour: Int, public val minute: Int) : Comparable<GiroTime> {
    init {
        require(hour in 0..23 && minute in 0..59) { "GiroTime: $this não existe." }
    }

    override fun compareTo(other: GiroTime): Int = compareValuesBy(this, other, GiroTime::hour, GiroTime::minute)

    /** Em 24 horas: `09:05`. */
    override fun toString(): String = "${hour.padded()}:${minute.padded()}"
}

internal expect fun currentDate(): GiroDate

internal expect fun currentTime(): GiroTime

internal fun Int.padded(length: Int = 2): String = toString().padStart(length, '0')

/** Um mês de um ano, a página do calendário. */
internal data class Month(val year: Int, val month: Int) : Comparable<Month> {
    val length: Int
        get() = when (month) {
            2 -> if (year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)) 29 else 28
            4, 6, 9, 11 -> 30
            else -> 31
        }

    /** O dia da semana do dia 1, com o domingo em 0. */
    val firstWeekday: Int get() = date(1).weekday

    fun date(day: Int): GiroDate = GiroDate(year, month, day)

    operator fun plus(months: Int): Month {
        val index = year * 12 + (month - 1) + months
        return Month(index.floorDiv(12), index.mod(12) + 1)
    }

    override fun compareTo(other: Month): Int = compareValuesBy(this, other, Month::year, Month::month)
}

internal val GiroDate.asMonth: Month get() = Month(year, month)

/** O dia da semana, com o domingo em 0: a conta de Sakamoto. */
internal val GiroDate.weekday: Int
    get() {
        val shift = intArrayOf(0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4)[month - 1]
        val y = if (month < 3) year - 1 else year
        return (y + y / 4 - y / 100 + y / 400 + shift + day) % 7
    }

internal fun GiroDate.plusDays(days: Int): GiroDate {
    var page = asMonth
    var next = day + days
    while (next < 1) {
        page += -1
        next += page.length
    }
    while (next > page.length) {
        next -= page.length
        page += 1
    }
    return page.date(next)
}

/** O mesmo dia noutro mês, ou o último dele: de 31 de janeiro a 28 de fevereiro. */
internal fun GiroDate.plusMonths(months: Int): GiroDate = (asMonth + months).let { it.date(minOf(day, it.length)) }

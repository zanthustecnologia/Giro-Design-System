package com.zanthus.giro.date

import java.util.Calendar

// O java.time pediria o Android 8, e a biblioteca aceita o 7.
internal actual fun currentDate(): GiroDate =
    Calendar.getInstance().let { GiroDate(it[Calendar.YEAR], it[Calendar.MONTH] + 1, it[Calendar.DAY_OF_MONTH]) }

internal actual fun currentTime(): GiroTime = Calendar.getInstance().let { GiroTime(it[Calendar.HOUR_OF_DAY], it[Calendar.MINUTE]) }

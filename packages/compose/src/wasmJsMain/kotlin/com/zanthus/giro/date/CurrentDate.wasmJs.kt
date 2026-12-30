package com.zanthus.giro.date

import kotlin.js.ExperimentalWasmJsInterop

internal actual fun currentDate(): GiroDate = GiroDate(year(), month(), day())

internal actual fun currentTime(): GiroTime = GiroTime(hour(), minute())

@OptIn(ExperimentalWasmJsInterop::class)
private fun year(): Int = js("new Date().getFullYear()")

@OptIn(ExperimentalWasmJsInterop::class)
private fun month(): Int = js("new Date().getMonth() + 1")

@OptIn(ExperimentalWasmJsInterop::class)
private fun day(): Int = js("new Date().getDate()")

@OptIn(ExperimentalWasmJsInterop::class)
private fun hour(): Int = js("new Date().getHours()")

@OptIn(ExperimentalWasmJsInterop::class)
private fun minute(): Int = js("new Date().getMinutes()")

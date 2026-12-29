package com.zanthus.giro.showcase

import androidx.compose.runtime.remember
import androidx.compose.ui.window.Window
import androidx.compose.ui.window.application

internal fun main() = application {
    val location = remember { Location() }
    Window(onCloseRequest = ::exitApplication, title = "Giro Compose") { ShowcaseApp(location) }
}

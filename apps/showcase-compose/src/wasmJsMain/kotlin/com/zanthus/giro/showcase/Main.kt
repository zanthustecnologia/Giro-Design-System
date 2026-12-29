@file:OptIn(ExperimentalComposeUiApi::class, ExperimentalWasmJsInterop::class)

package com.zanthus.giro.showcase

import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport

// O endereço depois do #: #/button/variacoes?theme=dark.
private fun readHash(): String = js("window.location.hash.replace(/^#\\/?/, '')")

private fun writeHash(path: String): Unit = js("window.history.replaceState(null, '', '#/' + path)")

private fun onHashChange(callback: () -> Unit): Unit = js("window.addEventListener('hashchange', () => callback())")

internal fun main() {
    val location = Location()
    location.path = readHash()
    onHashChange { location.path = readHash() }
    ComposeViewport {
        LaunchedEffect(Unit) { snapshotFlow { location.path }.collect(::writeHash) }
        ShowcaseApp(location)
    }
}

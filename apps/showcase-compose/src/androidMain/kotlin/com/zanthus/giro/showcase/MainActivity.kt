package com.zanthus.giro.showcase

import android.graphics.Color
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.rememberSaveable

internal class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            // O endereço volta depois de girar o aparelho.
            val location = rememberSaveable(saver = LocationSaver) { Location() }
            // Os ícones do sistema seguem o tema do showcase, e não o do aparelho.
            LaunchedEffect(location.darkTheme) {
                val bars = SystemBarStyle.auto(Color.TRANSPARENT, Color.TRANSPARENT) { location.darkTheme }
                enableEdgeToEdge(bars, bars)
            }
            ShowcaseApp(location)
        }
    }
}

private val LocationSaver = Saver<Location, String>(save = { it.path }, restore = { path -> Location().also { it.path = path } })

package com.zanthus.giro.components

import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogWindowProvider

@Composable
internal actual fun DialogWindow(onDismiss: () -> Unit, scrim: Color, content: @Composable () -> Unit) =
    Dialog(onDismiss) {
        // No Android, quem escurece o fundo é a janela, sempre com preto: só a opacidade é nossa.
        val window = (LocalView.current.parent as? DialogWindowProvider)?.window
        SideEffect { window?.setDimAmount(scrim.alpha) }
        content()
    }

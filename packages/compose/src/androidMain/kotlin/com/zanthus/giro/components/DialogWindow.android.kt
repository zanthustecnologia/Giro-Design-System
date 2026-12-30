package com.zanthus.giro.components

import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.compose.ui.window.DialogWindowProvider

@Composable
internal actual fun DialogWindow(onDismiss: () -> Unit, scrim: Color, fillsScreen: Boolean, content: @Composable () -> Unit) =
    Dialog(onDismiss, DialogProperties(usePlatformDefaultWidth = !fillsScreen, decorFitsSystemWindows = !fillsScreen)) {
        val window = (LocalView.current.parent as? DialogWindowProvider)?.window
        SideEffect {
            // No Android, quem escurece o fundo é a janela, sempre com preto: só a opacidade é nossa.
            window?.setDimAmount(scrim.alpha)
            // A que ocupa a tela inteira tem a própria animação.
            if (fillsScreen) window?.setWindowAnimations(0)
        }
        content()
    }

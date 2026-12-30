package com.zanthus.giro.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties

@Composable
internal actual fun DialogWindow(onDismiss: () -> Unit, scrim: Color, fillsScreen: Boolean, content: @Composable () -> Unit) =
    Dialog(onDismiss, DialogProperties(usePlatformDefaultWidth = !fillsScreen, usePlatformInsets = !fillsScreen, scrimColor = scrim), content)

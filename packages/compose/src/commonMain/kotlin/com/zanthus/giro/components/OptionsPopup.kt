package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.window.Popup
import androidx.compose.ui.window.PopupProperties
import com.zanthus.giro.tokens.GiroAutocompleteSpec
import com.zanthus.giro.tokens.GiroMenuSpec

/**
 * As opções de um campo, embaixo da caixa dele e na superfície do menu. Fica no mesmo `Box` da caixa.
 *
 * @param takesFocus `false` quando o teclado continua no campo.
 * @param content a lista. O modificador que recebe tem a largura da caixa.
 */
@Composable
internal fun BoxScope.OptionsPopup(open: Boolean, onDismiss: () -> Unit, takesFocus: Boolean, content: @Composable (Modifier) -> Unit) {
    var width by remember { mutableIntStateOf(0) }
    Box(Modifier.matchParentSize().onSizeChanged { width = it.width })
    if (!open) return
    Popup(
        popupPositionProvider = rememberPopupPosition(GiroSide.Bottom, GiroAlign.Start, GiroAutocompleteSpec.offset),
        onDismissRequest = onDismiss,
        properties = PopupProperties(focusable = takesFocus),
    ) {
        Box(Modifier.menuSurface().padding(GiroMenuSpec.borderWidth)) {
            content(Modifier.width(with(LocalDensity.current) { width.toDp() } - GiroMenuSpec.borderWidth * 2))
        }
    }
}

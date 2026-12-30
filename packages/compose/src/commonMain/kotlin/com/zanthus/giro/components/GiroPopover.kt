package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.window.Popup
import androidx.compose.ui.window.PopupProperties
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroPopoverSpec
import com.zanthus.giro.tokens.GiroTokens

/**
 * Uma caixa flutuante ao lado de um elemento, com o conteúdo que o app quiser.
 *
 * ```kotlin
 * var aberto by remember { mutableStateOf(false) }
 * GiroPopover(
 *     open = aberto,
 *     onDismiss = { aberto = false },
 *     content = { Text("Revisado em março.", Modifier.padding(GiroTokens.spaceInsetMd)) },
 *     side = GiroSide.Bottom,
 * ) {
 *     GiroButton("Detalhes", onClick = { aberto = true })
 * }
 * ```
 *
 * Fecha no toque fora, no voltar do Android e com Esc. Para uma dica curta, use o [GiroTooltip]; para uma lista de
 * ações, o [GiroMenu].
 *
 * @param onDismiss pede para fechar: mude o [open].
 * @param content o que vai na caixa. O recuo é dele.
 * @param side o lado do [anchor] em que a caixa abre. Sem espaço, vai para o oposto.
 * @param gap a folga até o [anchor].
 * @param takesFocus `false` para a caixa que acompanha o que se faz no [anchor], como sugestões ao digitar: o
 * teclado continua nele, e a caixa só fecha pelo [open].
 */
@Composable
public fun GiroPopover(
    open: Boolean,
    onDismiss: () -> Unit,
    content: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    side: GiroSide = GiroSide.Left,
    align: GiroAlign = GiroAlign.Start,
    gap: Dp = GiroTokens.spaceGapXs,
    takesFocus: Boolean = true,
    anchor: @Composable () -> Unit,
) {
    val spec = GiroPopoverSpec(GiroTheme.colors)
    val shape = RoundedCornerShape(GiroPopoverSpec.radius)
    Box {
        anchor()
        if (open) {
            Popup(
                popupPositionProvider = rememberPopupPosition(side, align, gap),
                onDismissRequest = onDismiss,
                properties = PopupProperties(focusable = takesFocus, dismissOnBackPress = takesFocus, dismissOnClickOutside = takesFocus),
            ) {
                Box(modifier.appears().floating(spec.background, shape).clip(shape)) { content() }
            }
        }
    }
}

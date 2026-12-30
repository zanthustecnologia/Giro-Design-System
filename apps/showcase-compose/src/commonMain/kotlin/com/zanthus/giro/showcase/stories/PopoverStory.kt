package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.paneTitle
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroAlign
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonSize
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroPopover
import com.zanthus.giro.components.GiroSide
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens

internal object PopoverStory : Story("Popover", "Uma caixa flutuante ao lado de um elemento, com o conteúdo que o app quiser.") {
    private val side by choice("side", "O lado em que abre. Sem espaço, vai para o oposto.", listOf(GiroSide.Bottom, GiroSide.Top, GiroSide.Right, GiroSide.Left))
    private val align by choice("align", "O alinhamento ao longo do lado.", GiroAlign.entries)
    private val takesFocus by toggle("takesFocus", "Desligado, o teclado continua no botão, e só ele fecha a caixa.", initial = true)

    override val window: @Composable () -> Unit = {
        GiroPopover(open = true, onDismiss = {}, content = { Summary {} }, side = GiroSide.Bottom) {}
    }

    @Composable
    override fun Playground() = Sample("Resumo", side, align, takesFocus)

    @Composable
    override fun Variations() {
        Example("Nos quatro lados") {
            Examples {
                Sample("Embaixo", GiroSide.Bottom)
                Sample("Em cima", GiroSide.Top)
                Sample("À direita", GiroSide.Right)
                Sample("À esquerda", GiroSide.Left)
            }
        }
    }

    @Composable
    private fun Sample(text: String, side: GiroSide, align: GiroAlign = GiroAlign.Start, takesFocus: Boolean = true) {
        var open by remember { mutableStateOf(false) }
        GiroPopover(open, { open = false }, content = { Summary { open = false } }, side = side, align = align, takesFocus = takesFocus) {
            GiroButton(text, onClick = { open = !open }, variant = GiroButtonVariant.Outlined)
        }
    }

    @Composable
    private fun Summary(onClose: () -> Unit) = Column(
        Modifier.semantics { paneTitle = "Resumo" }.widthIn(max = 280.dp).padding(GiroTokens.spaceInsetMd),
        Arrangement.spacedBy(GiroTokens.spaceStackSm),
    ) {
        Text("Mapa da jornada", style = GiroTheme.typography.titleSmall)
        Text("Seis pessoas revisaram, e duas pediram mudanças.", style = GiroTheme.typography.bodyMedium)
        GiroButton("Entendi", onClose, size = GiroButtonSize.Sm)
    }
}

package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroAlign
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroSide
import com.zanthus.giro.components.GiroTooltip
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story

internal object TooltipStory : Story("Tooltip", "Explica um elemento da tela em poucas palavras.") {
    private val text by text("text", "A dica.", "Vale para todas as telas")
    private val side by choice("side", "O lado em que aparece. Sem espaço, vai para o oposto.", listOf(GiroSide.Bottom, GiroSide.Top, GiroSide.Right, GiroSide.Left))
    private val align by choice("align", "O alinhamento com o elemento.", GiroAlign.entries)
    private val maxWidth by choice("maxWidth", "O texto que não cabe quebra a linha.", mapOf("Sem limite" to Dp.Unspecified, "160" to 160.dp))
    private val enabled by toggle("enabled", "Desligada, a dica não abre.", initial = true)

    @Composable
    override fun Playground() = GiroTooltip(text, side = side, align = align, maxWidth = maxWidth, enabled = enabled) {
        GiroButton("Publicar", onClick = {})
    }

    @Composable
    override fun Variations() {
        Example("Pare o mouse em cima, chegue pelo teclado ou, no toque, segure") {
            Examples {
                GiroSide.entries.forEach { side ->
                    GiroTooltip("Do lado ${side.name}", side = side, align = GiroAlign.Center) {
                        GiroButton(side.name, onClick = {}, variant = GiroButtonVariant.Outlined)
                    }
                }
            }
        }
    }
}

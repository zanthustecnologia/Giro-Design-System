package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.width
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonSize
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroCard
import com.zanthus.giro.components.GiroCardVariant
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroCardSpec
import com.zanthus.giro.tokens.GiroTokens

private val CardWidth = Modifier.width(300.dp)

internal object CardStory : Story("Card", "Agrupa o conteúdo de um assunto só. Pode ser clicável por inteiro.") {
    private val title by text("Título do exemplo", "A primeira linha do conteúdo.", "Biblioteca de ícones")
    private val subtitle by text("Texto do exemplo", "A segunda linha do conteúdo.", "Revisada em 12/11")
    private val variant by choice(
        "variant",
        "Outlined: fundo da superfície, com borda. Filled: fundo rebaixado, sem borda.",
        GiroCardVariant.entries,
    )
    private val clickable by toggle("onClick", "Com uma ação, o card inteiro responde ao toque, e a borda fica da marca no hover e no foco.")
    private val radius by choice(
        "radius",
        "O raio do canto, de um token. O padrão é 8; mude só quando o layout pedir.",
        mapOf(
            "8 (padrão)" to GiroCardSpec.radius,
            "4" to GiroTokens.radiusXs,
            "12" to GiroTokens.radiusMd,
            "16" to GiroTokens.radiusLg,
            "24" to GiroTokens.radiusXl,
        ),
    )

    @Composable
    override fun Playground() {
        GiroCard(CardWidth, variant, onClick = if (clickable) ({}) else null, radius = radius) { Content(title, subtitle) }
    }

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Example("Outlined") { GiroCard(CardWidth) { Content("Biblioteca de ícones", "Revisada em 12/11") } }
        Example("Filled") { GiroCard(CardWidth, GiroCardVariant.Filled) { Content("Paleta de cores", "Fundo rebaixado, sem borda") } }
        Example("Clicável") { GiroCard(CardWidth, onClick = {}) { Content("Tipografia", "Toque para ver os estilos") } }
        Example("Com ações") {
            GiroCard(CardWidth) {
                Content("Protótipo", "Aguardando revisão")
                Spacer(Modifier.height(GiroTokens.spaceStackMd))
                Examples {
                    GiroButton("Revisar", onClick = {}, size = GiroButtonSize.Sm)
                    GiroButton("Adiar", onClick = {}, size = GiroButtonSize.Sm, variant = GiroButtonVariant.Outlined)
                }
            }
        }
    }

    @Composable
    private fun Content(title: String, subtitle: String) = Column(verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStack2xs)) {
        Text(title, style = GiroTheme.typography.titleMedium)
        Text(subtitle, color = GiroTheme.colors.textSecondary)
    }
}

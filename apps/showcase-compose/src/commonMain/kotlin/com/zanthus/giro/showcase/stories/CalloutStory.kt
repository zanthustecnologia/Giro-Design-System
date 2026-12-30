package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.widthIn
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroCallout
import com.zanthus.giro.components.GiroCalloutVariant
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

private val CalloutWidth = Modifier.widthIn(max = 400.dp)

internal object CalloutStory : Story("Callout", "Um aviso que faz parte da página.") {
    private val text by text("text", "O aviso.", "O protótipo mudou depois do último teste com usuários.")
    private val title by text("title", "O assunto, acima do texto.", "Teste de novo")
    private val variant by choice("variant", "O assunto do aviso, que escolhe a cor do fundo.", GiroCalloutVariant.entries)
    private val icon by toggle("icon", "Um ícone à esquerda, na cor do texto.", initial = true)
    private val dismiss by toggle("onDismiss", "Com ele, aparece o botão de fechar.", initial = true)

    @Composable
    override fun Playground() {
        var visible by remember { mutableStateOf(true) }
        if (visible) {
            GiroCallout(
                text = text,
                title = title.ifEmpty { null },
                variant = variant,
                icon = if (icon) ({ Icon(ShowcaseIcons.Info24Regular, null) }) else null,
                onDismiss = if (dismiss) ({ visible = false }) else null,
            )
        } else {
            GiroButton("Mostrar de novo", onClick = { visible = true })
        }
    }

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Example("Neutral") { GiroCallout("A biblioteca tem 38 componentes.", CalloutWidth) }
        Example("Brand, com ícone") {
            GiroCallout("Convide a equipe para comentar o protótipo.", CalloutWidth, variant = GiroCalloutVariant.Brand, icon = { Icon(ShowcaseIcons.Info24Regular, null) })
        }
        Example("Success, com título") {
            GiroCallout(
                "Oito de dez pessoas acharam o botão.",
                CalloutWidth,
                title = "Teste concluído",
                variant = GiroCalloutVariant.Success,
                icon = { Icon(ShowcaseIcons.CheckmarkCircle24Regular, null) },
            )
        }
        Example("Alert, com fechar") {
            GiroCallout(
                "O contraste do texto está abaixo de 4,5:1.",
                CalloutWidth,
                title = "Confira as cores",
                variant = GiroCalloutVariant.Alert,
                icon = { Icon(ShowcaseIcons.Warning24Regular, null) },
                onDismiss = {},
            )
        }
    }
}

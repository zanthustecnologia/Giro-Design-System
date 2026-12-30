package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.widthIn
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroTextArea
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story

private val FieldWidth = Modifier.widthIn(max = 320.dp)
private const val MAX_LENGTH = 200

internal object TextAreaStory : Story("TextArea", "Recebe um texto longo, de várias linhas.") {
    private var value by text("value", "O texto do campo.")
    private val label by text("label", "O rótulo, acima do campo.", "Observações")
    private val placeholder by text("placeholder", "Um exemplo do que escrever, que some ao digitar.", "O que mudou nesta versão")
    private val helperText by text("helperText", "A ajuda, abaixo do campo.", "Aparece no histórico.")
    private val errorMessage by text("errorMessage", "Com uma mensagem, o campo fica inválido, e ela toma o lugar da ajuda.")
    private val required by toggle("required", "Mostra o asterisco no rótulo. Quem valida é o app.")
    private val enabled by toggle("enabled", "Desligado, não aceita texto.", initial = true)
    private val showCounter by toggle("showCounter", "Mostra quantos caracteres foram escritos. Precisa do maxLength.", initial = true)

    @Composable
    override fun Playground() = GiroTextArea(
        value = value,
        onValueChange = { value = it },
        modifier = FieldWidth,
        label = label.ifEmpty { null },
        placeholder = placeholder.ifEmpty { null },
        helperText = helperText.ifEmpty { null },
        errorMessage = errorMessage.ifEmpty { null },
        required = required,
        enabled = enabled,
        maxLength = MAX_LENGTH,
        showCounter = showCounter,
    )

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Sample("", "Vazio", placeholder = "O que mudou nesta versão")
        Sample("O botão de publicar foi para o alto da tela, ao lado do título, e o menu ficou menor.", "Com contador", helperText = "Aparece no histórico.", maxLength = MAX_LENGTH)
        Sample("Mudou", "Com erro", errorMessage = "Conte um pouco mais.")
        Sample("O menu ficou menor.", "Desabilitado", enabled = false)
        Sample("Uma\nDuas\nTrês\nQuatro\nCinco", "Até quatro linhas", maxLines = 4)
    }

    @Composable
    private fun Sample(
        initial: String,
        label: String,
        placeholder: String? = null,
        helperText: String? = null,
        errorMessage: String? = null,
        enabled: Boolean = true,
        maxLength: Int? = null,
        maxLines: Int = Int.MAX_VALUE,
    ) {
        var value by remember { mutableStateOf(initial) }
        GiroTextArea(
            value = value,
            onValueChange = { value = it },
            modifier = FieldWidth,
            label = label,
            placeholder = placeholder,
            helperText = helperText,
            errorMessage = errorMessage,
            enabled = enabled,
            maxLength = maxLength,
            showCounter = true,
            maxLines = maxLines,
        )
    }
}

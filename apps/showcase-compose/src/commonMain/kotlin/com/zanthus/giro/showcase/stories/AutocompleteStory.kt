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
import com.zanthus.giro.components.GiroAutocomplete
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story

private val FieldWidth = Modifier.widthIn(max = 320.dp)
private val methods = listOf(
    "Análise heurística", "Benchmark", "Card sorting", "Entrevista", "Grupo focal", "Mapa da jornada", "Mapa de empatia",
    "Persona", "Protótipo de papel", "Questionário", "Teste A/B", "Teste de árvore", "Teste de usabilidade",
)

internal object AutocompleteStory : Story("Autocomplete", "Um campo de texto que sugere opções enquanto se digita.") {
    private var value by text("value", "O texto do campo. Digite “te” no exemplo para ver a lista.")
    private val label by text("label", "O rótulo, acima do campo.", "Método")
    private val placeholder by text("placeholder", "Um exemplo do que escrever, que some ao digitar.", "Teste de usabilidade")
    private val helperText by text("helperText", "A ajuda, abaixo do campo.", "Digite para ver as sugestões.")
    private val errorMessage by text("errorMessage", "Com uma mensagem, o campo fica inválido, e ela toma o lugar da ajuda.")
    private val required by toggle("required", "Mostra o asterisco no rótulo. Quem valida é o app.")
    private val enabled by toggle("enabled", "Desligado, não aceita texto.", initial = true)

    @Composable
    override fun Playground() = GiroAutocomplete(
        value = value,
        onValueChange = { value = it },
        options = suggestions(value),
        onSelect = {},
        modifier = FieldWidth,
        label = label.ifEmpty { null },
        placeholder = placeholder.ifEmpty { null },
        helperText = helperText.ifEmpty { null },
        errorMessage = errorMessage.ifEmpty { null },
        required = required,
        enabled = enabled,
    )

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Sample("", "Vazio", placeholder = "Teste de usabilidade")
        Sample("Mapa da jornada", "Preenchido")
        Sample("Mapa", "Com erro", errorMessage = "Escolha um método da lista.")
        Sample("Persona", "Desabilitado", enabled = false)
    }

    @Composable
    private fun Sample(initial: String, label: String, placeholder: String? = null, errorMessage: String? = null, enabled: Boolean = true) {
        var value by remember { mutableStateOf(initial) }
        GiroAutocomplete(
            value = value,
            onValueChange = { value = it },
            options = suggestions(value),
            onSelect = {},
            modifier = FieldWidth,
            label = label,
            placeholder = placeholder,
            errorMessage = errorMessage,
            enabled = enabled,
        )
    }

    private fun suggestions(text: String) = methods.filter { it.contains(text, ignoreCase = true) }
}

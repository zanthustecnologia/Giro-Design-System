package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.widthIn
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroFile
import com.zanthus.giro.components.GiroFileUpload
import com.zanthus.giro.components.GiroFileUploadState
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme

private val AreaWidth = Modifier.widthIn(max = 360.dp)

internal object FileUploadStory : Story("FileUpload", "A área para enviar arquivos, com a miniatura de cada um. O seletor é do app: aqui, cada toque põe um arquivo de exemplo.") {
    private val prompt by text("description", "O que fazer, na área vazia.", "Toque para escolher os arquivos")
    private val helperText by text("helperText", "A ajuda, abaixo da área.", "Imagens ou PDF, até 5 MB.")
    private val errorMessage by text("errorMessage", "O erro do app, no lugar da ajuda.")
    private val multiple by toggle("multiple", "Aceita vários. Desligado, um novo troca o anterior.", initial = true)
    private val hasLimit by toggle("maxFiles", "No máximo três arquivos.")
    private val onlyImages by toggle("accept", "Só imagens: o PDF do exemplo é recusado.")
    private val enabled by toggle("enabled", "Desligada, não abre o seletor nem remove.", initial = true)

    @Composable
    override fun Playground() = key(multiple, hasLimit, onlyImages) {
        val state = remember {
            GiroFileUploadState(if (onlyImages) listOf("image/*") else emptyList(), multiple, maxFiles = if (hasLimit) 3 else null)
        }
        Area(state, prompt, helperText.ifEmpty { null }, errorMessage.ifEmpty { null }, enabled)
    }

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Area(remember { GiroFileUploadState(multiple = true) })
        Area(remember { GiroFileUploadState(multiple = true, files = listOf(sample(0), sample(1), sample(2))) })
        Area(remember { GiroFileUploadState(accept = listOf("image/*")).apply { add(listOf(sample(1))) } }, helperText = "Só imagens.")
        Area(remember { GiroFileUploadState(files = listOf(sample(0))) }, errorMessage = "O envio falhou. Tente de novo.")
        Area(remember { GiroFileUploadState(files = listOf(sample(1))) }, enabled = false)
    }

    @Composable
    private fun Area(
        state: GiroFileUploadState,
        description: String = "Toque para escolher os arquivos",
        helperText: String? = "Imagens ou PDF, até 5 MB.",
        errorMessage: String? = null,
        enabled: Boolean = true,
    ) {
        val next = remember { intArrayOf(state.files.size) }
        GiroFileUpload(state, { state.add(listOf(sample(next[0]++))) }, description, AreaWidth, helperText, errorMessage, enabled = enabled)
    }

    private fun sample(index: Int) = when (index % 3) {
        0 -> GiroFile("capa.png", image = photo)
        1 -> GiroFile("relatorio-da-pesquisa.pdf")
        else -> GiroFile("notas.pdf")
    }

    // Faz o papel da foto, para o exemplo não depender da rede.
    private val photo = @Composable {
        Box(Modifier.background(Brush.linearGradient(listOf(GiroTheme.colors.surfaceBrandSubtle, GiroTheme.colors.interactivePrimaryDefault))))
    }
}

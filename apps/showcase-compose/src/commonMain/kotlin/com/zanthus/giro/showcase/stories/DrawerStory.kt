package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroDrawer
import com.zanthus.giro.components.GiroTextField
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.tokens.GiroDrawerSpec
import com.zanthus.giro.tokens.GiroTokens

internal object DrawerStory : Story("Drawer", "O painel que abre pela direita, para um detalhe ou um formulário.") {
    private val title by text("title", "O título, ao lado do botão de fechar.", "Detalhes do artefato")
    private val hasHeader by toggle("headerContent", "Algo entre o título e o fechar.")
    private val hasFooter by toggle("footer", "O rodapé, fixo embaixo do conteúdo.", initial = true)

    override val window: @Composable () -> Unit = { Details(open = true, onDismiss = {}) }

    @Composable
    override fun Playground() = Sample { open, close -> Details(open, close, title, hasHeader, hasFooter) }

    @Composable
    override fun Variations() {
        Example("Com rodapé") { Sample { open, close -> Details(open, close) } }
        Example("Conteúdo longo, que rola") {
            Sample { open, close ->
                GiroDrawer(open, close, "Histórico") { repeat(60) { Text("Revisão ${60 - it}") } }
            }
        }
    }

    @Composable
    private fun Sample(drawer: @Composable (open: Boolean, close: () -> Unit) -> Unit) {
        var open by remember { mutableStateOf(false) }
        GiroButton("Abrir painel", onClick = { open = true }, variant = GiroButtonVariant.Outlined)
        drawer(open) { open = false }
    }

    @Composable
    private fun Details(open: Boolean, onDismiss: () -> Unit, title: String = "Detalhes do artefato", hasHeader: Boolean = false, hasFooter: Boolean = true) {
        var name by remember { mutableStateOf("Mapa da jornada") }
        GiroDrawer(
            open = open,
            onDismiss = onDismiss,
            title = title,
            headerContent = if (hasHeader) ({ GiroButton("Limpar", onClick = { name = "" }, variant = GiroButtonVariant.Text) }) else null,
            footer = if (hasFooter) ({ GiroButton("Salvar", onDismiss, Modifier.padding(GiroDrawerSpec.padding), fullWidth = true) }) else null,
        ) {
            Column(verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStackMd)) {
                Text("Criado em março, na segunda revisão.")
                GiroTextField(name, { name = it }, label = "Nome")
            }
        }
    }
}

package com.zanthus.giro.showcase.stories

import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import com.zanthus.giro.components.GiroBottomSheet
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroRadioGroup
import com.zanthus.giro.components.GiroRadioItem
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story

internal object BottomSheetStory : Story("BottomSheet", "Uma folha que sobe da borda de baixo, para escolher ou preencher algo curto.") {
    private val title by text("title", "O título, com o botão de fechar ao lado. Vazio, só a alça.", "Ordenar por")
    private val hasHeader by toggle("headerContent", "Algo entre o título e o fechar.")
    private val hasActions by toggle("actions", "Os botões embaixo do conteúdo.", initial = true)

    override val window: @Composable () -> Unit = { Order(open = true, onDismiss = {}) }

    @Composable
    override fun Playground() = Sample("Abrir folha") { open, close -> Order(open, close, title.ifEmpty { null }, hasHeader, hasActions) }

    @Composable
    override fun Variations() {
        Example("Título, conteúdo e ações") { Sample("Ordenar") { open, close -> Order(open, close) } }
        Example("Só o conteúdo") { Sample("Ordenar") { open, close -> Order(open, close, title = null, hasActions = false) } }
        Example("Conteúdo longo, que rola") {
            Sample("Ler as notas") { open, close ->
                GiroBottomSheet(open, close, title = "Notas da pesquisa") {
                    repeat(30) { Text("Nota ${it + 1}: a pessoa achou a cor antes do nome.") }
                }
            }
        }
    }

    @Composable
    private fun Sample(text: String, sheet: @Composable (open: Boolean, close: () -> Unit) -> Unit) {
        var open by remember { mutableStateOf(false) }
        GiroButton(text, onClick = { open = true }, variant = GiroButtonVariant.Outlined)
        sheet(open) { open = false }
    }

    @Composable
    private fun Order(open: Boolean, onDismiss: () -> Unit, title: String? = "Ordenar por", hasHeader: Boolean = false, hasActions: Boolean = true) {
        var order by remember { mutableStateOf("Mais recentes") }
        GiroBottomSheet(
            open = open,
            onDismiss = onDismiss,
            title = title,
            headerContent = if (hasHeader) ({ GiroButton("Limpar", onClick = { order = "Mais recentes" }, variant = GiroButtonVariant.Text) }) else null,
            actions = if (hasActions) ({
                GiroButton("Cancelar", onDismiss, Modifier.weight(1f), GiroButtonVariant.Outlined)
                GiroButton("Aplicar", onDismiss, Modifier.weight(1f))
            }) else null,
        ) {
            GiroRadioGroup(listOf("Mais recentes", "Nome", "Autoria").map { GiroRadioItem(it, it) }, order, { order = it })
        }
    }
}

package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroDialog
import com.zanthus.giro.components.GiroTextField
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story

internal object DialogStory : Story("Dialog", "Uma pergunta ou um aviso que para a tela até a pessoa responder.") {
    private val title by text("title", "A pergunta ou o aviso.", "Excluir o protótipo?")
    private val text by text("text", "O que acontece depois da resposta.", "Quem tem o link deixa de abrir. Esta ação não pode ser desfeita.")
    private val primary by text("primaryAction", "O botão principal, com o que ele faz.", "Excluir")
    private val secondary by text("secondaryAction", "O segundo botão. Vazio, há um só.", "Cancelar")

    override val window: @Composable () -> Unit = { Delete(onAnswer = {}) }

    @Composable
    override fun Playground() {
        var answer by remember { mutableStateOf<String?>(null) }
        Opener("Abrir diálogo", answer) { close ->
            GiroDialog(
                title = title,
                primaryAction = primary,
                onPrimaryAction = { answer = primary; close() },
                onDismiss = close,
                text = text.ifEmpty { null },
                secondaryAction = secondary.ifEmpty { null },
            )
        }
    }

    @Composable
    override fun Variations() {
        Example("Uma pergunta") {
            var answer by remember { mutableStateOf<String?>(null) }
            Opener("Excluir", answer) { close -> Delete { answer = it; close() } }
        }
        Example("Um aviso, com um botão só") {
            Opener("Compartilhar", "O link vale por um dia") { close ->
                GiroDialog("Link copiado", "Entendi", onPrimaryAction = close, onDismiss = close, text = "Quem tiver o link abre o protótipo até amanhã.")
            }
        }
        Example("Com um campo") {
            var name by remember { mutableStateOf("Tela de início") }
            Opener("Renomear", name) { close ->
                var typed by remember { mutableStateOf(name) }
                GiroDialog("Renomear o protótipo", "Salvar", onPrimaryAction = { name = typed; close() }, onDismiss = close, secondaryAction = "Cancelar") {
                    GiroTextField(typed, { typed = it }, label = "Nome")
                }
            }
        }
    }

    @Composable
    private fun Delete(onAnswer: (String) -> Unit) = GiroDialog(
        title = "Excluir o protótipo?",
        primaryAction = "Excluir",
        onPrimaryAction = { onAnswer("Excluído") },
        onDismiss = { onAnswer("Mantido") },
        text = "Quem tem o link deixa de abrir. Esta ação não pode ser desfeita.",
        secondaryAction = "Cancelar",
    )
}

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
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroTextField
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

private val FieldWidth = Modifier.widthIn(max = 320.dp)

internal object TextFieldStory : Story("TextField", "Recebe um texto curto, de uma linha.") {
    private var value by text("value", "O texto do campo.")
    private val label by text("label", "O rótulo, acima do campo.", "E-mail")
    private val placeholder by text("placeholder", "Um exemplo do que escrever, que some ao digitar.", "nome@giro.com")
    private val helperText by text("helperText", "A ajuda, abaixo do campo.", "Usado para entrar.")
    private val errorMessage by text("errorMessage", "Com uma mensagem, o campo fica inválido, e ela toma o lugar da ajuda.")
    private val required by toggle("required", "Mostra o asterisco no rótulo. Quem valida é o app.")
    private val enabled by toggle("enabled", "Desligado, não aceita texto.", initial = true)
    private val icon by toggle("icon", "Um ícone à direita. Com foco e texto, o limpar toma o lugar dele.")

    @Composable
    override fun Playground() = GiroTextField(
        value = value,
        onValueChange = { value = it },
        modifier = FieldWidth,
        label = label.ifEmpty { null },
        placeholder = placeholder.ifEmpty { null },
        helperText = helperText.ifEmpty { null },
        errorMessage = errorMessage.ifEmpty { null },
        required = required,
        enabled = enabled,
        icon = if (icon) ({ Icon(ShowcaseIcons.Mail20Regular, null) }) else null,
    )

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Sample("", "Vazio", placeholder = "nome@giro.com")
        Sample("ana@giro.com", "Preenchido, com ícone", icon = true)
        Sample("", "Obrigatório", helperText = "Usado para entrar.", required = true)
        Sample("ana@", "Com erro", errorMessage = "Complete o endereço de e-mail.")
        Sample("ana@giro.com", "Desabilitado", helperText = "Fale com o administrador para mudar.", enabled = false)
        Sample("segredo", "Senha", visualTransformation = PasswordVisualTransformation())
    }

    @Composable
    private fun Sample(
        initial: String,
        label: String,
        placeholder: String? = null,
        helperText: String? = null,
        errorMessage: String? = null,
        required: Boolean = false,
        enabled: Boolean = true,
        icon: Boolean = false,
        visualTransformation: VisualTransformation = VisualTransformation.None,
    ) {
        var value by remember { mutableStateOf(initial) }
        GiroTextField(
            value = value,
            onValueChange = { value = it },
            modifier = FieldWidth,
            label = label,
            placeholder = placeholder,
            helperText = helperText,
            errorMessage = errorMessage,
            required = required,
            enabled = enabled,
            icon = if (icon) ({ Icon(ShowcaseIcons.Mail20Regular, null) }) else null,
            visualTransformation = visualTransformation,
        )
    }
}

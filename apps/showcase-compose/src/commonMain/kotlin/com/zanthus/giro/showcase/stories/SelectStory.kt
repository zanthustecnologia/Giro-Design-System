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
import com.zanthus.giro.components.GiroSelect
import com.zanthus.giro.components.GiroSelectItem
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

private val FieldWidth = Modifier.widthIn(max = 320.dp)

internal object SelectStory : Story("Select", "Um campo para escolher uma ou várias opções de uma lista.") {
    private val label by text("label", "O rótulo, acima do campo.", "Papel")
    private val placeholder by text("placeholder", "O que aparece sem nada escolhido.", "Escolha o papel")
    private val helperText by text("helperText", "A ajuda, abaixo do campo.", "Define o que a pessoa pode mudar.")
    private val errorMessage by text("errorMessage", "Com uma mensagem, o campo fica inválido, e ela toma o lugar da ajuda.")
    private val required by toggle("required", "Mostra o asterisco no rótulo. Quem valida é o app.")
    private val enabled by toggle("enabled", "Desligado, não abre.", initial = true)
    private val anchored by toggle("anchored", "Preso ao campo, para janelas largas, em vez de na folha de baixo.")
    private val isMultiple by toggle("Várias escolhas", "Com um conjunto no selectedValues, cada opção tem uma caixa.")
    private val hasIcon by toggle("icon", "Um ícone em cada opção.")
    private val hasSubtext by toggle("subtext", "Uma segunda linha em cada opção.")

    @Composable
    override fun Playground() {
        var one by remember { mutableStateOf<String?>(null) }
        var many by remember { mutableStateOf(emptySet<String>()) }
        val items = roles(hasIcon, hasSubtext)
        val (label, placeholder, helper, error) = listOf(label, placeholder, helperText, errorMessage).map { it.ifEmpty { null } }
        if (isMultiple) {
            GiroSelect(items, many, { many = it }, FieldWidth, label, placeholder, helper, error, required, enabled, anchored)
        } else {
            GiroSelect(items, one, { one = it }, FieldWidth, label, placeholder, helper, error, required, enabled, anchored)
        }
    }

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Sample("Vazio", null)
        Sample("Preso ao campo", "Leitura", anchored = true)
        Sample("Com ícone e segunda linha", "Edição", hasIcon = true, hasSubtext = true)
        var many by remember { mutableStateOf(setOf("Leitura", "Edição", "Administração")) }
        GiroSelect(roles(), many, { many = it }, FieldWidth, label = "Várias escolhas")
        Sample("Com erro", null, errorMessage = "Escolha um papel.")
        Sample("Desabilitado", "Leitura", enabled = false)
    }

    @Composable
    private fun Sample(
        label: String,
        initial: String?,
        errorMessage: String? = null,
        enabled: Boolean = true,
        anchored: Boolean = false,
        hasIcon: Boolean = false,
        hasSubtext: Boolean = false,
    ) {
        var value by remember { mutableStateOf(initial) }
        GiroSelect(
            items = roles(hasIcon, hasSubtext),
            selected = value,
            onSelectedChange = { value = it },
            modifier = FieldWidth,
            label = label,
            placeholder = "Escolha o papel",
            errorMessage = errorMessage,
            enabled = enabled,
            anchored = anchored,
        )
    }

    private fun roles(hasIcon: Boolean = false, hasSubtext: Boolean = false): List<GiroSelectItem<String>> = listOf(
        Triple("Leitura", "Vê e comenta", ShowcaseIcons.Person20Regular),
        Triple("Edição", "Também muda os arquivos", ShowcaseIcons.Folder20Regular),
        Triple("Administração", "Também convida pessoas", ShowcaseIcons.Mail20Regular),
    ).map { (name, description, icon) ->
        GiroSelectItem(name, name, description.takeIf { hasSubtext }, if (hasIcon) ({ Icon(icon, contentDescription = null) }) else null)
    }
}

package com.zanthus.giro.showcase.stories

import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroCheckbox
import com.zanthus.giro.components.GiroFilter
import com.zanthus.giro.components.GiroFilterItem
import com.zanthus.giro.date.GiroDate
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

private enum class Kind { Várias, Uma, Data, Conjunto }

internal object FilterStory : Story("Filter", "Um botão que abre a escolha de um filtro e mostra o que vale agora.") {
    private val kind by choice("Tipo", "O que se escolhe: várias opções, uma, uma data ou um conjunto de filtros do app.", Kind.entries)
    private val text by text("text", "O texto do botão enquanto nada foi escolhido.", "Etiquetas")
    private val title by text("title", "O título da folha. Vazio, vale o text.")
    private val variant by choice(
        "variant",
        "A ênfase do botão, como no Button.",
        listOf(GiroButtonVariant.Outlined, GiroButtonVariant.Filled, GiroButtonVariant.Text),
    )
    private val hasIcon by toggle("icon", "Um ícone antes do texto.")
    private val enableSearch by toggle("enableSearch", "A busca acima da lista. Sem escolher, aparece com mais de quatro itens.", initial = true)
    private val placeholder by text("placeholder", "O texto da busca vazia.", "Buscar etiqueta")
    private val enabled by toggle("enabled", "Desligado, não abre.", initial = true)

    @Composable
    override fun Playground() {
        val title = title.ifEmpty { text }
        val icon: (@Composable () -> Unit)? = if (hasIcon) ({ Icon(ShowcaseIcons.Color24Regular, contentDescription = null) }) else null
        when (kind) {
            Kind.Várias -> {
                var tags by remember { mutableStateOf(emptySet<String>()) }
                GiroFilter(text, tags(), tags, { tags = it }, title = title, icon = icon, variant = variant, enabled = enabled, enableSearch = enableSearch, placeholder = placeholder)
            }
            Kind.Uma -> {
                var tag by remember { mutableStateOf<String?>(null) }
                GiroFilter(text, tags(), tag, { tag = it }, title = title, icon = icon, variant = variant, enabled = enabled, enableSearch = enableSearch, placeholder = placeholder)
            }
            Kind.Data -> {
                var date by remember { mutableStateOf<GiroDate?>(null) }
                GiroFilter(text, date, { date = it }, onClear = { date = null }, title = title, icon = icon, variant = variant, enabled = enabled)
            }
            Kind.Conjunto -> Combined(text, title, icon, variant, enabled)
        }
    }

    @Composable
    override fun Variations() {
        Example("Várias opções, com e sem escolha") {
            Examples {
                Tags(emptySet())
                Tags(setOf("Cor"))
                Tags(setOf("Cor", "Tipografia", "Espaço"))
            }
        }
        Example("Uma opção") {
            var stage by remember { mutableStateOf<String?>("Em revisão") }
            GiroFilter("Etapa", listOf("Rascunho", "Em revisão", "Aprovado").map { GiroFilterItem(it, it) }, stage, { stage = it })
        }
        Example("Uma data") {
            var date by remember { mutableStateOf<GiroDate?>(GiroDate(2027, 2, 9)) }
            Examples {
                GiroFilter("Entrega", null, {})
                GiroFilter("Entrega", date, { date = it }, onClear = { date = null })
            }
        }
        Example("Vários filtros juntos") { Examples { Combined("Filtrar"); Combined("Filtrar", initial = 2) } }
        Example("As variantes do botão") {
            Examples {
                for (variant in listOf(GiroButtonVariant.Filled, GiroButtonVariant.Text)) Tags(setOf("Cor", "Espaço"), variant)
                Tags(setOf("Cor", "Espaço"), enabled = false)
            }
        }
    }

    @Composable
    private fun Tags(initial: Set<String>, variant: GiroButtonVariant = GiroButtonVariant.Outlined, enabled: Boolean = true) {
        var tags by remember { mutableStateOf(initial) }
        GiroFilter("Etiquetas", tags(), tags, { tags = it }, variant = variant, enabled = enabled, placeholder = "Buscar etiqueta")
    }

    @Composable
    private fun Combined(
        text: String,
        title: String = text,
        icon: (@Composable () -> Unit)? = null,
        variant: GiroButtonVariant = GiroButtonVariant.Outlined,
        enabled: Boolean = true,
        initial: Int = 0,
    ) {
        val names = listOf("Só os meus", "Com comentários", "Arquivados")
        var applied by remember { mutableStateOf(names.take(initial).toSet()) }
        var draft by remember { mutableStateOf(applied) }
        GiroFilter(
            onApply = { applied = draft },
            onClear = { draft = emptySet(); applied = draft },
            text = text,
            title = title,
            appliedCount = applied.size,
            icon = icon,
            variant = variant,
            enabled = enabled,
            onOpenChange = { isOpen -> if (isOpen) draft = applied },
        ) {
            for (name in names) GiroCheckbox(name in draft, { draft = if (it) draft + name else draft - name }, label = name)
        }
    }

    private fun tags() = listOf("Cor", "Tipografia", "Espaço", "Ícone", "Movimento", "Som").map { GiroFilterItem(it, it, enabled = it != "Som") }
}

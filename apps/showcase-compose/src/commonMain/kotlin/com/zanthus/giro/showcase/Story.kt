package com.zanthus.giro.showcase

import androidx.compose.runtime.Composable
import androidx.compose.runtime.MutableState
import androidx.compose.runtime.mutableStateOf

/**
 * A página de um componente: o playground, com um controle por parâmetro, e as variações lado a lado.
 *
 * ```kotlin
 * internal object ButtonStory : Story("Button", "Dispara uma ação.") {
 *     private val text by text("text", "O rótulo.", "Salvar")
 *
 *     @Composable
 *     override fun Playground() = GiroButton(text, onClick = {})
 * }
 * ```
 *
 * @param name o nome no Giro, o mesmo do components.json.
 */
internal abstract class Story(val name: String, val description: String) {
    /** O nome no endereço: `TextField` vira `text-field`. */
    val id: String = name.replace(Regex("(?<=[a-z])(?=[A-Z])"), "-").lowercase()

    private val list = mutableListOf<Control>()

    /** Os controles do playground, na ordem em que a story os declara. */
    val controls: List<Control> get() = list

    @Composable
    abstract fun Playground()

    @Composable
    abstract fun Variations()

    /** O que abre por cima da tela, já aberto: é dele a imagem do teste visual. */
    open val window: (@Composable () -> Unit)? = null

    /** As variações entram com uma animação: o teste visual espera ela acabar. */
    open val animatesIn: Boolean = false

    protected fun text(label: String, description: String, initial: String = ""): MutableState<String> =
        mutableStateOf(initial).also { list += Control.Text(label, description, it) }

    protected fun toggle(label: String, description: String, initial: Boolean = false): MutableState<Boolean> =
        mutableStateOf(initial).also { list += Control.Toggle(label, description, it) }

    /** Uma escolha entre [options], pelo nome. A primeira é a inicial. */
    protected fun <T> choice(label: String, description: String, options: Map<String, T>): Choice<T> {
        val selected = mutableStateOf(options.keys.first())
        list += Control.Options(label, description, options.keys.toList(), selected)
        return Choice(options, selected)
    }

    protected fun <T : Enum<T>> choice(label: String, description: String, options: List<T>): Choice<T> =
        choice(label, description, options.associateBy { it.name })
}

/** O valor de uma escolha: `val size by choice(…)`. */
internal class Choice<T>(private val options: Map<String, T>, private val selected: MutableState<String>) {
    operator fun getValue(thisRef: Any?, property: Any?): T = options.getValue(selected.value)
}

/** Um controle do playground. O [label] é o nome do parâmetro. */
internal sealed class Control(val label: String, val description: String) {
    class Text(label: String, description: String, val state: MutableState<String>) : Control(label, description)

    class Toggle(label: String, description: String, val state: MutableState<Boolean>) : Control(label, description)

    class Options(label: String, description: String, val names: List<String>, val selected: MutableState<String>) :
        Control(label, description)
}

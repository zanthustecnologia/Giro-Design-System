package com.zanthus.giro.components

import androidx.compose.foundation.gestures.scrollBy
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.focusProperties
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onPreviewKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.input.TextFieldValue
import com.zanthus.giro.tokens.GiroAutocompleteSpec
import com.zanthus.giro.tokens.GiroMenuSpec
import kotlinx.coroutines.delay

/**
 * Um campo de texto que sugere opções enquanto se digita.
 *
 * ```kotlin
 * var texto by remember { mutableStateOf("") }
 * GiroAutocomplete(
 *     value = texto,
 *     onValueChange = { texto = it },
 *     options = cidades.filter { it.contains(texto, ignoreCase = true) },
 *     onSelect = { cidade = it },
 *     label = "Cidade",
 * )
 * ```
 *
 * Quem filtra é o app, que pode buscar no servidor: a lista abre quando há [options] para o que foi digitado. As
 * setas andam por ela, o Enter escolhe e o Esc fecha, sem o cursor sair do campo.
 *
 * Para escolher entre poucas opções fixas, use o [GiroSelect], que mostra todas.
 *
 * @param options as sugestões para o [value]. Vazia, a lista não abre.
 * @param onSelect a opção escolhida. O texto dela já foi para o campo, pelo [onValueChange].
 * @param optionLabel o texto de uma opção, na lista e no campo.
 * @param errorMessage a mensagem de erro. Com ela, o campo fica inválido, e ela toma o lugar da ajuda.
 * @param required mostra o asterisco no rótulo. Quem valida é o app.
 */
@Composable
public fun <T> GiroAutocomplete(
    value: String,
    onValueChange: (String) -> Unit,
    options: List<T>,
    onSelect: (T) -> Unit,
    modifier: Modifier = Modifier,
    optionLabel: (T) -> String = { it.toString() },
    label: String? = null,
    placeholder: String? = null,
    helperText: String? = null,
    errorMessage: String? = null,
    required: Boolean = false,
    enabled: Boolean = true,
    icon: (@Composable () -> Unit)? = null,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
) {
    var isOpen by remember { mutableStateOf(false) }
    var isLeaving by remember { mutableStateOf(false) }
    var highlighted by remember(options) { mutableIntStateOf(0) }
    val list = rememberLazyListState()
    val cursor = remember { mutableStateOf(TextFieldValue(value)) }
    val isShown = isOpen && enabled && options.isNotEmpty()

    LaunchedEffect(isShown, highlighted, options) { if (isShown) list.reveal(highlighted) }
    LaunchedEffect(isLeaving) {
        if (!isLeaving) return@LaunchedEffect
        delay(TYPING_DELAY)
        isOpen = false
        isLeaving = false
    }

    fun choose(option: T) {
        isOpen = false
        val text = optionLabel(option)
        cursor.value = TextFieldValue(text, TextRange(text.length))
        onValueChange(text)
        onSelect(option)
    }

    fun onKey(key: Key): Boolean {
        if (!isShown) {
            // Reabre a lista que o Esc fechou.
            val reopens = key == Key.DirectionDown && options.isNotEmpty() && value.isNotEmpty()
            if (reopens) isOpen = true
            return reopens
        }
        val page = list.layoutInfo.visibleItemsInfo.size
        when (key) {
            Key.DirectionDown -> highlighted = (highlighted + 1).mod(options.size)
            Key.DirectionUp -> highlighted = (highlighted - 1).mod(options.size)
            Key.PageDown -> highlighted = (highlighted + page).coerceAtMost(options.lastIndex)
            Key.PageUp -> highlighted = (highlighted - page).coerceAtLeast(0)
            Key.Enter, Key.NumPadEnter -> choose(options[highlighted])
            Key.Escape -> isOpen = false
            else -> return false
        }
        return true
    }

    TextFieldWithPopup(
        value = value,
        onValueChange = {
            isLeaving = false
            isOpen = it.isNotEmpty()
            onValueChange(it)
        },
        modifier = modifier
            .onFocusChanged { if (!it.hasFocus) isOpen = false }
            .onPreviewKeyEvent { it.type == KeyEventType.KeyDown && onKey(it.key) },
        label = label,
        placeholder = placeholder,
        helperText = helperText,
        errorMessage = errorMessage,
        required = required,
        enabled = enabled,
        icon = icon,
        keyboardOptions = keyboardOptions,
        keyboardActions = keyboardActions,
        cursor = cursor,
    ) {
        OptionsPopup(
            open = isShown,
            // No Android, uma tecla do teclado virtual também é um toque fora: digitar cancela o fechamento.
            onDismiss = { isLeaving = true },
            takesFocus = false,
        ) { width ->
            LazyColumn(
                modifier = width.heightIn(max = GiroAutocompleteSpec.listMaxHeight),
                state = list,
                contentPadding = PaddingValues(GiroMenuSpec.padding),
            ) {
                itemsIndexed(options) { index, option ->
                    MenuItem(
                        item = GiroMenuItem(optionLabel(option), onClick = {}),
                        // O cursor continua no campo.
                        modifier = Modifier.focusProperties { canFocus = false }.semantics { selected = index == highlighted },
                        isHighlighted = index == highlighted,
                        onClick = { choose(option) },
                    )
                }
            }
        }
    }
}

/** Rola só o que falta para o item aparecer inteiro. */
private suspend fun LazyListState.reveal(index: Int) {
    val item = layoutInfo.visibleItemsInfo.firstOrNull { it.index == index }
    if (item == null || item.offset < 0) return scrollToItem(index)
    val hidden = item.offset + item.size - layoutInfo.viewportEndOffset + layoutInfo.afterContentPadding
    if (hidden > 0) scrollBy(hidden.toFloat())
}

/** O tempo entre o toque no teclado virtual e a letra chegar ao campo. */
private const val TYPING_DELAY = 200L

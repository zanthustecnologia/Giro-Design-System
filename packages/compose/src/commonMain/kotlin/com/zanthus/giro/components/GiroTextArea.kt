package com.zanthus.giro.components

import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusDirection
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.isShiftPressed
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onPreviewKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.error
import androidx.compose.ui.semantics.semantics
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTextAreaSpec

/**
 * O campo de várias linhas do Giro, com a mesma moldura do [GiroTextField] e um contador de caracteres.
 *
 * ```kotlin
 * var notas by remember { mutableStateOf("") }
 * GiroTextArea(
 *     value = notas,
 *     onValueChange = { notas = it },
 *     label = "Observações",
 *     maxLength = 200,
 *     showCounter = true,
 * )
 * ```
 *
 * Começa na altura mínima e cresce com o texto, até [maxLines]; daí em diante, rola. O Enter quebra a linha, e o
 * Tab segue para o próximo campo.
 *
 * @param errorMessage a mensagem de erro. Com ela, o campo fica inválido, e ela toma o lugar da ajuda.
 * @param required mostra o asterisco no rótulo. Quem valida é o app.
 * @param maxLength o máximo de caracteres. O que passar é cortado.
 * @param showCounter mostra "12/200" à direita da ajuda. Precisa do [maxLength].
 */
@Composable
public fun GiroTextArea(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String? = null,
    helperText: String? = null,
    errorMessage: String? = null,
    required: Boolean = false,
    enabled: Boolean = true,
    maxLength: Int? = null,
    showCounter: Boolean = false,
    minLines: Int = 1,
    maxLines: Int = Int.MAX_VALUE,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
) {
    val spec = GiroTextAreaSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isFocused by interaction.collectIsFocusedAsState()
    val isHovered by interaction.collectIsHoveredAsState()
    val focus = LocalFocusManager.current
    val textStyle = GiroTheme.typography.bodyLarge.copy(
        color = if (enabled) spec.colorDefault else spec.colorDisabled,
        fontSize = GiroTextAreaSpec.fontSize,
        fontWeight = GiroTextAreaSpec.fontWeight,
        lineHeight = GiroTextAreaSpec.fontSize * GiroTextAreaSpec.lineHeight,
    )
    val box = GiroFieldBoxStyle(
        background = spec.background,
        border = spec.borderDefault,
        borderHover = spec.borderHover,
        borderFocus = spec.borderFocus,
        borderError = spec.borderError,
        borderDisabled = spec.borderDisabled,
        borderWidth = GiroTextAreaSpec.borderWidthDefault,
        borderWidthFocus = GiroTextAreaSpec.borderWidthFocus,
        radius = GiroTextAreaSpec.radius,
    )

    BasicTextField(
        value = value,
        onValueChange = { onValueChange(if (maxLength == null) it else it.cutAt(maxLength)) },
        modifier = modifier
            .hoverable(interaction, enabled)
            // O Compose escreveria uma tabulação, e quem usa o teclado ficaria preso no campo.
            .onPreviewKeyEvent { event ->
                if (event.key != Key.Tab) return@onPreviewKeyEvent false
                if (event.type == KeyEventType.KeyDown) focus.moveFocus(if (event.isShiftPressed) FocusDirection.Previous else FocusDirection.Next)
                true
            }
            .semantics { if (errorMessage != null) error(errorMessage) },
        enabled = enabled,
        textStyle = textStyle,
        minLines = minLines,
        maxLines = maxLines,
        keyboardOptions = keyboardOptions,
        interactionSource = interaction,
        cursorBrush = SolidColor(spec.colorDefault),
    ) { innerTextField ->
        GiroFieldFrame(
            label = label,
            helperText = helperText,
            errorMessage = errorMessage,
            required = required,
            enabled = enabled,
            message = GiroFieldMessageStyle(
                color = spec.helperColorDefault,
                errorColor = spec.helperColorError,
                disabledColor = spec.colorDisabled,
                fontSize = GiroTextAreaSpec.helperFontSize,
                paddingTop = GiroTextAreaSpec.helperPaddingTop,
            ),
            counter = if (showCounter && maxLength != null) "${value.length}/$maxLength" else null,
        ) {
            Box(
                Modifier
                    .fillMaxWidth()
                    .heightIn(min = GiroTextAreaSpec.minHeight)
                    .fieldBox(box, enabled, errorMessage != null, isFocused, isHovered)
                    // A largura da borda muda no foco; o recuo não, para o texto não se mexer.
                    .padding(
                        horizontal = GiroTextAreaSpec.borderWidthDefault + GiroTextAreaSpec.paddingInline,
                        vertical = GiroTextAreaSpec.borderWidthDefault + GiroTextAreaSpec.paddingBlock,
                    ),
            ) {
                if (value.isEmpty() && placeholder != null) {
                    Text(placeholder, color = if (enabled) spec.colorPlaceholder else spec.colorDisabled, style = textStyle)
                }
                innerTextField()
            }
        }
    }
}

/** Corta em [max] caracteres, sem partir um emoji ao meio. */
private fun String.cutAt(max: Int): String = take(max).let { if (length > max && it.lastOrNull()?.isHighSurrogate() == true) it.dropLast(1) else it }

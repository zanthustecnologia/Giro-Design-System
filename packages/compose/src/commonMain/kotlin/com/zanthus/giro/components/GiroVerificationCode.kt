package com.zanthus.giro.components

import androidx.compose.foundation.border
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.autofill.ContentType
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.contentType
import androidx.compose.ui.semantics.error
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.TextFieldValue
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_verification_code
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroVerificationCodeSpec
import org.jetbrains.compose.resources.stringResource

/** O que o código aceita: números, letras e números, ou só letras. */
public enum class GiroVerificationCodeType { Numeric, Alphanumeric, Alpha }

/**
 * Um código de verificação, com uma caixa por caractere.
 *
 * ```kotlin
 * var codigo by remember { mutableStateOf("") }
 * GiroVerificationCode(codigo, { codigo = it }, onCompleted = ::verificar, errorMessage = erro)
 * ```
 *
 * Por baixo há um campo só: colar, apagar e preencher com o código que chega por SMS funcionam como em qualquer campo de
 * texto. O que o código não aceita, como o traço de `123-456`, fica de fora.
 *
 * @param length quantos caracteres o código tem.
 * @param onCompleted chamado com o código quando a última caixa é preenchida.
 * @param errorMessage com ela, as caixas ficam com a borda de erro. Com `""`, só a borda.
 * @param readOnly mostra o código sem deixar mudar.
 * @param autoFocus já abre com o foco. Use só quando o código é a primeira coisa a preencher na tela.
 * @param label o nome do campo para o leitor de tela.
 */
@Composable
public fun GiroVerificationCode(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    length: Int = CODE_LENGTH,
    type: GiroVerificationCodeType = GiroVerificationCodeType.Numeric,
    onCompleted: (String) -> Unit = {},
    errorMessage: String? = null,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    autoFocus: Boolean = false,
    label: String = stringResource(Res.string.giro_verification_code),
) {
    val spec = GiroVerificationCodeSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isFocused by interaction.collectIsFocusedAsState()
    // O cursor fica sempre no fim: as caixas não o mostram.
    var field by remember { mutableStateOf(TextFieldValue()) }
    val shown = if (field.text == value) field else TextFieldValue(value, TextRange(value.length))
    var lastText by remember(value) { mutableStateOf(value) }
    val focus = remember { FocusRequester() }
    if (autoFocus) LaunchedEffect(Unit) { focus.requestFocus() }

    Column(modifier) {
        BasicTextField(
            value = shown,
            onValueChange = { typed ->
                val text = typed.text.filter(type::accepts).take(length)
                field = if (text == typed.text) typed.copy(selection = TextRange(text.length)) else TextFieldValue(text, TextRange(text.length))
                if (text != lastText) {
                    lastText = text
                    onValueChange(text)
                    if (text.length == length) onCompleted(text)
                }
            },
            modifier = Modifier.focusRequester(focus).semantics {
                contentDescription = label
                contentType = ContentType.SmsOtpCode
                if (!errorMessage.isNullOrEmpty()) error(errorMessage)
            },
            enabled = enabled,
            readOnly = readOnly,
            singleLine = true,
            keyboardOptions = KeyboardOptions(
                capitalization = KeyboardCapitalization.None,
                autoCorrectEnabled = false,
                keyboardType = if (type == GiroVerificationCodeType.Numeric) KeyboardType.Number else KeyboardType.Ascii,
            ),
            interactionSource = interaction,
        ) { innerTextField ->
            Box {
                // O campo de verdade não aparece. Fica atrás das caixas, para segurar o dedo nelas abrir o colar.
                Box(Modifier.matchParentSize().alpha(0f)) { innerTextField() }
                Row(Modifier.clearAndSetSemantics {}, Arrangement.spacedBy(GiroVerificationCodeSpec.gap)) {
                    val active = value.length.coerceAtMost(length - 1)
                    repeat(length) { index ->
                        CodeBox(value.getOrNull(index)?.toString().orEmpty(), spec, enabled, errorMessage != null, isActive = isFocused && index == active)
                    }
                }
            }
        }
        if (!errorMessage.isNullOrEmpty()) {
            Text(
                text = errorMessage,
                color = spec.errorColor,
                style = GiroTheme.typography.bodySmall.copy(fontSize = GiroVerificationCodeSpec.errorFontSize, fontWeight = GiroVerificationCodeSpec.errorFontWeight),
                modifier = Modifier
                    .padding(top = GiroVerificationCodeSpec.errorMarginTop)
                    .semantics(mergeDescendants = true) { liveRegion = LiveRegionMode.Polite },
            )
        }
    }
}

@Composable
private fun CodeBox(character: String, spec: GiroVerificationCodeSpec, enabled: Boolean, isError: Boolean, isActive: Boolean) {
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val border = when {
        !enabled -> spec.inputBorderDisabled
        isError -> spec.inputBorderError
        isActive -> spec.inputBorderFocus
        isHovered -> spec.inputBorderHover
        else -> spec.inputBorderDefault
    }
    Box(
        modifier = Modifier
            .hoverable(interaction, enabled)
            .width(GiroVerificationCodeSpec.inputWidth)
            .heightIn(min = GiroVerificationCodeSpec.inputHeight)
            .border(
                width = if (isActive) GiroVerificationCodeSpec.inputBorderWidthFocus else GiroVerificationCodeSpec.inputBorderWidthDefault,
                color = border,
                shape = RoundedCornerShape(GiroVerificationCodeSpec.inputRadius),
            ),
        contentAlignment = Alignment.Center,
    ) {
        Text(
            text = character,
            color = if (enabled) spec.colors.textPrimary else spec.inputColorDisabled,
            style = GiroTheme.typography.bodyLarge.copy(fontSize = GiroVerificationCodeSpec.inputFontSize),
        )
    }
}

/** Só letras sem acento e algarismos, como nos códigos que se mandam por mensagem. */
private fun GiroVerificationCodeType.accepts(character: Char): Boolean {
    val isDigit = character in '0'..'9'
    val isLetter = character in 'a'..'z' || character in 'A'..'Z'
    return when (this) {
        GiroVerificationCodeType.Numeric -> isDigit
        GiroVerificationCodeType.Alphanumeric -> isDigit || isLetter
        GiroVerificationCodeType.Alpha -> isLetter
    }
}

private const val CODE_LENGTH = 6

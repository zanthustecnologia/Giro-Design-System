package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.MutableState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.error
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextOverflow
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTextFieldSpec
import com.zanthus.giro.tokens.GiroTokens

/**
 * O campo de texto do Giro, de uma linha: rótulo, campo, ajuda ou erro, e o botão de limpar.
 *
 * ```kotlin
 * var email by remember { mutableStateOf("") }
 * GiroTextField(
 *     value = email,
 *     onValueChange = { email = it },
 *     label = "E-mail",
 *     helperText = "Usado para entrar.",
 *     required = true,
 * )
 * ```
 *
 * @param errorMessage a mensagem de erro. Com ela, o campo fica inválido, e ela toma o lugar da ajuda.
 * @param required mostra o asterisco no rótulo. Quem valida é o app.
 * @param icon um `Icon` à direita. O campo dá o tamanho e a cor. Com foco e texto, o limpar toma o lugar dele.
 * @param keyboardOptions o teclado e a ação dele (e-mail, número, próximo).
 * @param visualTransformation `PasswordVisualTransformation()` esconde a senha.
 */
@Composable
public fun GiroTextField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String? = null,
    helperText: String? = null,
    errorMessage: String? = null,
    required: Boolean = false,
    enabled: Boolean = true,
    icon: (@Composable () -> Unit)? = null,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
    visualTransformation: VisualTransformation = VisualTransformation.None,
) {
    TextFieldWithPopup(
        value, onValueChange, modifier, label, placeholder, helperText, errorMessage, required, enabled, icon, keyboardOptions, keyboardActions, visualTransformation,
    )
}

/**
 * O [GiroTextField], com o [popup] preso à caixa dele, e não à ajuda, que fica embaixo.
 *
 * @param cursor onde está o cursor, para quem precisa movê-lo. O texto que vale é o [value].
 */
@Composable
internal fun TextFieldWithPopup(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier,
    label: String?,
    placeholder: String?,
    helperText: String?,
    errorMessage: String?,
    required: Boolean,
    enabled: Boolean,
    icon: (@Composable () -> Unit)?,
    keyboardOptions: KeyboardOptions,
    keyboardActions: KeyboardActions,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    cursor: MutableState<TextFieldValue> = remember { mutableStateOf(TextFieldValue(value)) },
    popup: (@Composable BoxScope.() -> Unit)? = null,
) {
    val spec = GiroTextFieldSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isFocused by interaction.collectIsFocusedAsState()
    val isHovered by interaction.collectIsHoveredAsState()
    val isError = errorMessage != null
    val textStyle = GiroTheme.typography.bodyLarge.copy(
        color = if (enabled) spec.colorDefault else spec.colorDisabled,
        fontSize = GiroTextFieldSpec.fontSize,
        fontWeight = GiroTextFieldSpec.fontWeight,
    )
    val box = GiroFieldBoxStyle(
        background = spec.background,
        border = spec.borderDefault,
        borderHover = spec.borderHover,
        borderFocus = spec.borderFocus,
        borderError = spec.borderError,
        borderDisabled = spec.borderDisabled,
        borderWidth = GiroTextFieldSpec.borderWidthDefault,
        borderWidthFocus = GiroTextFieldSpec.borderWidthFocus,
        radius = GiroTextFieldSpec.radius,
    )

    // O último texto que o campo avisou: duas teclas podem chegar antes de o app devolver o [value].
    var lastText by remember(value) { mutableStateOf(value) }

    BasicTextField(
        value = cursor.value.copy(text = value),
        onValueChange = {
            cursor.value = it
            // Mover o cursor não muda o texto.
            if (it.text != lastText) {
                lastText = it.text
                onValueChange(it.text)
            }
        },
        modifier = modifier
            // O BasicTextField avisa o foco, mas não o hover.
            .hoverable(interaction, enabled)
            .semantics { if (errorMessage != null) error(errorMessage) },
        enabled = enabled,
        textStyle = textStyle,
        singleLine = true,
        keyboardOptions = keyboardOptions,
        keyboardActions = keyboardActions,
        visualTransformation = visualTransformation,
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
                fontSize = GiroTextFieldSpec.helperFontSize,
                paddingTop = GiroTextFieldSpec.helperPaddingTop,
            ),
        ) {
            Box {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        // Mínima: com o texto do sistema aumentado, a linha cabe.
                        .heightIn(min = GiroTextFieldSpec.height)
                        .fieldBox(box, enabled, isError, isFocused, isHovered)
                        // A largura da borda muda no foco; o recuo não, para o texto não se mexer.
                        .padding(horizontal = GiroTextFieldSpec.borderWidthDefault + GiroTextFieldSpec.paddingInline),
                    horizontalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapXs),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    // Pelo alto, e não no centro: vazio, o campo pode medir 1 px a mais do que com texto.
                    Box(Modifier.weight(1f), Alignment.TopStart) {
                        if (value.isEmpty() && placeholder != null) {
                            Text(
                                text = placeholder,
                                color = if (enabled) spec.colorPlaceholder else spec.colorDisabled,
                                style = textStyle,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                            )
                        }
                        innerTextField()
                    }
                    val iconColor = when {
                        !enabled -> spec.iconColorDisabled
                        isError -> spec.iconColorError
                        else -> spec.colorDefault
                    }
                    CompositionLocalProvider(LocalContentColor provides iconColor) {
                        if (enabled && isFocused && value.isNotEmpty()) {
                            FieldClearButton(GiroTextFieldSpec.iconSize, GiroTextFieldSpec.iconSize, GiroTextFieldSpec.clearRadius, spec.clearBackgroundHover) {
                                onValueChange("")
                            }
                        } else if (icon != null) {
                            Box(Modifier.size(GiroTextFieldSpec.iconSize), propagateMinConstraints = true) { icon() }
                        }
                    }
                }
                popup?.invoke(this)
            }
        }
    }
}

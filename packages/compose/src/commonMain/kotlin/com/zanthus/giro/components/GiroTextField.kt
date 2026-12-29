package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.focusProperties
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.error
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextOverflow
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_clear
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTextFieldSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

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
    val border = when {
        !enabled -> spec.borderDisabled
        isError -> spec.borderError
        isFocused -> spec.borderFocus
        isHovered -> spec.borderHover
        else -> spec.borderDefault
    }
    val shape = RoundedCornerShape(GiroTextFieldSpec.radius)

    BasicTextField(
        value = value,
        onValueChange = onValueChange,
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
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    // Mínima: com o texto do sistema aumentado, a linha cabe.
                    .heightIn(min = GiroTextFieldSpec.height)
                    .background(spec.background, shape)
                    .border(if (isFocused) GiroTextFieldSpec.borderWidthFocus else GiroTextFieldSpec.borderWidthDefault, border, shape)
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
                        ClearButton(spec) { onValueChange("") }
                    } else if (icon != null) {
                        Box(Modifier.size(GiroTextFieldSpec.iconSize), propagateMinConstraints = true) { icon() }
                    }
                }
            }
        }
    }
}

/** O limpar. Não recebe o foco, como no React: o cursor continua no campo, e no teclado basta apagar o texto. */
@Composable
private fun ClearButton(spec: GiroTextFieldSpec, onClick: () -> Unit) {
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val shape = RoundedCornerShape(GiroTextFieldSpec.clearRadius)
    Icon(
        imageVector = GiroIcons.Dismiss16Regular,
        contentDescription = stringResource(Res.string.giro_clear),
        modifier = Modifier
            .focusProperties { canFocus = false }
            .clickable(interaction, indication = null, role = Role.Button, onClick = onClick)
            .then(if (isHovered) Modifier.background(spec.clearBackgroundHover, shape) else Modifier)
            .size(GiroTextFieldSpec.iconSize),
    )
}

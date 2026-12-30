package com.zanthus.giro.components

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
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroSearchSpec

/**
 * O campo de busca do Giro, com o ícone e o botão de limpar.
 *
 * ```kotlin
 * var busca by remember { mutableStateOf("") }
 * GiroSearch(busca, { busca = it }, placeholder = "Buscar protótipo")
 * Lista(prototipos.filter { busca in it.nome })
 * ```
 *
 * Para filtrar a cada letra, use o [value]. Para uma busca que custa, como no servidor, use o [onSearch], que espera
 * o Enter.
 *
 * @param placeholder o que se busca. Também é o nome do campo para o leitor de tela.
 * @param onSearch chamado com o texto no Enter ou no botão de busca do teclado virtual.
 */
@Composable
public fun GiroSearch(
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    modifier: Modifier = Modifier,
    onSearch: (String) -> Unit = {},
    enabled: Boolean = true,
) {
    val spec = GiroSearchSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isFocused by interaction.collectIsFocusedAsState()
    val isHovered by interaction.collectIsHoveredAsState()
    val textStyle = GiroTheme.typography.bodyLarge.copy(
        color = if (enabled) spec.colorDefault else spec.colorDisabled,
        fontSize = GiroSearchSpec.fontSize,
        fontWeight = GiroSearchSpec.fontWeight,
    )
    val box = GiroFieldBoxStyle(
        background = spec.background,
        border = spec.borderDefault,
        borderHover = spec.borderHover,
        borderFocus = spec.borderFocus,
        borderError = spec.borderDefault,
        borderDisabled = spec.borderDisabled,
        borderWidth = GiroSearchSpec.borderWidthDefault,
        borderWidthFocus = GiroSearchSpec.borderWidthFocus,
        radius = GiroSearchSpec.radius,
    )

    BasicTextField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier.hoverable(interaction, enabled).semantics { contentDescription = placeholder },
        enabled = enabled,
        textStyle = textStyle,
        singleLine = true,
        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
        keyboardActions = KeyboardActions(onSearch = {
            onSearch(value)
            // Recolhe o teclado virtual, para o resultado aparecer.
            defaultKeyboardAction(ImeAction.Done)
        }),
        interactionSource = interaction,
        cursorBrush = SolidColor(spec.colorDefault),
    ) { innerTextField ->
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = GiroSearchSpec.height)
                .fieldBox(box, enabled, isError = false, isFocused, isHovered)
                .padding(horizontal = GiroSearchSpec.borderWidthDefault + GiroSearchSpec.paddingInline),
            horizontalArrangement = Arrangement.spacedBy(GiroSearchSpec.gap),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Icon(
                imageVector = GiroIcons.Search16Regular,
                contentDescription = null,
                tint = if (enabled) spec.iconColorDefault else spec.iconColorDisabled,
                modifier = Modifier.size(GiroSearchSpec.iconSize),
            )
            Box(Modifier.weight(1f), Alignment.TopStart) {
                if (value.isEmpty()) {
                    Text(
                        text = placeholder,
                        color = if (enabled) spec.colorPlaceholder else spec.colorDisabled,
                        style = textStyle,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        // Já é o nome do campo.
                        modifier = Modifier.clearAndSetSemantics {},
                    )
                }
                innerTextField()
            }
            if (enabled && value.isNotEmpty()) {
                CompositionLocalProvider(LocalContentColor provides spec.colorDefault) {
                    FieldClearButton(GiroSearchSpec.clearSize, GiroSearchSpec.iconSize, GiroSearchSpec.clearRadius, spec.clearBackgroundHover) {
                        onValueChange("")
                    }
                }
            }
        }
    }
}

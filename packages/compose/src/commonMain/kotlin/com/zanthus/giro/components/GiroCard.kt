package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.Dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroCardSpec

/** O fundo do [GiroCard]. */
public enum class GiroCardVariant {
    /** Fundo da superfície, com borda. */
    Outlined,

    /** Fundo rebaixado, sem borda. */
    Filled,
}

/**
 * O card do Giro: uma caixa com borda e canto dos tokens, e o recuo do conteúdo.
 *
 * ```kotlin
 * GiroCard(onClick = ::abrir) {
 *     Text("Revisar artefatos")
 * }
 * ```
 *
 * @param onClick a ação do toque. Com ela, o card inteiro é um botão, e a borda fica da marca no hover e no
 * foco do teclado. Sem ela, o card não é clicável.
 * @param radius o canto, de um token (`GiroTokens.radius…`).
 * @param padding o recuo do conteúdo. `PaddingValues()` para o conteúdo encostar na borda.
 */
@Composable
public fun GiroCard(
    modifier: Modifier = Modifier,
    variant: GiroCardVariant = GiroCardVariant.Outlined,
    onClick: (() -> Unit)? = null,
    radius: Dp = GiroCardSpec.radius,
    padding: PaddingValues = PaddingValues(GiroCardSpec.padding),
    content: @Composable ColumnScope.() -> Unit,
) {
    val spec = GiroCardSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val isFilled = variant == GiroCardVariant.Filled
    val shape = RoundedCornerShape(radius)
    val border = when {
        onClick != null && (isHovered || interaction.isFocusVisible()) -> spec.borderHover
        // Transparente, e não ausente: no hover, a borda aparece sem mexer no tamanho.
        isFilled -> Color.Transparent
        else -> spec.borderDefault
    }

    Column(
        modifier = modifier
            .clip(shape)
            .background(if (isFilled) spec.backgroundFilled else spec.backgroundDefault)
            .border(GiroCardSpec.borderWidth, border, shape)
            .then(if (onClick == null) Modifier else Modifier.leavesKeyboardOnTouch().clickable(interaction, indication = null, role = Role.Button, onClick = onClick))
            .padding(GiroCardSpec.borderWidth)
            .padding(padding),
        content = content,
    )
}

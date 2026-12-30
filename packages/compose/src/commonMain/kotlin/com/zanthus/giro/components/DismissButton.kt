package com.zanthus.giro.components

import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.Dp
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_close
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/** O fechar de um aviso, só com o ícone, na cor do conteúdo. O [size] é o lado do alvo. */
@Composable
internal fun DismissButton(
    icon: ImageVector,
    size: Dp,
    iconSize: Dp,
    radius: Dp,
    onClick: () -> Unit,
    focusColor: Color = LocalContentColor.current,
    focusWidth: Dp = GiroTokens.borderWidthFocus,
) {
    val interaction = remember { MutableInteractionSource() }
    Box(
        modifier = Modifier
            .size(size)
            .outline(interaction.isFocusVisible(), focusColor, focusWidth, -focusWidth, RoundedCornerShape(radius))
            .leavesKeyboardOnTouch()
            .clickable(interaction, indication = null, role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center,
    ) { Icon(icon, contentDescription = stringResource(Res.string.giro_close), Modifier.size(iconSize)) }
}

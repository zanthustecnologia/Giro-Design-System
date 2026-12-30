package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens

/** Um botão que abre uma janela, com o que se escolheu nela ao lado. */
@Composable
internal fun Opener(text: String, value: String?, window: @Composable (close: () -> Unit) -> Unit) {
    var open by remember { mutableStateOf(false) }
    Row(horizontalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapMd), verticalAlignment = Alignment.CenterVertically) {
        GiroButton(text, onClick = { open = true }, variant = GiroButtonVariant.Outlined)
        Text(value ?: "Nada escolhido", color = GiroTheme.colors.textSecondary, style = GiroTheme.typography.bodyLarge)
    }
    if (open) window { open = false }
}

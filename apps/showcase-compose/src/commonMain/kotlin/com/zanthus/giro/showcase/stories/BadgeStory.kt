package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import com.zanthus.giro.components.GiroAvatar
import com.zanthus.giro.components.GiroBadge
import com.zanthus.giro.components.GiroBadgeVariant
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroBadgeSpec

internal object BadgeStory : Story("Badge", "Conta novidades ou avisa que há algo novo.") {
    private val value by text("value", "O número ou um texto curto. Vazio, vira um ponto.", "5")
    private val variant by choice("variant", "Alert pede atenção. Brand só conta, sem alarme.", GiroBadgeVariant.entries)
    private val content by toggle("content", "O elemento embaixo do contador. Sem ele, o contador aparece sozinho.", initial = true)

    @Composable
    override fun Playground() = GiroBadge(
        value = value,
        variant = variant,
        contentDescription = "Mensagens novas: $value",
        content = if (content) mail else null,
    )

    @Composable
    override fun Variations() {
        for (variant in GiroBadgeVariant.entries) {
            Example("Sobre um elemento, $variant") {
                Examples {
                    GiroBadge(count = 0, variant = variant, contentDescription = "Há novidades") { Icon(ShowcaseIcons.Mail20Regular, null) }
                    GiroBadge(count = 5, variant = variant, content = mail)
                    GiroBadge(count = 42, variant = variant, content = mail)
                    GiroBadge(count = 100, variant = variant, content = mail)
                    GiroBadge(count = 3, variant = variant) { GiroAvatar(text = "AM") }
                }
            }
        }
        Example("Ao lado de um texto") {
            Row(horizontalArrangement = Arrangement.spacedBy(GiroBadgeSpec.statusGap), verticalAlignment = Alignment.CenterVertically) {
                Text("Filtros", style = GiroTheme.typography.bodyLarge)
                GiroBadge(value = "+3", variant = GiroBadgeVariant.Brand)
            }
        }
    }

    private val mail = @Composable {
        GiroButton("Mensagens", onClick = {}, variant = GiroButtonVariant.Outlined, iconOnly = true, icon = { Icon(ShowcaseIcons.Mail20Regular, null) })
    }
}

package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import com.zanthus.giro.components.GiroAvatar
import com.zanthus.giro.components.GiroAvatarSize
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme

internal object AvatarStory : Story("Avatar", "Uma pessoa ou um time, com foto, iniciais ou ícone.") {
    private val text by text("text", "As iniciais. Só os dois primeiros caracteres aparecem.", "AM")
    private val icon by toggle("icon", "Um ícone no lugar das iniciais.")
    private val image by toggle("image", "A foto, por cima. Enquanto ela não carrega, aparecem o ícone ou as iniciais.")
    private val size by choice("size", "O diâmetro: Lg (padrão) ou Sm, para listas densas.", GiroAvatarSize.entries)

    @Composable
    override fun Playground() = GiroAvatar(
        text = text,
        icon = if (icon) person else null,
        image = if (image) photo else null,
        size = size,
        contentDescription = "Ana Martins",
    )

    @Composable
    override fun Variations() {
        for (size in GiroAvatarSize.entries) {
            Example("Iniciais, ícone e foto, $size") {
                Examples {
                    GiroAvatar(text = "AM", size = size, contentDescription = "Ana Martins")
                    GiroAvatar(icon = person, size = size, contentDescription = "Convidado")
                    GiroAvatar(text = "AM", image = photo, size = size, contentDescription = "Ana Martins")
                }
            }
        }
    }

    private val person = @Composable { Icon(ShowcaseIcons.Person20Regular, null) }

    // Faz o papel da foto, para o exemplo não depender da rede.
    private val photo = @Composable {
        Box(Modifier.background(Brush.linearGradient(listOf(GiroTheme.colors.surfaceBrandSubtle, GiroTheme.colors.interactivePrimaryDefault))))
    }
}

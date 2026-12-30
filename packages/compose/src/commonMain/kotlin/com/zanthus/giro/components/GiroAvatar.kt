package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.hideFromAccessibility
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroAvatarSpec

/** O tamanho do [GiroAvatar]. */
public enum class GiroAvatarSize { Lg, Sm }

/**
 * Uma pessoa ou um time: a foto num círculo ou, sem ela, as iniciais ou um ícone.
 *
 * ```kotlin
 * GiroAvatar(text = "AM", contentDescription = "Ana Martins")
 *
 * // A foto vem do carregador de imagens do app, como o Coil
 * GiroAvatar(
 *     text = "AM",
 *     contentDescription = "Ana Martins",
 *     image = { AsyncImage(foto, contentDescription = null, contentScale = ContentScale.Crop) },
 * )
 * ```
 *
 * A foto fica por cima: enquanto ela carrega, ou se falhar, aparecem o ícone ou as iniciais.
 *
 * @param text as iniciais. Só os dois primeiros caracteres aparecem.
 * @param icon um `Icon` sem descrição, no lugar do texto. O avatar dá o tamanho e a cor.
 * @param image a foto, que ocupa o círculo inteiro.
 * @param contentDescription o nome que o leitor de tela lê. Sem ele, o [text].
 */
@Composable
public fun GiroAvatar(
    modifier: Modifier = Modifier,
    text: String? = null,
    icon: (@Composable () -> Unit)? = null,
    image: (@Composable () -> Unit)? = null,
    size: GiroAvatarSize = GiroAvatarSize.Lg,
    contentDescription: String? = null,
) {
    val spec = GiroAvatarSpec(GiroTheme.colors)
    val isLg = size == GiroAvatarSize.Lg
    val name = contentDescription ?: text

    Box(
        modifier = modifier
            .size(if (isLg) GiroAvatarSpec.lgSize else GiroAvatarSpec.smSize)
            .clip(RoundedCornerShape(GiroAvatarSpec.radius))
            .background(spec.background)
            .semantics {
                if (name != null) this.contentDescription = name
                if (image != null) role = Role.Image
            },
        contentAlignment = Alignment.Center,
    ) {
        if (icon != null) {
            CompositionLocalProvider(LocalContentColor provides spec.color) {
                val iconSize = if (isLg) GiroAvatarSpec.lgIconSize else GiroAvatarSpec.smIconSize
                Box(Modifier.size(iconSize).clearAndSetSemantics {}, propagateMinConstraints = true) { icon() }
            }
        } else if (text != null) {
            // O círculo tem tamanho fixo: as iniciais não crescem com o texto do sistema, para não cortar.
            val fontSize = with(LocalDensity.current) { (if (isLg) GiroAvatarSpec.lgFontSize else GiroAvatarSpec.smFontSize).value.dp.toSp() }
            Text(
                text = text.initials(),
                color = spec.color,
                style = GiroTheme.typography.labelLarge.copy(fontSize = fontSize, lineHeight = fontSize, fontWeight = GiroAvatarSpec.fontWeight),
                maxLines = 1,
                softWrap = false,
                modifier = Modifier.semantics { hideFromAccessibility() },
            )
        }
        if (image != null) Box(Modifier.matchParentSize().clearAndSetSemantics {}, propagateMinConstraints = true) { image() }
    }
}

/** Os dois primeiros caracteres, sem partir um emoji ao meio. */
private fun String.initials(): String {
    var end = 0
    repeat(2) { if (end < length) end += if (this[end].isHighSurrogate() && end + 1 < length) 2 else 1 }
    return substring(0, end)
}

package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.Dp
import com.zanthus.giro.components.GiroBadge
import com.zanthus.giro.components.GiroNavigationItem
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens

/** Os destinos de exemplo da navegação. */
internal fun sections(count: Int, disabledLast: Boolean = false, badge: Boolean = false): List<GiroNavigationItem> = listOf(
    Section("Início", ShowcaseIcons.Home24Regular, ShowcaseIcons.Home24Filled),
    Section("Cores", ShowcaseIcons.Color24Regular, ShowcaseIcons.Color24Filled),
    Section("Peças", ShowcaseIcons.PuzzlePiece24Regular, ShowcaseIcons.PuzzlePiece24Filled),
    Section("Ajustes", ShowcaseIcons.Settings24Regular, ShowcaseIcons.Settings24Filled),
    Section("Conta", ShowcaseIcons.Person24Regular, ShowcaseIcons.Person24Filled),
).take(count).mapIndexed { index, it ->
    val hasBadge = badge && index == 1
    GiroNavigationItem(it.name, { Image(it.icon, hasBadge) }, { Image(it.selectedIcon, hasBadge) }, enabled = !(disabledLast && index == count - 1))
}

private class Section(val name: String, val icon: ImageVector, val selectedIcon: ImageVector)

@Composable
private fun Image(icon: ImageVector, hasBadge: Boolean) =
    if (hasBadge) GiroBadge(count = 0, contentDescription = "Tem novidade") { Icon(icon, null) } else Icon(icon, null)

/** Uma tela de app em miniatura, para o que ocupa a janela inteira. */
@Composable
internal fun Screen(height: Dp, content: @Composable () -> Unit) = Box(
    Modifier.fillMaxWidth().height(height).border(GiroTokens.borderWidthDefault, GiroTheme.colors.borderSubtle).clipToBounds(),
    Alignment.TopStart,
) { content() }

package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.displayCutout
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextOverflow
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_back
import com.zanthus.giro.resources.giro_menu
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroAppBarSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/**
 * A barra do topo do app: o título, o voltar ou o menu à esquerda e as ações à direita.
 *
 * ```kotlin
 * Scaffold(
 *     topBar = {
 *         GiroAppBar("Cores", onBack = ::voltar) {
 *             GiroButton("Buscar", onClick = ::buscar, variant = GiroButtonVariant.Bar, icon = { Icon(lupa, null) })
 *         }
 *     },
 * ) { folga -> Conteudo(Modifier.padding(folga)) }
 * ```
 *
 * O fundo vai até a borda da tela, e o conteúdo fica abaixo da barra de status. A barra não muda quando o
 * conteúdo rola por baixo: a linha de baixo já separa os dois.
 *
 * @param onBack mostra o voltar, numa tela que veio de outra.
 * @param onMenu mostra o botão que abre o [GiroNavigationDrawer], numa tela principal. Use um ou outro.
 * @param bottom logo abaixo do título, uma [GiroTabBar].
 * @param actions até três [GiroButton] com a variante [GiroButtonVariant.Bar].
 */
@Composable
public fun GiroAppBar(
    title: String,
    modifier: Modifier = Modifier,
    onBack: (() -> Unit)? = null,
    onMenu: (() -> Unit)? = null,
    bottom: (@Composable () -> Unit)? = null,
    actions: @Composable RowScope.() -> Unit = {},
) {
    require(onBack == null || onMenu == null) { "GiroAppBar: use onBack ou onMenu, não os dois." }

    val spec = GiroAppBarSpec(GiroTheme.colors)

    Column(
        modifier
            .fillMaxWidth()
            .background(spec.background)
            .drawBehind {
                val line = GiroAppBarSpec.borderWidth.toPx()
                drawRect(spec.border, Offset(0f, size.height - line), Size(size.width, line))
            }
            .windowInsetsPadding(WindowInsets.systemBars.union(WindowInsets.displayCutout).only(WindowInsetsSides.Horizontal + WindowInsetsSides.Top)),
    ) {
        CompositionLocalProvider(LocalContentColor provides spec.iconColor) {
            Row(
                modifier = Modifier.heightIn(min = GiroAppBarSpec.height).padding(horizontal = GiroTokens.spaceInsetXs),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (onBack != null) BarButton(stringResource(Res.string.giro_back), GiroIcons.ArrowLeft24Regular, onBack)
                if (onMenu != null) BarButton(stringResource(Res.string.giro_menu), GiroIcons.Navigation24Regular, onMenu)
                Text(
                    text = title,
                    // Com o recuo da barra, o título sem botão fica a um paddingInline da borda.
                    modifier = Modifier
                        .weight(1f)
                        .padding(start = if (onBack == null && onMenu == null) GiroAppBarSpec.paddingInline - GiroTokens.spaceInsetXs else GiroAppBarSpec.paddingInline, end = GiroAppBarSpec.paddingInline)
                        .semantics { heading() },
                    color = spec.titleColor,
                    style = GiroTheme.typography.titleMedium.copy(fontSize = GiroAppBarSpec.titleFontSize, fontWeight = GiroAppBarSpec.titleFontWeight),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                actions()
            }
        }
        bottom?.invoke()
    }
}

@Composable
private fun BarButton(name: String, icon: ImageVector, onClick: () -> Unit) =
    GiroButton(name, onClick, variant = GiroButtonVariant.Bar, icon = { Icon(icon, null) })

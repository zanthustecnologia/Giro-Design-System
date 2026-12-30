package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.takeOrElse
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.TextUnit
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroCalloutSpec

/** O assunto do Callout, que escolhe a cor do fundo. */
public enum class GiroCalloutVariant { Neutral, Brand, Success, Alert }

/**
 * Um aviso que faz parte da página, com ícone, título e botão de fechar opcionais.
 *
 * ```kotlin
 * if (mostrar) GiroCallout(
 *     text = "O protótipo mudou depois do último teste.",
 *     title = "Teste de novo",
 *     variant = GiroCalloutVariant.Alert,
 *     icon = { Icon(Icones.Aviso, null) },
 *     onDismiss = { mostrar = false },
 * )
 * ```
 *
 * O leitor de tela lê o aviso quando ele aparece. O de alerta interrompe a leitura; os outros esperam. Para um aviso
 * que passa, use o [GiroToastHost].
 *
 * @param icon na cor do texto. É decorativo: diga no texto o que ele mostra.
 * @param onDismiss com ele, aparece o botão de fechar. Quem tira o aviso da tela é o app.
 * @param backgroundColor troca o fundo da variante.
 * @param contentColor troca a cor do texto e dos ícones.
 */
@Composable
public fun GiroCallout(
    text: String,
    modifier: Modifier = Modifier,
    title: String? = null,
    variant: GiroCalloutVariant = GiroCalloutVariant.Neutral,
    icon: (@Composable () -> Unit)? = null,
    onDismiss: (() -> Unit)? = null,
    backgroundColor: Color = Color.Unspecified,
    contentColor: Color = Color.Unspecified,
) {
    val spec = GiroCalloutSpec(GiroTheme.colors)
    val background = backgroundColor.takeOrElse {
        when (variant) {
            GiroCalloutVariant.Neutral -> spec.backgroundDefault
            GiroCalloutVariant.Brand -> spec.backgroundBrand
            GiroCalloutVariant.Success -> spec.backgroundSuccess
            GiroCalloutVariant.Alert -> spec.backgroundAlert
        }
    }

    CompositionLocalProvider(LocalContentColor provides contentColor.takeOrElse { spec.color }) {
        Row(
            modifier = modifier
                .fillMaxWidth()
                .heightIn(min = if (title == null) GiroCalloutSpec.minHeight else GiroCalloutSpec.minHeightWithTitle)
                .background(background, RoundedCornerShape(GiroCalloutSpec.radius))
                .padding(GiroCalloutSpec.padding),
            horizontalArrangement = Arrangement.spacedBy(GiroCalloutSpec.iconGap),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (icon != null) IconSlot(GiroCalloutSpec.iconSize, Modifier.clearAndSetSemantics {}, icon)
            Column(
                modifier = Modifier.weight(1f).semantics(mergeDescendants = true) {
                    liveRegion = if (variant == GiroCalloutVariant.Alert) LiveRegionMode.Assertive else LiveRegionMode.Polite
                },
                verticalArrangement = Arrangement.spacedBy(GiroCalloutSpec.gap),
            ) {
                if (title != null) CalloutText(title, GiroCalloutSpec.titleFontSize, GiroCalloutSpec.titleFontWeight)
                CalloutText(text, GiroCalloutSpec.textFontSize, GiroCalloutSpec.textFontWeight)
            }
            if (onDismiss != null) DismissButton(
                icon = GiroIcons.Dismiss24Regular,
                size = GiroCalloutSpec.iconSize,
                iconSize = GiroCalloutSpec.iconSize,
                radius = GiroCalloutSpec.dismissRadius,
                onClick = onDismiss,
                focusColor = spec.focusOutlineColor,
                focusWidth = GiroCalloutSpec.focusOutlineWidth,
            )
        }
    }
}

@Composable
private fun CalloutText(text: String, fontSize: TextUnit, fontWeight: FontWeight) =
    Text(text, style = GiroTheme.typography.bodyLarge.copy(fontSize = fontSize, fontWeight = fontWeight, lineHeight = TextUnit.Unspecified))

package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.hideFromAccessibility
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Constraints
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroBadgeSpec
import kotlin.math.roundToInt

/** A cor do [GiroBadge]. */
public enum class GiroBadgeVariant {
    /** Pede atenção: a cor de alerta. */
    Alert,

    /** Só conta, sem alarme: a cor da marca. */
    Brand,
}

/**
 * Um contador sobre um elemento, ou sozinho ao lado de um texto.
 *
 * ```kotlin
 * GiroBadge(count = 5, contentDescription = "5 mensagens novas") {
 *     GiroButton("Mensagens", onClick = ::abrir, iconOnly = true, icon = { Icon(carta, null) })
 * }
 * ```
 *
 * O número cobre boa parte de um elemento pequeno: sobre um ícone solto, prefira o ponto.
 *
 * @param count de 1 a 99. Acima disso, mostra `99+`; zero ou menos, um ponto sem número.
 * @param contentDescription o que o leitor de tela lê no lugar do número.
 * @param content o elemento embaixo do contador, que não ocupa espaço. Sem ele, o contador aparece sozinho.
 */
@Composable
public fun GiroBadge(
    count: Int,
    modifier: Modifier = Modifier,
    variant: GiroBadgeVariant = GiroBadgeVariant.Alert,
    contentDescription: String? = null,
    content: (@Composable () -> Unit)? = null,
) {
    val value = when {
        count <= 0 -> null
        count > MAX_COUNT -> "$MAX_COUNT+"
        else -> count.toString()
    }
    GiroBadge(value, modifier, variant, contentDescription, content)
}

/**
 * O mesmo contador, com um texto curto pronto, como `+3` ou `Novo`.
 *
 * @param value sem ele, um ponto.
 */
@Composable
public fun GiroBadge(
    value: String?,
    modifier: Modifier = Modifier,
    variant: GiroBadgeVariant = GiroBadgeVariant.Alert,
    contentDescription: String? = null,
    content: (@Composable () -> Unit)? = null,
) {
    if (content == null) return Badge(value, variant, contentDescription, modifier)

    Layout(
        content = {
            Box(propagateMinConstraints = true) { content() }
            Badge(value, variant, contentDescription)
        },
        modifier = modifier,
    ) { (contentMeasurable, badgeMeasurable), constraints ->
        val under = contentMeasurable.measure(constraints)
        val badge = badgeMeasurable.measure(Constraints())
        // O tamanho é o do conteúdo: o contador sai do canto e não empurra nada.
        layout(under.width, under.height) {
            under.placeRelative(0, 0)
            badge.placeRelative(under.width - (badge.width * (1 - OUTSIDE)).roundToInt(), -(badge.height * OUTSIDE).roundToInt())
        }
    }
}

@Composable
private fun Badge(value: String?, variant: GiroBadgeVariant, description: String?, modifier: Modifier = Modifier) {
    val spec = GiroBadgeSpec(GiroTheme.colors)
    val isBrand = variant == GiroBadgeVariant.Brand
    val shape = RoundedCornerShape(GiroBadgeSpec.radius)
    val isDot = value.isNullOrEmpty()

    Box(
        modifier = modifier
            .semantics { if (description != null) contentDescription = description }
            // A borda fica por fora e separa o contador do que está embaixo.
            .background(spec.border, shape)
            .padding(GiroBadgeSpec.borderWidth)
            .background(if (isBrand) spec.backgroundBrand else spec.backgroundDefault, shape)
            .then(if (isDot) Modifier.size(GiroBadgeSpec.dotSize) else Modifier.defaultMinSize(GiroBadgeSpec.size, GiroBadgeSpec.size)),
        contentAlignment = Alignment.Center,
    ) {
        if (!isDot) {
            Text(
                text = value,
                color = if (isBrand) spec.colorBrand else spec.colorDefault,
                style = GiroTheme.typography.labelSmall.copy(fontSize = GiroBadgeSpec.fontSize, fontWeight = GiroBadgeSpec.fontWeight),
                maxLines = 1,
                modifier = Modifier
                    .padding(horizontal = GiroBadgeSpec.paddingInline)
                    .semantics { if (description != null) hideFromAccessibility() },
            )
        }
    }
}

private const val MAX_COUNT = 99

// Quanto do contador fica para fora do canto. É o do React, sem token.
private const val OUTSIDE = 0.3f

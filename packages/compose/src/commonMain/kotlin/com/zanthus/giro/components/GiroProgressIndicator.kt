package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroProgressIndicatorSpec

/** A forma do [GiroProgressIndicator]. */
public enum class GiroProgressVariant {
    /** A barra, no topo da área que carrega. */
    Linear,

    /** O círculo, no centro de uma área ainda vazia. */
    Circular,
}

/**
 * Mostra que algo está carregando, com o andamento quando se sabe quanto falta.
 *
 * ```kotlin
 * GiroProgressIndicator(
 *     progress = enviados / total.toFloat(),
 *     modifier = Modifier.semantics { contentDescription = "Enviando arquivos" },
 * )
 * ```
 *
 * Num botão, use o `loading` do [GiroButton].
 *
 * @param progress o andamento, de 0 a 1. `null` quando não se sabe: o indicador corre sem parar.
 */
@Composable
public fun GiroProgressIndicator(
    modifier: Modifier = Modifier,
    progress: Float? = null,
    variant: GiroProgressVariant = GiroProgressVariant.Linear,
) {
    val spec = GiroProgressIndicatorSpec(GiroTheme.colors)
    val cap = StrokeCap.Round
    // 0 de 0 dá NaN, que derrubaria o app: conta como nada feito.
    val current = { progress?.takeUnless(Float::isNaN) ?: 0f }

    when (variant) {
        GiroProgressVariant.Linear -> {
            // A trilha é o fundo: a do Material tem um vão e cobre a ponta redonda do progresso.
            val bar = modifier
                .fillMaxWidth()
                .height(GiroProgressIndicatorSpec.linearHeight)
                .background(spec.trackColor, RoundedCornerShape(GiroProgressIndicatorSpec.radius))
            if (progress == null) {
                LinearProgressIndicator(bar, spec.color, Color.Transparent, cap)
            } else {
                LinearProgressIndicator(current, bar, spec.color, Color.Transparent, cap, drawStopIndicator = {})
            }
        }
        GiroProgressVariant.Circular -> {
            val circle = modifier.size(GiroProgressIndicatorSpec.circularSize)
            val stroke = GiroProgressIndicatorSpec.circularStrokeWidth
            // O Material soma a ponta redonda ao vão. O valor negativo a desconta, e o progresso encosta na trilha.
            if (progress == null) {
                CircularProgressIndicator(circle, spec.color, stroke, spec.trackColor, cap, -stroke)
            } else {
                CircularProgressIndicator(current, circle, spec.color, stroke, spec.trackColor, cap, -stroke)
            }
        }
    }
}

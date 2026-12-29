package com.zanthus.giro.theme

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import com.zanthus.giro.tokens.GiroBrand
import com.zanthus.giro.tokens.GiroColorScheme
import com.zanthus.giro.tokens.giroBrandChecks

/** Um par do contrato de marca abaixo do contraste mínimo ([GiroBrand.MIN_CONTRAST]). */
@Immutable
public data class GiroBrandContrastIssue(
    val scale: String,
    val label: String,
    val isDark: Boolean,
    val ratio: Float,
)

/**
 * Os pares do contrato de marca que esta marca não sustenta, nos dois temas. É a mesma conferência do
 * Playground de temas do Hub; use num teste do app para travar a marca:
 *
 * ```kotlin
 * @Test
 * fun `a marca passa no contraste`() = assertEquals(emptyList(), minhaMarca.contrastIssues())
 * ```
 */
public fun GiroBrand.contrastIssues(): List<GiroBrandContrastIssue> = listOf(false, true).flatMap { isDark ->
    val palette = palette(isDark)
    val colors = if (isDark) GiroColorScheme.dark(palette) else GiroColorScheme.light(palette)
    giroBrandChecks.mapNotNull { check ->
        val applies = when (check.theme) {
            // Sem cores próprias para o escuro, ele repete o claro.
            "both" -> !isDark || dark != null
            "dark" -> isDark
            else -> !isDark
        }
        val ratio = contrast(check.foreground(colors), check.background(colors))
        if (applies && ratio < GiroBrand.MIN_CONTRAST) {
            GiroBrandContrastIssue(check.scale, check.label, isDark, ratio)
        } else {
            null
        }
    }
}

/** Contraste WCAG 2.x entre duas cores (de 1 a 21). */
internal fun contrast(a: Color, b: Color): Float {
    val (dark, light) = listOf(a.luminance(), b.luminance()).sorted()
    return (light + 0.05f) / (dark + 0.05f)
}

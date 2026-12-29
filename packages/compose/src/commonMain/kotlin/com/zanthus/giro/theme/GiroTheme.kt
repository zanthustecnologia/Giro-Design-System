package com.zanthus.giro.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.ColorScheme
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.remember
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import com.zanthus.giro.tokens.GiroBrand
import com.zanthus.giro.tokens.GiroColorScheme
import com.zanthus.giro.tokens.GiroTokens

private val LocalGiroColors = staticCompositionLocalOf<GiroColorScheme> {
    error("Use os componentes do Giro dentro do GiroTheme.")
}

/**
 * Aplica o Giro à tela. Fica uma vez só, em volta do app:
 *
 * ```kotlin
 * GiroTheme(brand = minhaMarca) {
 *     App()
 * }
 * ```
 *
 * Os componentes do Giro leem daqui as cores e a fonte. Um componente do Material usado junto também
 * recebe as cores, a tipografia e os cantos do Giro.
 *
 * @param darkTheme tema escuro. Sem valor, segue o sistema.
 * @param brand a marca do produto. Sem valor, a marca Giro.
 */
@Composable
public fun GiroTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    brand: GiroBrand = GiroBrand.Giro,
    content: @Composable () -> Unit,
) {
    val colors = remember(brand, darkTheme) {
        val palette = brand.palette(darkTheme)
        if (darkTheme) GiroColorScheme.dark(palette) else GiroColorScheme.light(palette)
    }
    val fontFamily = brand.fontFamily ?: figtree()
    val typography = remember(fontFamily) { giroTypography(fontFamily) }
    val material = remember(colors) { colors.toMaterial() }

    CompositionLocalProvider(LocalGiroColors provides colors) {
        MaterialTheme(colorScheme = material, shapes = giroShapes, typography = typography) {
            // O texto solto, fora de um Surface, também sai na cor e na fonte do Giro.
            CompositionLocalProvider(
                LocalContentColor provides colors.textPrimary,
                LocalTextStyle provides typography.bodyLarge,
                content = content,
            )
        }
    }
}

/** O que o [GiroTheme] pôs na tela. */
public object GiroTheme {
    /** Os papéis de cor do Giro no tema e na marca atuais. */
    public val colors: GiroColorScheme
        @Composable @ReadOnlyComposable get() = LocalGiroColors.current

    /** A tipografia do Giro, na fonte da marca. */
    public val typography: Typography
        @Composable @ReadOnlyComposable get() = MaterialTheme.typography
}

private val giroShapes = Shapes(
    extraSmall = RoundedCornerShape(GiroTokens.radiusXs),
    small = RoundedCornerShape(GiroTokens.radiusSm),
    medium = RoundedCornerShape(GiroTokens.radiusMd),
    large = RoundedCornerShape(GiroTokens.radiusLg),
    extraLarge = RoundedCornerShape(GiroTokens.radiusXl),
)

/**
 * Papéis do Giro → esquema do Material, com a mesma correspondência do Flutter. `error` é a cor de
 * texto e borda de erro (o Material a usa assim nos campos) e `onError`, o texto sobre ela.
 */
internal fun GiroColorScheme.toMaterial(): ColorScheme = ColorScheme(
    primary = interactivePrimaryDefault,
    onPrimary = textOnBrand,
    primaryContainer = surfaceBrandSubtle,
    onPrimaryContainer = textPrimary,
    inversePrimary = iconOnInverseBrand,
    secondary = interactiveSecondaryDefault,
    onSecondary = textOnSecondary,
    secondaryContainer = surfaceSubtle,
    onSecondaryContainer = textPrimary,
    // O Giro não tem terciária: a marca.
    tertiary = interactivePrimaryDefault,
    onTertiary = textOnBrand,
    tertiaryContainer = surfaceBrandSubtle,
    onTertiaryContainer = textPrimary,
    background = backgroundDefault,
    onBackground = textPrimary,
    surface = surfaceDefault,
    onSurface = textPrimary,
    surfaceVariant = surfaceSubtle,
    onSurfaceVariant = textSecondary,
    // O Giro não tinge a superfície pela elevação.
    surfaceTint = Color.Transparent,
    inverseSurface = surfaceInverse,
    inverseOnSurface = textInverse,
    error = textAlert,
    onError = textInverse,
    errorContainer = surfaceAlertSubtle,
    onErrorContainer = textPrimary,
    outline = borderDefault,
    outlineVariant = borderSubtle,
    scrim = scrim,
    surfaceBright = surfaceDefault,
    surfaceDim = surfaceSunken,
    surfaceContainerLowest = surfaceDefault,
    surfaceContainerLow = surfaceDefault,
    surfaceContainer = surfaceSubtle,
    surfaceContainerHigh = surfaceDefault,
    surfaceContainerHighest = surfaceSunken,
    // Papéis "fixed": a mesma cor da ação no tema atual.
    primaryFixed = interactivePrimaryDefault,
    primaryFixedDim = interactivePrimaryDefault,
    onPrimaryFixed = textOnBrand,
    onPrimaryFixedVariant = textOnBrand,
    secondaryFixed = interactiveSecondaryDefault,
    secondaryFixedDim = interactiveSecondaryDefault,
    onSecondaryFixed = textOnSecondary,
    onSecondaryFixedVariant = textOnSecondary,
    tertiaryFixed = interactivePrimaryDefault,
    tertiaryFixedDim = interactivePrimaryDefault,
    onTertiaryFixed = textOnBrand,
    onTertiaryFixedVariant = textOnBrand,
)

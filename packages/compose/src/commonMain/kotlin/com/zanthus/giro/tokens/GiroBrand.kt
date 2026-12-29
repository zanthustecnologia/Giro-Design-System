// Gerado por packages/tokens/scripts/build-compose.mjs, a partir de packages/tokens/src.
// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.

package com.zanthus.giro.tokens

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.em
import kotlin.math.roundToInt

/**
 * Marca do produto, pelo contrato de marca do Giro (versão 5): os tokens core que o produto pode
 * trocar e a família tipográfica. `GiroBrand()` é a marca Giro.
 */
@Immutable
public data class GiroBrand(
    /** `--color-brand-primary-100`: Primária, fundo suave. */
    val brandPrimary100: Color = Color(0xFFCADAFF),
    /**
     * `--color-brand-primary-200`: Primária, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 100 com 50% do 300 da própria marca.
     */
    val brandPrimary200: Color? = null,
    /** `--color-brand-primary-300`: Primária, texto, ícone e borda no escuro. */
    val brandPrimary300: Color = Color(0xFF4F83FB),
    /**
     * `--color-brand-primary-400`: Primária, ação no escuro.
     * Se ficar de fora, é calculado: 60% do 500 com 40% do 300 da própria marca.
     */
    val brandPrimary400: Color? = null,
    /** `--color-brand-primary-500`: Primária, principal; hover no escuro. */
    val brandPrimary500: Color = Color(0xFF3B45F2),
    /** `--color-brand-primary-600`: Primária, hover; pressionado no escuro. */
    val brandPrimary600: Color = Color(0xFF3032D6),
    /** `--color-brand-primary-700`: Primária, pressionado; fundo suave no escuro. */
    val brandPrimary700: Color = Color(0xFF0D1874),
    /** `--color-brand-primary-on`: Primária, texto e ícone sobre a cor. */
    val brandPrimaryOn: Color = Color(0xFFFFFFFF),
    /** `--color-brand-secondary-100`: Secundária, fundo suave. */
    val brandSecondary100: Color = Color(0xFFEEFFD8),
    /**
     * `--color-brand-secondary-200`: Secundária, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 100 com 50% do 300 da própria marca.
     */
    val brandSecondary200: Color? = null,
    /** `--color-brand-secondary-300`: Secundária, texto, ícone e borda no escuro. */
    val brandSecondary300: Color = Color(0xFFD3FF9A),
    /**
     * `--color-brand-secondary-400`: Secundária, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 300 com 50% do 500 da própria marca.
     */
    val brandSecondary400: Color? = null,
    /** `--color-brand-secondary-500`: Secundária, principal. */
    val brandSecondary500: Color = Color(0xFF8CD92A),
    /** `--color-brand-secondary-600`: Secundária, hover. */
    val brandSecondary600: Color = Color(0xFF7FC721),
    /** `--color-brand-secondary-700`: Secundária, pressionado; fundo suave no escuro. */
    val brandSecondary700: Color = Color(0xFF549500),
    /** `--color-brand-secondary-on`: Secundária, texto e ícone sobre a cor. */
    val brandSecondaryOn: Color = Color(0xFF111119),
    /** `--color-feedback-success-100`: Sucesso, fundo suave. */
    val feedbackSuccess100: Color = Color(0xFFC1FAE6),
    /**
     * `--color-feedback-success-200`: Sucesso, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 100 com 50% do 300 da própria marca.
     */
    val feedbackSuccess200: Color? = null,
    /** `--color-feedback-success-300`: Sucesso, texto e ícone no escuro. */
    val feedbackSuccess300: Color = Color(0xFF6CF4C3),
    /**
     * `--color-feedback-success-400`: Sucesso, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 300 com 50% do 500 da própria marca.
     */
    val feedbackSuccess400: Color? = null,
    /** `--color-feedback-success-500`: Sucesso, fundo de destaque. */
    val feedbackSuccess500: Color = Color(0xFF0AED9B),
    /**
     * `--color-feedback-success-600`: Sucesso, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 500 com 50% do 700 da própria marca.
     */
    val feedbackSuccess600: Color? = null,
    /** `--color-feedback-success-700`: Sucesso, texto e ícone no claro; fundo suave no escuro. */
    val feedbackSuccess700: Color = Color(0xFF0C784B),
    /** `--color-feedback-alert-100`: Alerta, fundo suave. */
    val feedbackAlert100: Color = Color(0xFFFFC7D8),
    /**
     * `--color-feedback-alert-200`: Alerta, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 100 com 50% do 300 da própria marca.
     */
    val feedbackAlert200: Color? = null,
    /** `--color-feedback-alert-300`: Alerta, texto, ícone e ação no escuro. */
    val feedbackAlert300: Color = Color(0xFFFF7495),
    /**
     * `--color-feedback-alert-400`: Alerta, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 300 com 50% do 500 da própria marca.
     */
    val feedbackAlert400: Color? = null,
    /** `--color-feedback-alert-500`: Alerta, ação no claro. */
    val feedbackAlert500: Color = Color(0xFFE81E42),
    /**
     * `--color-feedback-alert-600`: Alerta, tom intermediário.
     * Se ficar de fora, é calculado: 50% do 500 com 50% do 700 da própria marca.
     */
    val feedbackAlert600: Color? = null,
    /** `--color-feedback-alert-700`: Alerta, texto e ícone no claro; fundo de destaque. */
    val feedbackAlert700: Color = Color(0xFFB4052F),
    /** Família tipográfica, com os pesos 400, 500, 700. Sem ela, a Figtree, que vem no pacote. */
    val fontFamily: FontFamily? = null,
    /** Valores próprios do tema escuro, só o que muda. Sem ele, o escuro usa os mesmos do claro. */
    val dark: GiroBrandDark? = null,
) {
    /** A paleta do tema: a do Giro com os tokens da marca (no escuro, com os valores próprios dele). */
    public fun palette(isDark: Boolean): GiroPalette {
        val own = if (isDark) dark else null
        val brandPrimary100 = own?.brandPrimary100 ?: this.brandPrimary100
        val brandPrimary300 = own?.brandPrimary300 ?: this.brandPrimary300
        val brandPrimary500 = own?.brandPrimary500 ?: this.brandPrimary500
        val brandPrimary600 = own?.brandPrimary600 ?: this.brandPrimary600
        val brandPrimary700 = own?.brandPrimary700 ?: this.brandPrimary700
        val brandPrimaryOn = own?.brandPrimaryOn ?: this.brandPrimaryOn
        val brandSecondary100 = own?.brandSecondary100 ?: this.brandSecondary100
        val brandSecondary300 = own?.brandSecondary300 ?: this.brandSecondary300
        val brandSecondary500 = own?.brandSecondary500 ?: this.brandSecondary500
        val brandSecondary600 = own?.brandSecondary600 ?: this.brandSecondary600
        val brandSecondary700 = own?.brandSecondary700 ?: this.brandSecondary700
        val brandSecondaryOn = own?.brandSecondaryOn ?: this.brandSecondaryOn
        val feedbackSuccess100 = own?.feedbackSuccess100 ?: this.feedbackSuccess100
        val feedbackSuccess300 = own?.feedbackSuccess300 ?: this.feedbackSuccess300
        val feedbackSuccess500 = own?.feedbackSuccess500 ?: this.feedbackSuccess500
        val feedbackSuccess700 = own?.feedbackSuccess700 ?: this.feedbackSuccess700
        val feedbackAlert100 = own?.feedbackAlert100 ?: this.feedbackAlert100
        val feedbackAlert300 = own?.feedbackAlert300 ?: this.feedbackAlert300
        val feedbackAlert500 = own?.feedbackAlert500 ?: this.feedbackAlert500
        val feedbackAlert700 = own?.feedbackAlert700 ?: this.feedbackAlert700
        return GiroPalette(
            brandPrimary100 = brandPrimary100,
            brandPrimary200 = own?.brandPrimary200 ?: brandPrimary200.takeIf { own?.brandPrimary100 == null && own?.brandPrimary300 == null } ?: mix(brandPrimary100, brandPrimary300, 0.5f),
            brandPrimary300 = brandPrimary300,
            brandPrimary400 = own?.brandPrimary400 ?: brandPrimary400.takeIf { own?.brandPrimary500 == null && own?.brandPrimary300 == null } ?: mix(brandPrimary500, brandPrimary300, 0.4f),
            brandPrimary500 = brandPrimary500,
            brandPrimary600 = brandPrimary600,
            brandPrimary700 = brandPrimary700,
            brandPrimaryOn = brandPrimaryOn,
            brandSecondary100 = brandSecondary100,
            brandSecondary200 = own?.brandSecondary200 ?: brandSecondary200.takeIf { own?.brandSecondary100 == null && own?.brandSecondary300 == null } ?: mix(brandSecondary100, brandSecondary300, 0.5f),
            brandSecondary300 = brandSecondary300,
            brandSecondary400 = own?.brandSecondary400 ?: brandSecondary400.takeIf { own?.brandSecondary300 == null && own?.brandSecondary500 == null } ?: mix(brandSecondary300, brandSecondary500, 0.5f),
            brandSecondary500 = brandSecondary500,
            brandSecondary600 = brandSecondary600,
            brandSecondary700 = brandSecondary700,
            brandSecondaryOn = brandSecondaryOn,
            feedbackSuccess100 = feedbackSuccess100,
            feedbackSuccess200 = own?.feedbackSuccess200 ?: feedbackSuccess200.takeIf { own?.feedbackSuccess100 == null && own?.feedbackSuccess300 == null } ?: mix(feedbackSuccess100, feedbackSuccess300, 0.5f),
            feedbackSuccess300 = feedbackSuccess300,
            feedbackSuccess400 = own?.feedbackSuccess400 ?: feedbackSuccess400.takeIf { own?.feedbackSuccess300 == null && own?.feedbackSuccess500 == null } ?: mix(feedbackSuccess300, feedbackSuccess500, 0.5f),
            feedbackSuccess500 = feedbackSuccess500,
            feedbackSuccess600 = own?.feedbackSuccess600 ?: feedbackSuccess600.takeIf { own?.feedbackSuccess500 == null && own?.feedbackSuccess700 == null } ?: mix(feedbackSuccess500, feedbackSuccess700, 0.5f),
            feedbackSuccess700 = feedbackSuccess700,
            feedbackAlert100 = feedbackAlert100,
            feedbackAlert200 = own?.feedbackAlert200 ?: feedbackAlert200.takeIf { own?.feedbackAlert100 == null && own?.feedbackAlert300 == null } ?: mix(feedbackAlert100, feedbackAlert300, 0.5f),
            feedbackAlert300 = feedbackAlert300,
            feedbackAlert400 = own?.feedbackAlert400 ?: feedbackAlert400.takeIf { own?.feedbackAlert300 == null && own?.feedbackAlert500 == null } ?: mix(feedbackAlert300, feedbackAlert500, 0.5f),
            feedbackAlert500 = feedbackAlert500,
            feedbackAlert600 = own?.feedbackAlert600 ?: feedbackAlert600.takeIf { own?.feedbackAlert500 == null && own?.feedbackAlert700 == null } ?: mix(feedbackAlert500, feedbackAlert700, 0.5f),
            feedbackAlert700 = feedbackAlert700,
        )
    }

    public companion object {
        /** A marca Giro. */
        public val Giro: GiroBrand = GiroBrand()

        /** Versão do contrato de marca que esta classe segue. */
        public const val CONTRACT_VERSION: Int = 5

        /** Contraste mínimo de cada par do contrato de marca. */
        public const val MIN_CONTRAST: Float = 4.5f
    }
}

/**
 * Valores da marca só para o tema escuro (bloco `[data-theme="dark"]` do contrato). O que ficar de
 * fora usa o valor do claro.
 */
@Immutable
public data class GiroBrandDark(
    /** `--color-brand-primary-100` no escuro. */
    val brandPrimary100: Color? = null,
    /** `--color-brand-primary-200` no escuro. */
    val brandPrimary200: Color? = null,
    /** `--color-brand-primary-300` no escuro. */
    val brandPrimary300: Color? = null,
    /** `--color-brand-primary-400` no escuro. */
    val brandPrimary400: Color? = null,
    /** `--color-brand-primary-500` no escuro. */
    val brandPrimary500: Color? = null,
    /** `--color-brand-primary-600` no escuro. */
    val brandPrimary600: Color? = null,
    /** `--color-brand-primary-700` no escuro. */
    val brandPrimary700: Color? = null,
    /** `--color-brand-primary-on` no escuro. */
    val brandPrimaryOn: Color? = null,
    /** `--color-brand-secondary-100` no escuro. */
    val brandSecondary100: Color? = null,
    /** `--color-brand-secondary-200` no escuro. */
    val brandSecondary200: Color? = null,
    /** `--color-brand-secondary-300` no escuro. */
    val brandSecondary300: Color? = null,
    /** `--color-brand-secondary-400` no escuro. */
    val brandSecondary400: Color? = null,
    /** `--color-brand-secondary-500` no escuro. */
    val brandSecondary500: Color? = null,
    /** `--color-brand-secondary-600` no escuro. */
    val brandSecondary600: Color? = null,
    /** `--color-brand-secondary-700` no escuro. */
    val brandSecondary700: Color? = null,
    /** `--color-brand-secondary-on` no escuro. */
    val brandSecondaryOn: Color? = null,
    /** `--color-feedback-success-100` no escuro. */
    val feedbackSuccess100: Color? = null,
    /** `--color-feedback-success-200` no escuro. */
    val feedbackSuccess200: Color? = null,
    /** `--color-feedback-success-300` no escuro. */
    val feedbackSuccess300: Color? = null,
    /** `--color-feedback-success-400` no escuro. */
    val feedbackSuccess400: Color? = null,
    /** `--color-feedback-success-500` no escuro. */
    val feedbackSuccess500: Color? = null,
    /** `--color-feedback-success-600` no escuro. */
    val feedbackSuccess600: Color? = null,
    /** `--color-feedback-success-700` no escuro. */
    val feedbackSuccess700: Color? = null,
    /** `--color-feedback-alert-100` no escuro. */
    val feedbackAlert100: Color? = null,
    /** `--color-feedback-alert-200` no escuro. */
    val feedbackAlert200: Color? = null,
    /** `--color-feedback-alert-300` no escuro. */
    val feedbackAlert300: Color? = null,
    /** `--color-feedback-alert-400` no escuro. */
    val feedbackAlert400: Color? = null,
    /** `--color-feedback-alert-500` no escuro. */
    val feedbackAlert500: Color? = null,
    /** `--color-feedback-alert-600` no escuro. */
    val feedbackAlert600: Color? = null,
    /** `--color-feedback-alert-700` no escuro. */
    val feedbackAlert700: Color? = null,
)

// Mistura em sRGB com 8 bits por canal, igual à do contrato (`mixHex`), do Hub e do Flutter: o
// resultado é o mesmo hex em todas as plataformas.
private fun mix(a: Color, b: Color, t: Float): Color {
    val (from, to) = a.toArgb() to b.toArgb()
    fun channel(shift: Int): Int {
        val (x, y) = (from shr shift and 0xFF) to (to shr shift and 0xFF)
        return (x + (y - x) * t).roundToInt()
    }
    return Color(channel(16), channel(8), channel(0))
}

// Um par de cores que a marca precisa sustentar. `theme` é `light` ou `dark` (o par só vale nesse
// tema) ou `both` (nos dois; no escuro, só se a marca tiver valores próprios).
internal class GiroBrandCheck(
    val scale: String,
    val label: String,
    val theme: String,
    val foreground: GiroColorScheme.() -> Color,
    val background: GiroColorScheme.() -> Color,
)

/** Os pares do contrato de marca. */
internal val giroBrandChecks: List<GiroBrandCheck> = listOf(
    GiroBrandCheck("Primária", "Botão (on sobre 500)", "both", { palette.brandPrimaryOn }, { palette.brandPrimary500 }),
    GiroBrandCheck("Primária", "Botão no escuro (on sobre 400)", "dark", { palette.brandPrimaryOn }, { palette.brandPrimary400 }),
    GiroBrandCheck("Primária", "Hover (on sobre 600)", "both", { palette.brandPrimaryOn }, { palette.brandPrimary600 }),
    GiroBrandCheck("Primária", "Pressionado (on sobre 700)", "both", { palette.brandPrimaryOn }, { palette.brandPrimary700 }),
    GiroBrandCheck("Primária", "Texto de marca (500 sobre o fundo)", "light", { palette.brandPrimary500 }, { backgroundDefault }),
    GiroBrandCheck("Primária", "Texto de marca (300 sobre o fundo)", "dark", { palette.brandPrimary300 }, { backgroundDefault }),
    GiroBrandCheck("Primária", "Chip e aviso (texto sobre o 100)", "light", { textPrimary }, { palette.brandPrimary100 }),
    GiroBrandCheck("Primária", "Chip e aviso (texto sobre o 700)", "dark", { textPrimary }, { palette.brandPrimary700 }),
    GiroBrandCheck("Secundária", "Botão (on sobre 500)", "both", { palette.brandSecondaryOn }, { palette.brandSecondary500 }),
    GiroBrandCheck("Secundária", "Hover (on sobre 600)", "both", { palette.brandSecondaryOn }, { palette.brandSecondary600 }),
    GiroBrandCheck("Secundária", "Pressionado (on sobre 700)", "both", { palette.brandSecondaryOn }, { palette.brandSecondary700 }),
    GiroBrandCheck("Sucesso", "Texto sobre sucesso (escuro sobre 500)", "both", { textOnSuccess }, { palette.feedbackSuccess500 }),
    GiroBrandCheck("Sucesso", "Texto de sucesso (700 sobre o fundo)", "light", { palette.feedbackSuccess700 }, { backgroundDefault }),
    GiroBrandCheck("Sucesso", "Texto de sucesso (300 sobre o fundo)", "dark", { palette.feedbackSuccess300 }, { backgroundDefault }),
    GiroBrandCheck("Sucesso", "Chip e aviso (texto sobre o 100)", "light", { textPrimary }, { palette.feedbackSuccess100 }),
    GiroBrandCheck("Sucesso", "Chip e aviso (texto sobre o 700)", "dark", { textPrimary }, { palette.feedbackSuccess700 }),
    GiroBrandCheck("Alerta", "Texto sobre alerta (branco sobre 700)", "both", { textOnAlert }, { palette.feedbackAlert700 }),
    GiroBrandCheck("Alerta", "Texto de alerta (700 sobre o fundo)", "light", { palette.feedbackAlert700 }, { backgroundDefault }),
    GiroBrandCheck("Alerta", "Texto de alerta (300 sobre o fundo)", "dark", { palette.feedbackAlert300 }, { backgroundDefault }),
    GiroBrandCheck("Alerta", "Chip e aviso (texto sobre o 100)", "light", { textPrimary }, { palette.feedbackAlert100 }),
    GiroBrandCheck("Alerta", "Chip e aviso (texto sobre o 700)", "dark", { textPrimary }, { palette.feedbackAlert700 }),
)

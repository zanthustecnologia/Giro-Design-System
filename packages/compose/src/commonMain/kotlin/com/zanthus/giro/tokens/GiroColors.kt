// Gerado por packages/tokens/scripts/build-compose.mjs, a partir de packages/tokens/src.
// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.

package com.zanthus.giro.tokens

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color

/**
 * Cores core do Giro. A marca do produto troca estas cores (contrato de marca do `@giro-ds/tokens`),
 * e os papéis do [GiroColorScheme] acompanham.
 *
 * `GiroPalette()` é a marca Giro. Para a marca do produto, use o [GiroBrand], que troca só o que o
 * contrato de marca permite e monta a paleta de cada tema.
 */
@Immutable
public data class GiroPalette(
    /** `--color-brand-primary-100` */
    val brandPrimary100: Color = Color(0xFFCADAFF),
    /**
     * `--color-brand-primary-200`
     *
     * Meio a meio do 100 com o 300. Completa a escala; nenhum papel usa.
     */
    val brandPrimary200: Color = Color(0xFF8DAFFD),
    /** `--color-brand-primary-300` */
    val brandPrimary300: Color = Color(0xFF4F83FB),
    /**
     * `--color-brand-primary-400`
     *
     * Ação primária no escuro: 60% do 500 com 40% do 300. Texto on a 5,04:1 e 3,73:1 sobre o fundo escuro, onde o 500 fica abaixo de 3:1.
     */
    val brandPrimary400: Color = Color(0xFF435EF6),
    /** `--color-brand-primary-500` */
    val brandPrimary500: Color = Color(0xFF3B45F2),
    /**
     * `--color-brand-primary-600`
     *
     * Hover da ação primária. Mais escuro que o 500, para manter o contraste do on.
     */
    val brandPrimary600: Color = Color(0xFF3032D6),
    /** `--color-brand-primary-700` */
    val brandPrimary700: Color = Color(0xFF0D1874),
    /**
     * `--color-brand-primary-on`
     *
     * Conteúdo (texto e ícone) sobre a cor primária. Produtos whitelabel sobrescrevem junto com a escala.
     */
    val brandPrimaryOn: Color = Color(0xFFFFFFFF),
    /** `--color-brand-secondary-100` */
    val brandSecondary100: Color = Color(0xFFEEFFD8),
    /**
     * `--color-brand-secondary-200`
     *
     * Meio a meio do 100 com o 300. Completa a escala; nenhum papel usa.
     */
    val brandSecondary200: Color = Color(0xFFE1FFB9),
    /** `--color-brand-secondary-300` */
    val brandSecondary300: Color = Color(0xFFD3FF9A),
    /**
     * `--color-brand-secondary-400`
     *
     * Meio a meio do 300 com o 500. Completa a escala; nenhum papel usa.
     */
    val brandSecondary400: Color = Color(0xFFB0EC62),
    /** `--color-brand-secondary-500` */
    val brandSecondary500: Color = Color(0xFF8CD92A),
    /**
     * `--color-brand-secondary-600`
     *
     * Hover da ação secundária. Mais escuro que o 500, para manter o contraste do on.
     */
    val brandSecondary600: Color = Color(0xFF7FC721),
    /** `--color-brand-secondary-700` */
    val brandSecondary700: Color = Color(0xFF549500),
    /**
     * `--color-brand-secondary-on`
     *
     * Conteúdo (texto e ícone) sobre a cor secundária. Produtos whitelabel sobrescrevem junto com a escala.
     */
    val brandSecondaryOn: Color = Color(0xFF111119),
    /** `--color-feedback-alert-100` */
    val feedbackAlert100: Color = Color(0xFFFFC7D8),
    /**
     * `--color-feedback-alert-200`
     *
     * Meio a meio do 100 com o 300. Completa a escala; nenhum papel usa.
     */
    val feedbackAlert200: Color = Color(0xFFFF9EB7),
    /** `--color-feedback-alert-300` */
    val feedbackAlert300: Color = Color(0xFFFF7495),
    /**
     * `--color-feedback-alert-400`
     *
     * Meio a meio do 300 com o 500. Completa a escala; nenhum papel usa.
     */
    val feedbackAlert400: Color = Color(0xFFF4496C),
    /** `--color-feedback-alert-500` */
    val feedbackAlert500: Color = Color(0xFFE81E42),
    /**
     * `--color-feedback-alert-600`
     *
     * Meio a meio do 500 com o 700. Completa a escala; nenhum papel usa.
     */
    val feedbackAlert600: Color = Color(0xFFCE1239),
    /** `--color-feedback-alert-700` */
    val feedbackAlert700: Color = Color(0xFFB4052F),
    /** `--color-feedback-success-100` */
    val feedbackSuccess100: Color = Color(0xFFC1FAE6),
    /**
     * `--color-feedback-success-200`
     *
     * Meio a meio do 100 com o 300. Completa a escala; nenhum papel usa.
     */
    val feedbackSuccess200: Color = Color(0xFF97F7D5),
    /** `--color-feedback-success-300` */
    val feedbackSuccess300: Color = Color(0xFF6CF4C3),
    /**
     * `--color-feedback-success-400`
     *
     * Meio a meio do 300 com o 500. Completa a escala; nenhum papel usa.
     */
    val feedbackSuccess400: Color = Color(0xFF3BF1AF),
    /** `--color-feedback-success-500` */
    val feedbackSuccess500: Color = Color(0xFF0AED9B),
    /**
     * `--color-feedback-success-600`
     *
     * Meio a meio do 500 com o 700. Completa a escala; nenhum papel usa.
     */
    val feedbackSuccess600: Color = Color(0xFF0BB373),
    /** `--color-feedback-success-700` */
    val feedbackSuccess700: Color = Color(0xFF0C784B),
    /** `--color-neutral-0` */
    val neutral0: Color = Color(0xFFFFFFFF),
    /** `--color-neutral-100` */
    val neutral100: Color = Color(0xFFF5F5FA),
    /** `--color-neutral-200` */
    val neutral200: Color = Color(0xFFE8E8EE),
    /** `--color-neutral-300` */
    val neutral300: Color = Color(0xFFCFD0DA),
    /** `--color-neutral-600` */
    val neutral600: Color = Color(0xFFB8B9BE),
    /** `--color-neutral-700` */
    val neutral700: Color = Color(0xFF88898C),
    /** `--color-neutral-800` */
    val neutral800: Color = Color(0xFF505255),
    /** `--color-neutral-825` */
    val neutral825: Color = Color(0xFF30303B),
    /** `--color-neutral-850` */
    val neutral850: Color = Color(0xFF24242E),
    /** `--color-neutral-875` */
    val neutral875: Color = Color(0xFF1A1A23),
    /** `--color-neutral-900` */
    val neutral900: Color = Color(0xFF111119),
)

/**
 * Papéis de cor do Giro (`--color-*` semânticos), claros ou escuros, para a paleta dada.
 *
 * O `GiroTheme` põe o esquema na tela; leia com `GiroTheme.colors`.
 */
@Immutable
public class GiroColorScheme private constructor(
    /** A paleta da marca neste tema. */
    public val palette: GiroPalette,
    /** `true` no tema escuro. */
    public val isDark: Boolean,
) {
    /** `--color-background-default` */
    public val backgroundDefault: Color = if (isDark) palette.neutral900 else palette.neutral0

    /** `--color-background-subtle` */
    public val backgroundSubtle: Color = if (isDark) palette.neutral875 else palette.neutral100

    /** `--color-background-inverse` */
    public val backgroundInverse: Color = if (isDark) palette.neutral0 else palette.neutral900

    /** `--color-background-brand-subtle` */
    public val backgroundBrandSubtle: Color = if (isDark) palette.brandPrimary700 else palette.brandPrimary100

    /** `--color-background-success-subtle` */
    public val backgroundSuccessSubtle: Color = if (isDark) palette.feedbackSuccess700 else palette.feedbackSuccess100

    /** `--color-background-alert-subtle` */
    public val backgroundAlertSubtle: Color = if (isDark) palette.feedbackAlert700 else palette.feedbackAlert100

    /** `--color-border-subtle` */
    public val borderSubtle: Color = if (isDark) palette.neutral850 else palette.neutral200

    /** `--color-border-default` */
    public val borderDefault: Color = if (isDark) palette.neutral825 else palette.neutral300

    /** `--color-border-strong` */
    public val borderStrong: Color = palette.neutral700

    /** `--color-border-disabled` */
    public val borderDisabled: Color = if (isDark) palette.neutral850 else palette.neutral200

    /** `--color-border-inverse` */
    public val borderInverse: Color = if (isDark) palette.neutral900 else palette.neutral0

    /** `--color-border-brand` */
    public val borderBrand: Color = if (isDark) palette.brandPrimary300 else palette.brandPrimary500

    /** `--color-border-success` */
    public val borderSuccess: Color = if (isDark) palette.feedbackSuccess300 else palette.feedbackSuccess500

    /** `--color-border-alert` */
    public val borderAlert: Color = if (isDark) palette.feedbackAlert300 else palette.feedbackAlert500

    /** `--color-focus-ring-default` */
    public val focusRingDefault: Color = if (isDark) palette.brandPrimary300 else palette.neutral700

    /** `--color-focus-ring-inverse` */
    public val focusRingInverse: Color = if (isDark) palette.neutral900 else palette.neutral0

    /** `--color-icon-primary` */
    public val iconPrimary: Color = if (isDark) palette.neutral0 else palette.neutral900

    /** `--color-icon-secondary` */
    public val iconSecondary: Color = if (isDark) palette.neutral300 else palette.neutral800

    /** `--color-icon-disabled` */
    public val iconDisabled: Color = if (isDark) palette.neutral700 else palette.neutral600

    /** `--color-icon-inverse` */
    public val iconInverse: Color = if (isDark) palette.neutral900 else palette.neutral0

    /** `--color-icon-brand` */
    public val iconBrand: Color = if (isDark) palette.brandPrimary300 else palette.brandPrimary500

    /** `--color-icon-on-brand` */
    public val iconOnBrand: Color = palette.brandPrimaryOn

    /** `--color-icon-on-secondary` */
    public val iconOnSecondary: Color = palette.brandSecondaryOn

    /** `--color-icon-success` */
    public val iconSuccess: Color = if (isDark) palette.feedbackSuccess300 else palette.feedbackSuccess700

    /** `--color-icon-on-success` */
    public val iconOnSuccess: Color = palette.neutral900

    /** `--color-icon-alert` */
    public val iconAlert: Color = if (isDark) palette.feedbackAlert300 else palette.feedbackAlert700

    /** `--color-icon-on-alert` */
    public val iconOnAlert: Color = palette.neutral0

    /** `--color-icon-on-inverse-brand` */
    public val iconOnInverseBrand: Color = if (isDark) palette.brandPrimary500 else palette.brandPrimary300

    /** `--color-icon-on-inverse-success` */
    public val iconOnInverseSuccess: Color = if (isDark) palette.feedbackSuccess700 else palette.feedbackSuccess300

    /** `--color-icon-on-inverse-alert` */
    public val iconOnInverseAlert: Color = if (isDark) palette.feedbackAlert700 else palette.feedbackAlert300

    /** `--color-interactive-primary-default` */
    public val interactivePrimaryDefault: Color = if (isDark) palette.brandPrimary400 else palette.brandPrimary500

    /** `--color-interactive-primary-hover` */
    public val interactivePrimaryHover: Color = if (isDark) palette.brandPrimary500 else palette.brandPrimary600

    /** `--color-interactive-primary-pressed` */
    public val interactivePrimaryPressed: Color = if (isDark) palette.brandPrimary600 else palette.brandPrimary700

    /** `--color-interactive-primary-disabled` */
    public val interactivePrimaryDisabled: Color = if (isDark) palette.neutral700 else palette.neutral300

    /** `--color-interactive-secondary-default` */
    public val interactiveSecondaryDefault: Color = palette.brandSecondary500

    /** `--color-interactive-secondary-hover` */
    public val interactiveSecondaryHover: Color = palette.brandSecondary600

    /** `--color-interactive-secondary-pressed` */
    public val interactiveSecondaryPressed: Color = palette.brandSecondary700

    /** `--color-interactive-secondary-disabled` */
    public val interactiveSecondaryDisabled: Color = if (isDark) palette.neutral700 else palette.neutral300

    /** `--color-interactive-alert-default` */
    public val interactiveAlertDefault: Color = if (isDark) palette.feedbackAlert300 else palette.feedbackAlert500

    /** `--color-interactive-alert-hover` */
    public val interactiveAlertHover: Color = if (isDark) palette.feedbackAlert100 else palette.feedbackAlert300

    /** `--color-interactive-alert-pressed` */
    public val interactiveAlertPressed: Color = if (isDark) palette.feedbackAlert500 else palette.feedbackAlert700

    /** `--color-interactive-alert-disabled` */
    public val interactiveAlertDisabled: Color = if (isDark) palette.neutral700 else palette.neutral300

    /** `--color-scrim` */
    public val scrim: Color = palette.neutral900

    /** `--color-surface-default` */
    public val surfaceDefault: Color = if (isDark) palette.neutral900 else palette.neutral0

    /** `--color-surface-subtle` */
    public val surfaceSubtle: Color = if (isDark) palette.neutral875 else palette.neutral100

    /** `--color-surface-sunken` */
    public val surfaceSunken: Color = if (isDark) palette.neutral850 else palette.neutral200

    /** `--color-surface-pressed` */
    public val surfacePressed: Color = if (isDark) palette.neutral825 else palette.neutral300

    /** `--color-surface-inverse` */
    public val surfaceInverse: Color = if (isDark) palette.neutral0 else palette.neutral900

    /** `--color-surface-inverse-subtle` */
    public val surfaceInverseSubtle: Color = if (isDark) palette.neutral100 else palette.neutral800

    /** `--color-surface-brand-default` */
    public val surfaceBrandDefault: Color = palette.brandPrimary500

    /** `--color-surface-brand-subtle` */
    public val surfaceBrandSubtle: Color = if (isDark) palette.brandPrimary700 else palette.brandPrimary100

    /** `--color-surface-success-default` */
    public val surfaceSuccessDefault: Color = palette.feedbackSuccess500

    /** `--color-surface-success-subtle` */
    public val surfaceSuccessSubtle: Color = if (isDark) palette.feedbackSuccess700 else palette.feedbackSuccess100

    /** `--color-surface-alert-default` */
    public val surfaceAlertDefault: Color = palette.feedbackAlert700

    /** `--color-surface-alert-subtle` */
    public val surfaceAlertSubtle: Color = if (isDark) palette.feedbackAlert700 else palette.feedbackAlert100

    /** `--color-text-primary` */
    public val textPrimary: Color = if (isDark) palette.neutral0 else palette.neutral900

    /** `--color-text-secondary` */
    public val textSecondary: Color = if (isDark) palette.neutral300 else palette.neutral800

    /** `--color-text-placeholder` */
    public val textPlaceholder: Color = if (isDark) palette.neutral600 else palette.neutral800

    /** `--color-text-disabled` */
    public val textDisabled: Color = if (isDark) palette.neutral700 else palette.neutral600

    /** `--color-text-inverse` */
    public val textInverse: Color = if (isDark) palette.neutral900 else palette.neutral0

    /** `--color-text-brand` */
    public val textBrand: Color = if (isDark) palette.brandPrimary300 else palette.brandPrimary500

    /** `--color-text-on-brand` */
    public val textOnBrand: Color = palette.brandPrimaryOn

    /** `--color-text-on-secondary` */
    public val textOnSecondary: Color = palette.brandSecondaryOn

    /** `--color-text-success` */
    public val textSuccess: Color = if (isDark) palette.feedbackSuccess300 else palette.feedbackSuccess700

    /** `--color-text-on-success` */
    public val textOnSuccess: Color = palette.neutral900

    /** `--color-text-alert` */
    public val textAlert: Color = if (isDark) palette.feedbackAlert300 else palette.feedbackAlert700

    /** `--color-text-on-alert` */
    public val textOnAlert: Color = palette.neutral0

    override fun equals(other: Any?): Boolean =
        other is GiroColorScheme && other.isDark == isDark && other.palette == palette

    override fun hashCode(): Int = 31 * palette.hashCode() + isDark.hashCode()

    public companion object {
        /** Tema claro. */
        public fun light(palette: GiroPalette = GiroPalette()): GiroColorScheme = GiroColorScheme(palette, isDark = false)

        /** Tema escuro. A paleta é a do claro, se a marca não tiver cores próprias para o escuro. */
        public fun dark(palette: GiroPalette = GiroPalette()): GiroColorScheme = GiroColorScheme(palette, isDark = true)
    }
}

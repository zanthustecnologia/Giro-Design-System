// Gerado por packages/tokens/scripts/build-compose.mjs, a partir de packages/tokens/src.
// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.

package com.zanthus.giro.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.shadow.Shadow
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.DpOffset
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

/**
 * Tokens semânticos do Giro que não mudam com o tema nem com a marca: espaço, tamanho, raio,
 * borda, tipografia, movimento, opacidade e sombra.
 *
 * O nome é o do CSS em camelCase: `--space-inset-sm` → `GiroTokens.spaceInsetSm`. Durações em
 * milissegundos, como o `tween` recebe.
 *
 * A família tipográfica não está aqui: ela é da marca e vem do tema (`GiroTheme.typography`).
 */
public object GiroTokens {
    /** `--border-width-default` */
    public val borderWidthDefault: Dp = 1.dp

    /** `--border-width-medium` */
    public val borderWidthMedium: Dp = 2.dp

    /** `--border-width-strong` */
    public val borderWidthStrong: Dp = 4.dp

    /** `--border-width-focus` */
    public val borderWidthFocus: Dp = 2.dp

    /** `--motion-duration-interact` */
    public val motionDurationInteract: Int = 120

    /** `--motion-duration-appear` */
    public val motionDurationAppear: Int = 180

    /** `--motion-duration-disappear` */
    public val motionDurationDisappear: Int = 120

    /** `--motion-duration-expand` */
    public val motionDurationExpand: Int = 240

    /** `--motion-duration-collapse` */
    public val motionDurationCollapse: Int = 180

    /** `--motion-duration-page` */
    public val motionDurationPage: Int = 320

    /** `--motion-easing-enter` */
    public val motionEasingEnter: CubicBezierEasing = CubicBezierEasing(0f, 0f, 0f, 1f)

    /** `--motion-easing-exit` */
    public val motionEasingExit: CubicBezierEasing = CubicBezierEasing(0.3f, 0f, 1f, 1f)

    /** `--opacity-hover` */
    public val opacityHover: Float = 0.08f

    /** `--opacity-pressed` */
    public val opacityPressed: Float = 0.12f

    /** `--opacity-overlay` */
    public val opacityOverlay: Float = 0.24f

    /** `--opacity-disabled` */
    public val opacityDisabled: Float = 0.32f

    /** `--opacity-scrim` */
    public val opacityScrim: Float = 0.3f

    /** `--radius-xs` */
    public val radiusXs: Dp = 4.dp

    /** `--radius-sm` */
    public val radiusSm: Dp = 8.dp

    /** `--radius-md` */
    public val radiusMd: Dp = 12.dp

    /** `--radius-lg` */
    public val radiusLg: Dp = 16.dp

    /** `--radius-xl` */
    public val radiusXl: Dp = 24.dp

    /** `--radius-full` */
    public val radiusFull: Dp = 500.dp

    /** `--radius-round` */
    public val radiusRound: Dp = 9999.dp

    /** `--shadow-raised` */
    public val shadowRaised: List<Shadow> = listOf(Shadow(radius = 2.dp, spread = 0.dp, color = Color(0x14000000), offset = DpOffset(0.dp, 1.dp)))

    /** `--shadow-overlay` */
    public val shadowOverlay: List<Shadow> = listOf(Shadow(radius = 16.dp, spread = 0.dp, color = Color(0x33000000), offset = DpOffset(0.dp, 2.dp)))

    /** `--shadow-dialog` */
    public val shadowDialog: List<Shadow> = listOf(Shadow(radius = 24.dp, spread = 0.dp, color = Color(0x24000000), offset = DpOffset(0.dp, 8.dp)))

    /** `--size-component-xs` */
    public val sizeComponentXs: Dp = 24.dp

    /** `--size-component-sm` */
    public val sizeComponentSm: Dp = 32.dp

    /** `--size-component-md` */
    public val sizeComponentMd: Dp = 36.dp

    /** `--size-component-lg` */
    public val sizeComponentLg: Dp = 44.dp

    /** `--size-component-xl` */
    public val sizeComponentXl: Dp = 48.dp

    /** `--size-component-2xl` */
    public val sizeComponent2xl: Dp = 56.dp

    /** `--size-icon-xs` */
    public val sizeIconXs: Dp = 12.dp

    /** `--size-icon-sm` */
    public val sizeIconSm: Dp = 16.dp

    /** `--size-icon-md` */
    public val sizeIconMd: Dp = 20.dp

    /** `--size-icon-lg` */
    public val sizeIconLg: Dp = 24.dp

    /** `--space-container-sm` */
    public val spaceContainerSm: Dp = 16.dp

    /** `--space-container-md` */
    public val spaceContainerMd: Dp = 24.dp

    /** `--space-container-lg` */
    public val spaceContainerLg: Dp = 32.dp

    /** `--space-container-xl` */
    public val spaceContainerXl: Dp = 40.dp

    /** `--space-container-2xl` */
    public val spaceContainer2xl: Dp = 48.dp

    /** `--space-gap-2xs` */
    public val spaceGap2xs: Dp = 4.dp

    /** `--space-gap-xs` */
    public val spaceGapXs: Dp = 8.dp

    /** `--space-gap-sm` */
    public val spaceGapSm: Dp = 12.dp

    /** `--space-gap-md` */
    public val spaceGapMd: Dp = 16.dp

    /** `--space-gap-lg` */
    public val spaceGapLg: Dp = 24.dp

    /** `--space-gap-xl` */
    public val spaceGapXl: Dp = 32.dp

    /** `--space-inset-2xs` */
    public val spaceInset2xs: Dp = 4.dp

    /** `--space-inset-xs` */
    public val spaceInsetXs: Dp = 8.dp

    /** `--space-inset-sm` */
    public val spaceInsetSm: Dp = 12.dp

    /** `--space-inset-md` */
    public val spaceInsetMd: Dp = 16.dp

    /** `--space-inset-lg` */
    public val spaceInsetLg: Dp = 24.dp

    /** `--space-inset-xl` */
    public val spaceInsetXl: Dp = 32.dp

    /** `--space-stack-2xs` */
    public val spaceStack2xs: Dp = 4.dp

    /** `--space-stack-xs` */
    public val spaceStackXs: Dp = 8.dp

    /** `--space-stack-sm` */
    public val spaceStackSm: Dp = 12.dp

    /** `--space-stack-md` */
    public val spaceStackMd: Dp = 16.dp

    /** `--space-stack-lg` */
    public val spaceStackLg: Dp = 24.dp

    /** `--space-stack-xl` */
    public val spaceStackXl: Dp = 32.dp

    /** `--space-stack-2xl` */
    public val spaceStack2xl: Dp = 40.dp

    /** `--font-letter-spacing-label` */
    public val fontLetterSpacingLabel: TextUnit = 0.02.em

    /** `--font-letter-spacing-body` */
    public val fontLetterSpacingBody: TextUnit = 0.em

    /** `--font-letter-spacing-heading` */
    public val fontLetterSpacingHeading: TextUnit = (-0.02).em

    /** `--font-letter-spacing-display` */
    public val fontLetterSpacingDisplay: TextUnit = (-0.02).em

    /** `--font-line-height-label-sm` */
    public val fontLineHeightLabelSm: TextUnit = 12.sp

    /** `--font-line-height-label-md` */
    public val fontLineHeightLabelMd: TextUnit = 16.sp

    /** `--font-line-height-label-lg` */
    public val fontLineHeightLabelLg: TextUnit = 20.sp

    /** `--font-line-height-body-sm` */
    public val fontLineHeightBodySm: TextUnit = 20.sp

    /** `--font-line-height-body-md` */
    public val fontLineHeightBodyMd: TextUnit = 24.sp

    /** `--font-line-height-body-lg` */
    public val fontLineHeightBodyLg: TextUnit = 28.sp

    /** `--font-line-height-title-sm` */
    public val fontLineHeightTitleSm: TextUnit = 24.sp

    /** `--font-line-height-title-md` */
    public val fontLineHeightTitleMd: TextUnit = 28.sp

    /** `--font-line-height-title-lg` */
    public val fontLineHeightTitleLg: TextUnit = 32.sp

    /** `--font-line-height-heading-sm` */
    public val fontLineHeightHeadingSm: TextUnit = 32.sp

    /** `--font-line-height-heading-md` */
    public val fontLineHeightHeadingMd: TextUnit = 40.sp

    /** `--font-line-height-heading-lg` */
    public val fontLineHeightHeadingLg: TextUnit = 48.sp

    /** `--font-line-height-display-sm` */
    public val fontLineHeightDisplaySm: TextUnit = 56.sp

    /** `--font-line-height-display-md` */
    public val fontLineHeightDisplayMd: TextUnit = 64.sp

    /** `--font-line-height-display-lg` */
    public val fontLineHeightDisplayLg: TextUnit = 96.sp

    /** `--font-size-label-sm` */
    public val fontSizeLabelSm: TextUnit = 12.sp

    /** `--font-size-label-md` */
    public val fontSizeLabelMd: TextUnit = 14.sp

    /** `--font-size-label-lg` */
    public val fontSizeLabelLg: TextUnit = 16.sp

    /** `--font-size-body-sm` */
    public val fontSizeBodySm: TextUnit = 14.sp

    /** `--font-size-body-md` */
    public val fontSizeBodyMd: TextUnit = 16.sp

    /** `--font-size-body-lg` */
    public val fontSizeBodyLg: TextUnit = 18.sp

    /** `--font-size-title-sm` */
    public val fontSizeTitleSm: TextUnit = 18.sp

    /** `--font-size-title-md` */
    public val fontSizeTitleMd: TextUnit = 20.sp

    /** `--font-size-title-lg` */
    public val fontSizeTitleLg: TextUnit = 24.sp

    /** `--font-size-heading-sm` */
    public val fontSizeHeadingSm: TextUnit = 28.sp

    /** `--font-size-heading-md` */
    public val fontSizeHeadingMd: TextUnit = 32.sp

    /** `--font-size-heading-lg` */
    public val fontSizeHeadingLg: TextUnit = 40.sp

    /** `--font-size-display-sm` */
    public val fontSizeDisplaySm: TextUnit = 48.sp

    /** `--font-size-display-md` */
    public val fontSizeDisplayMd: TextUnit = 64.sp

    /** `--font-size-display-lg` */
    public val fontSizeDisplayLg: TextUnit = 96.sp

    /** `--font-weight-label` */
    public val fontWeightLabel: FontWeight = FontWeight(500)

    /** `--font-weight-label-strong` */
    public val fontWeightLabelStrong: FontWeight = FontWeight(700)

    /** `--font-weight-body` */
    public val fontWeightBody: FontWeight = FontWeight(400)

    /** `--font-weight-title` */
    public val fontWeightTitle: FontWeight = FontWeight(500)

    /** `--font-weight-title-strong` */
    public val fontWeightTitleStrong: FontWeight = FontWeight(700)

    /** `--font-weight-heading` */
    public val fontWeightHeading: FontWeight = FontWeight(700)

    /** `--font-weight-display` */
    public val fontWeightDisplay: FontWeight = FontWeight(700)
}

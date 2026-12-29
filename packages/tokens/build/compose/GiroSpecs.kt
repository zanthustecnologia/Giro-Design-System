// Gerado por packages/tokens/scripts/build-compose.mjs, a partir de packages/tokens/src.
// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.

package com.zanthus.giro.tokens

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp

/**
 * Tokens do componente (`--app-bar-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroAppBarSpec(public val colors: GiroColorScheme) {
    /** `--app-bar-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--app-bar-border` */
    public val border: Color get() = colors.borderSubtle

    /** `--app-bar-icon-color` */
    public val iconColor: Color get() = colors.iconPrimary

    /** `--app-bar-title-color` */
    public val titleColor: Color get() = colors.textPrimary

    public companion object {
        /** `--app-bar-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--app-bar-height` */
        public val height: Dp get() = GiroTokens.sizeComponent2xl

        /** `--app-bar-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--app-bar-title-font-size` */
        public val titleFontSize: TextUnit get() = GiroTokens.fontSizeTitleMd

        /** `--app-bar-title-font-weight` */
        public val titleFontWeight: FontWeight get() = GiroTokens.fontWeightTitleStrong
    }
}

/**
 * Tokens do componente (`--autocomplete-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroAutocompleteSpec(public val colors: GiroColorScheme) {
    public companion object {
        /** `--autocomplete-list-max-height` */
        public val listMaxHeight: Dp get() = 200.dp

        /** `--autocomplete-offset` */
        public val offset: Dp get() = GiroTokens.spaceGap2xs
    }
}

/**
 * Tokens do componente (`--avatar-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroAvatarSpec(public val colors: GiroColorScheme) {
    /** `--avatar-background` */
    public val background: Color get() = colors.surfaceSunken

    /** `--avatar-color` */
    public val color: Color get() = colors.textPrimary

    public companion object {
        /** `--avatar-radius` */
        public val radius: Dp get() = GiroTokens.radiusRound

        /** `--avatar-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--avatar-sm-size` */
        public val smSize: Dp get() = GiroTokens.sizeComponentSm

        /** `--avatar-sm-font-size` */
        public val smFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--avatar-sm-icon-size` */
        public val smIconSize: Dp get() = GiroTokens.sizeIconSm

        /** `--avatar-lg-size` */
        public val lgSize: Dp get() = GiroTokens.sizeComponentLg

        /** `--avatar-lg-font-size` */
        public val lgFontSize: TextUnit get() = GiroTokens.fontSizeBodyLg

        /** `--avatar-lg-icon-size` */
        public val lgIconSize: Dp get() = GiroTokens.sizeIconLg
    }
}

/**
 * Tokens do componente (`--badge-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroBadgeSpec(public val colors: GiroColorScheme) {
    /** `--badge-background-default` */
    public val backgroundDefault: Color get() = colors.surfaceAlertDefault

    /** `--badge-background-brand` */
    public val backgroundBrand: Color get() = colors.surfaceBrandDefault

    /** `--badge-color-default` */
    public val colorDefault: Color get() = colors.textOnAlert

    /** `--badge-color-brand` */
    public val colorBrand: Color get() = colors.textOnBrand

    /** `--badge-border` */
    public val border: Color get() = colors.surfaceDefault

    public companion object {
        /** `--badge-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthMedium

        /** `--badge-radius` */
        public val radius: Dp get() = GiroTokens.radiusFull

        /** `--badge-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--badge-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--badge-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInset2xs

        /** `--badge-size` */
        public val size: Dp get() = 20.dp

        /** `--badge-dot-size` */
        public val dotSize: Dp get() = 8.dp

        /** `--badge-status-gap` */
        public val statusGap: Dp get() = GiroTokens.spaceGapXs
    }
}

/**
 * Tokens do componente (`--bottom-sheet-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroBottomSheetSpec(public val colors: GiroColorScheme) {
    /** `--bottom-sheet-overlay` */
    public val overlay: Color get() = colors.scrim

    /** `--bottom-sheet-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--bottom-sheet-handle-color` */
    public val handleColor: Color get() = colors.borderStrong

    /** `--bottom-sheet-title-color` */
    public val titleColor: Color get() = colors.textPrimary

    /** `--bottom-sheet-content-color` */
    public val contentColor: Color get() = colors.textPrimary

    public companion object {
        /** `--bottom-sheet-radius` */
        public val radius: Dp get() = GiroTokens.radiusLg

        /** `--bottom-sheet-padding` */
        public val padding: Dp get() = GiroTokens.spaceInsetMd

        /** `--bottom-sheet-max-height` */
        public val maxHeight: Float get() = 0.9f

        /** `--bottom-sheet-header-gap` */
        public val headerGap: Dp get() = GiroTokens.spaceGapXs

        /** `--bottom-sheet-title-font-size` */
        public val titleFontSize: TextUnit get() = GiroTokens.fontSizeTitleLg

        /** `--bottom-sheet-title-font-weight` */
        public val titleFontWeight: FontWeight get() = GiroTokens.fontWeightTitleStrong

        /** `--bottom-sheet-content-font-size` */
        public val contentFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--bottom-sheet-content-font-weight` */
        public val contentFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--bottom-sheet-footer-gap` */
        public val footerGap: Dp get() = GiroTokens.spaceGapMd
    }
}

/**
 * Tokens do componente (`--button-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroButtonSpec(public val colors: GiroColorScheme) {
    /** `--button-filled-background-default` */
    public val filledBackgroundDefault: Color get() = colors.interactivePrimaryDefault

    /** `--button-filled-background-hover` */
    public val filledBackgroundHover: Color get() = colors.interactivePrimaryHover

    /** `--button-filled-background-pressed` */
    public val filledBackgroundPressed: Color get() = colors.interactivePrimaryPressed

    /** `--button-filled-background-disabled` */
    public val filledBackgroundDisabled: Color get() = colors.surfaceSubtle

    /** `--button-filled-color-default` */
    public val filledColorDefault: Color get() = colors.textOnBrand

    /** `--button-filled-color-disabled` */
    public val filledColorDisabled: Color get() = colors.textDisabled

    /** `--button-outlined-background-default` */
    public val outlinedBackgroundDefault: Color get() = colors.surfaceDefault

    /** `--button-outlined-background-hover` */
    public val outlinedBackgroundHover: Color get() = colors.surfaceSunken

    /** `--button-outlined-background-pressed` */
    public val outlinedBackgroundPressed: Color get() = colors.surfacePressed

    /** `--button-outlined-background-disabled` */
    public val outlinedBackgroundDisabled: Color get() = colors.surfaceDefault

    /** `--button-outlined-color-default` */
    public val outlinedColorDefault: Color get() = colors.textBrand

    /** `--button-outlined-color-disabled` */
    public val outlinedColorDisabled: Color get() = colors.textDisabled

    /** `--button-outlined-border-default` */
    public val outlinedBorderDefault: Color get() = colors.borderDefault

    /** `--button-outlined-border-disabled` */
    public val outlinedBorderDisabled: Color get() = colors.borderSubtle

    /** `--button-ghost-background-hover` */
    public val ghostBackgroundHover: Color get() = colors.surfaceSunken

    /** `--button-ghost-background-pressed` */
    public val ghostBackgroundPressed: Color get() = colors.surfacePressed

    /** `--button-ghost-color-default` */
    public val ghostColorDefault: Color get() = colors.textBrand

    /** `--button-ghost-color-disabled` */
    public val ghostColorDisabled: Color get() = colors.textDisabled

    /** `--button-text-background-hover` */
    public val textBackgroundHover: Color get() = colors.surfaceSunken

    /** `--button-text-background-pressed` */
    public val textBackgroundPressed: Color get() = colors.surfacePressed

    /** `--button-text-color-default` */
    public val textColorDefault: Color get() = colors.textBrand

    /** `--button-text-color-disabled` */
    public val textColorDisabled: Color get() = colors.textDisabled

    /** `--button-focus-outline-color` */
    public val focusOutlineColor: Color get() = colors.focusRingDefault

    public companion object {
        /** `--button-outlined-border-width` */
        public val outlinedBorderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--button-ghost-lg-padding-inline` */
        public val ghostLgPaddingInline: Dp get() = GiroTokens.spaceInsetSm

        /** `--button-ghost-sm-padding-inline` */
        public val ghostSmPaddingInline: Dp get() = GiroTokens.spaceInsetXs

        /** `--button-ghost-sm-padding-inline-icon` */
        public val ghostSmPaddingInlineIcon: Dp get() = GiroTokens.spaceInset2xs

        /** `--button-text-lg-padding-inline` */
        public val textLgPaddingInline: Dp get() = GiroTokens.spaceInset2xs

        /** `--button-text-sm-padding-inline` */
        public val textSmPaddingInline: Dp get() = GiroTokens.spaceInset2xs

        /** `--button-text-sm-padding-inline-icon` */
        public val textSmPaddingInlineIcon: Dp get() = GiroTokens.spaceInset2xs

        /** `--button-focus-outline-width` */
        public val focusOutlineWidth: Dp get() = GiroTokens.borderWidthStrong

        /** `--button-focus-outline-offset` */
        public val focusOutlineOffset: Dp get() = GiroTokens.borderWidthMedium

        /** `--button-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapXs

        /** `--button-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--button-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeLabelMd

        /** `--button-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--button-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconSm

        /** `--button-lg-height` */
        public val lgHeight: Dp get() = GiroTokens.sizeComponentLg

        /** `--button-lg-padding-inline` */
        public val lgPaddingInline: Dp get() = GiroTokens.spaceInsetLg

        /** `--button-lg-min-width` */
        public val lgMinWidth: Dp get() = 92.dp

        /** `--button-lg-padding-inline-icon` */
        public val lgPaddingInlineIcon: Dp get() = GiroTokens.spaceInsetMd

        /** `--button-lg-icon-size` */
        public val lgIconSize: Dp get() = GiroTokens.sizeComponentLg

        /** `--button-sm-height` */
        public val smHeight: Dp get() = GiroTokens.sizeComponentMd

        /** `--button-sm-padding-inline` */
        public val smPaddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--button-sm-min-width` */
        public val smMinWidth: Dp get() = 76.dp

        /** `--button-sm-padding-inline-icon` */
        public val smPaddingInlineIcon: Dp get() = GiroTokens.spaceInsetXs

        /** `--button-sm-icon-size` */
        public val smIconSize: Dp get() = GiroTokens.sizeComponentMd
    }
}

/**
 * Tokens do componente (`--calendar-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroCalendarSpec(public val colors: GiroColorScheme) {
    /** `--calendar-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--calendar-color` */
    public val color: Color get() = colors.textPrimary

    /** `--calendar-selected-background` */
    public val selectedBackground: Color get() = colors.interactivePrimaryDefault

    /** `--calendar-selected-color` */
    public val selectedColor: Color get() = colors.textOnBrand

    /** `--calendar-selected-border` */
    public val selectedBorder: Color get() = colors.borderBrand

    /** `--calendar-range-background` */
    public val rangeBackground: Color get() = colors.surfaceBrandSubtle

    /** `--calendar-today-color` */
    public val todayColor: Color get() = colors.textBrand

    /** `--calendar-hover-background` */
    public val hoverBackground: Color get() = colors.surfaceSunken

    public companion object {
        /** `--calendar-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--calendar-padding` */
        public val padding: Dp get() = GiroTokens.spaceInsetLg

        /** `--calendar-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--calendar-weekday-font-weight` */
        public val weekdayFontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--calendar-weekday-font-size` */
        public val weekdayFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--calendar-day-size` */
        public val daySize: Dp get() = GiroTokens.sizeComponentMd

        /** `--calendar-day-radius` */
        public val dayRadius: Dp get() = GiroTokens.radiusRound

        /** `--calendar-day-border-width` */
        public val dayBorderWidth: Dp get() = GiroTokens.borderWidthMedium

        /** `--calendar-day-font-size` */
        public val dayFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--calendar-caption-font-size` */
        public val captionFontSize: TextUnit get() = GiroTokens.fontSizeLabelLg

        /** `--calendar-nav-size` */
        public val navSize: Dp get() = GiroTokens.sizeIconSm

        /** `--calendar-cell-radius` */
        public val cellRadius: Dp get() = GiroTokens.radiusFull

        /** `--calendar-cell-font-size` */
        public val cellFontSize: TextUnit get() = GiroTokens.fontSizeLabelMd

        /** `--calendar-gap-xs` */
        public val gapXs: Dp get() = GiroTokens.spaceGap2xs

        /** `--calendar-gap-sm` */
        public val gapSm: Dp get() = GiroTokens.spaceGapXs

        /** `--calendar-gap-md` */
        public val gapMd: Dp get() = GiroTokens.spaceGapMd

        /** `--calendar-gap-lg` */
        public val gapLg: Dp get() = GiroTokens.spaceGapLg

        /** `--calendar-gap-xl` */
        public val gapXl: Dp get() = GiroTokens.spaceGapXl
    }
}

/**
 * Tokens do componente (`--callout-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroCalloutSpec(public val colors: GiroColorScheme) {
    /** `--callout-background-default` */
    public val backgroundDefault: Color get() = colors.surfaceSunken

    /** `--callout-background-brand` */
    public val backgroundBrand: Color get() = colors.surfaceBrandSubtle

    /** `--callout-background-success` */
    public val backgroundSuccess: Color get() = colors.surfaceSuccessSubtle

    /** `--callout-background-alert` */
    public val backgroundAlert: Color get() = colors.surfaceAlertSubtle

    /** `--callout-color` */
    public val color: Color get() = colors.textPrimary

    /** `--callout-focus-outline-color` */
    public val focusOutlineColor: Color get() = colors.focusRingDefault

    public companion object {
        /** `--callout-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--callout-min-height` */
        public val minHeight: Dp get() = GiroTokens.sizeComponentXl

        /** `--callout-min-height-with-title` */
        public val minHeightWithTitle: Dp get() = 84.dp

        /** `--callout-padding` */
        public val padding: Dp get() = GiroTokens.spaceInsetMd

        /** `--callout-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapXs

        /** `--callout-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconLg

        /** `--callout-icon-gap` */
        public val iconGap: Dp get() = GiroTokens.spaceGapMd

        /** `--callout-title-font-size` */
        public val titleFontSize: TextUnit get() = GiroTokens.fontSizeTitleSm

        /** `--callout-title-font-weight` */
        public val titleFontWeight: FontWeight get() = GiroTokens.fontWeightTitleStrong

        /** `--callout-text-font-size` */
        public val textFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--callout-text-font-weight` */
        public val textFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--callout-dismiss-radius` */
        public val dismissRadius: Dp get() = GiroTokens.radiusXs

        /** `--callout-focus-outline-width` */
        public val focusOutlineWidth: Dp get() = GiroTokens.borderWidthFocus
    }
}

/**
 * Tokens do componente (`--card-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroCardSpec(public val colors: GiroColorScheme) {
    /** `--card-background-default` */
    public val backgroundDefault: Color get() = colors.surfaceDefault

    /** `--card-background-filled` */
    public val backgroundFilled: Color get() = colors.surfaceSunken

    /** `--card-border-default` */
    public val borderDefault: Color get() = colors.borderDefault

    /** `--card-border-hover` */
    public val borderHover: Color get() = colors.borderBrand

    public companion object {
        /** `--card-padding` */
        public val padding: Dp get() = GiroTokens.spaceContainerSm

        /** `--card-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--card-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault
    }
}

/**
 * Tokens do componente (`--checkbox-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroCheckboxSpec(public val colors: GiroColorScheme) {
    /** `--checkbox-icon-color` */
    public val iconColor: Color get() = colors.iconOnBrand

    /** `--checkbox-border-default` */
    public val borderDefault: Color get() = colors.borderStrong

    /** `--checkbox-border-checked` */
    public val borderChecked: Color get() = colors.borderBrand

    /** `--checkbox-border-disabled` */
    public val borderDisabled: Color get() = colors.interactivePrimaryDisabled

    /** `--checkbox-background-checked` */
    public val backgroundChecked: Color get() = colors.interactivePrimaryDefault

    /** `--checkbox-background-disabled` */
    public val backgroundDisabled: Color get() = colors.interactivePrimaryDisabled

    /** `--checkbox-wrapper-background-hover` */
    public val wrapperBackgroundHover: Color get() = colors.surfaceSunken

    /** `--checkbox-wrapper-background-pressed` */
    public val wrapperBackgroundPressed: Color get() = colors.surfacePressed

    /** `--checkbox-label-color-default` */
    public val labelColorDefault: Color get() = colors.textPrimary

    /** `--checkbox-label-color-disabled` */
    public val labelColorDisabled: Color get() = colors.textDisabled

    public companion object {
        /** `--checkbox-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapXs

        /** `--checkbox-radius` */
        public val radius: Dp get() = GiroTokens.radiusXs

        /** `--checkbox-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthMedium

        /** `--checkbox-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconXs

        /** `--checkbox-wrapper-size` */
        public val wrapperSize: Dp get() = 40.dp

        /** `--checkbox-wrapper-radius` */
        public val wrapperRadius: Dp get() = GiroTokens.radiusRound

        /** `--checkbox-label-font-size` */
        public val labelFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--checkbox-label-font-weight` */
        public val labelFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--checkbox-label-line-height` */
        public val labelLineHeight: TextUnit get() = GiroTokens.fontLineHeightBodyMd
    }
}

/**
 * Tokens do componente (`--chips-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroChipsSpec(public val colors: GiroColorScheme) {
    /** `--chips-background-default` */
    public val backgroundDefault: Color get() = colors.surfaceSunken

    /** `--chips-background-brand` */
    public val backgroundBrand: Color get() = colors.surfaceBrandSubtle

    /** `--chips-background-success` */
    public val backgroundSuccess: Color get() = colors.surfaceSuccessSubtle

    /** `--chips-background-alert` */
    public val backgroundAlert: Color get() = colors.surfaceAlertSubtle

    /** `--chips-background-disabled` */
    public val backgroundDisabled: Color get() = colors.surfaceSubtle

    /** `--chips-color-default` */
    public val colorDefault: Color get() = colors.textPrimary

    /** `--chips-color-disabled` */
    public val colorDisabled: Color get() = colors.textDisabled

    public companion object {
        /** `--chips-padding-block` */
        public val paddingBlock: Dp get() = GiroTokens.spaceInsetXs

        /** `--chips-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--chips-radius` */
        public val radius: Dp get() = GiroTokens.radiusFull

        /** `--chips-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeLabelMd

        /** `--chips-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--chips-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconSm

        /** `--chips-icon-padding-inline` */
        public val iconPaddingInline: Dp get() = GiroTokens.spaceInsetXs
    }
}

/**
 * Tokens do componente (`--container-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroContainerSpec(public val colors: GiroColorScheme) {
    public companion object {
        /** `--container-padding-sm` */
        public val paddingSm: Dp get() = GiroTokens.spaceContainerSm

        /** `--container-padding-md` */
        public val paddingMd: Dp get() = GiroTokens.spaceContainerLg

        /** `--container-padding-lg` */
        public val paddingLg: Dp get() = GiroTokens.spaceContainer2xl
    }
}

/**
 * Tokens do componente (`--date-picker-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroDatePickerSpec(public val colors: GiroColorScheme) {
    public companion object {
        /** `--date-picker-margin-bottom` */
        public val marginBottom: Dp get() = GiroTokens.spaceStackXs
    }
}

/**
 * Tokens do componente (`--dialog-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroDialogSpec(public val colors: GiroColorScheme) {
    /** `--dialog-overlay` */
    public val overlay: Color get() = colors.scrim

    /** `--dialog-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--dialog-border` */
    public val border: Color get() = colors.borderDefault

    /** `--dialog-title-color` */
    public val titleColor: Color get() = colors.textPrimary

    /** `--dialog-description-color` */
    public val descriptionColor: Color get() = colors.textSecondary

    public companion object {
        /** `--dialog-width` */
        public val width: Dp get() = 400.dp

        /** `--dialog-width-compact` */
        public val widthCompact: Dp get() = 312.dp

        /** `--dialog-padding` */
        public val padding: Dp get() = GiroTokens.spaceContainerMd

        /** `--dialog-radius` */
        public val radius: Dp get() = GiroTokens.radiusLg

        /** `--dialog-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--dialog-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapMd

        /** `--dialog-title-margin-bottom` */
        public val titleMarginBottom: Dp get() = GiroTokens.spaceStackMd

        /** `--dialog-title-font-size` */
        public val titleFontSize: TextUnit get() = GiroTokens.fontSizeTitleMd

        /** `--dialog-title-font-weight` */
        public val titleFontWeight: FontWeight get() = GiroTokens.fontWeightTitleStrong

        /** `--dialog-description-margin-bottom` */
        public val descriptionMarginBottom: Dp get() = GiroTokens.spaceStackXl

        /** `--dialog-description-font-size` */
        public val descriptionFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--dialog-description-font-weight` */
        public val descriptionFontWeight: FontWeight get() = GiroTokens.fontWeightBody
    }
}

/**
 * Tokens do componente (`--divider-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroDividerSpec(public val colors: GiroColorScheme) {
    /** `--divider-color` */
    public val color: Color get() = colors.borderSubtle

    public companion object {
        /** `--divider-thickness` */
        public val thickness: Dp get() = GiroTokens.borderWidthDefault

        /** `--divider-space` */
        public val space: Dp get() = GiroTokens.spaceStackMd
    }
}

/**
 * Tokens do componente (`--drawer-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroDrawerSpec(public val colors: GiroColorScheme) {
    /** `--drawer-scrollbar-thumb` */
    public val scrollbarThumb: Color get() = colors.borderStrong

    /** `--drawer-overlay` */
    public val overlay: Color get() = colors.scrim

    /** `--drawer-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--drawer-border` */
    public val border: Color get() = colors.borderDefault

    /** `--drawer-title-color` */
    public val titleColor: Color get() = colors.textPrimary

    /** `--drawer-content-color` */
    public val contentColor: Color get() = colors.textPrimary

    public companion object {
        /** `--drawer-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--drawer-padding` */
        public val padding: Dp get() = GiroTokens.spaceContainerMd

        /** `--drawer-width` */
        public val width: Dp get() = 400.dp

        /** `--drawer-header-gap` */
        public val headerGap: Dp get() = GiroTokens.spaceGapXs

        /** `--drawer-title-font-size` */
        public val titleFontSize: TextUnit get() = GiroTokens.fontSizeTitleLg

        /** `--drawer-title-font-weight` */
        public val titleFontWeight: FontWeight get() = GiroTokens.fontWeightTitleStrong

        /** `--drawer-content-font-size` */
        public val contentFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--drawer-content-font-weight` */
        public val contentFontWeight: FontWeight get() = GiroTokens.fontWeightBody
    }
}

/**
 * Tokens do componente (`--file-upload-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroFileUploadSpec(public val colors: GiroColorScheme) {
    /** `--file-upload-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--file-upload-border-default` */
    public val borderDefault: Color get() = colors.borderDefault

    /** `--file-upload-border-hover` */
    public val borderHover: Color get() = colors.borderStrong

    /** `--file-upload-border-active` */
    public val borderActive: Color get() = colors.borderBrand

    /** `--file-upload-border-error` */
    public val borderError: Color get() = colors.borderAlert

    /** `--file-upload-border-disabled` */
    public val borderDisabled: Color get() = colors.borderDisabled

    /** `--file-upload-dragging-tint` */
    public val draggingTint: Color get() = colors.interactivePrimaryDefault

    /** `--file-upload-focus-outline-color` */
    public val focusOutlineColor: Color get() = colors.focusRingDefault

    /** `--file-upload-icon-background` */
    public val iconBackground: Color get() = colors.surfaceSunken

    /** `--file-upload-icon-color` */
    public val iconColor: Color get() = colors.iconSecondary

    /** `--file-upload-text-color` */
    public val textColor: Color get() = colors.textPlaceholder

    /** `--file-upload-alert-icon-color` */
    public val alertIconColor: Color get() = colors.iconAlert

    /** `--file-upload-alert-icon-background` */
    public val alertIconBackground: Color get() = colors.surfaceAlertSubtle

    /** `--file-upload-alert-text-color` */
    public val alertTextColor: Color get() = colors.textAlert

    /** `--file-upload-thumb-background` */
    public val thumbBackground: Color get() = colors.surfaceSunken

    /** `--file-upload-thumb-icon-color` */
    public val thumbIconColor: Color get() = colors.iconSecondary

    /** `--file-upload-thumb-name-color` */
    public val thumbNameColor: Color get() = colors.textSecondary

    /** `--file-upload-remove-background` */
    public val removeBackground: Color get() = colors.surfaceInverseSubtle

    /** `--file-upload-remove-color` */
    public val removeColor: Color get() = colors.iconInverse

    /** `--file-upload-helper-color` */
    public val helperColor: Color get() = colors.textPlaceholder

    /** `--file-upload-helper-error-color` */
    public val helperErrorColor: Color get() = colors.textAlert

    public companion object {
        /** `--file-upload-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--file-upload-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapXs

        /** `--file-upload-padding-block` */
        public val paddingBlock: Dp get() = GiroTokens.spaceInsetLg

        /** `--file-upload-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--file-upload-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--file-upload-min-height` */
        public val minHeight: Dp get() = 120.dp

        /** `--file-upload-dragging-opacity` */
        public val draggingOpacity: Float get() = 0.08f

        /** `--file-upload-disabled-opacity` */
        public val disabledOpacity: Float get() = 0.5f

        /** `--file-upload-focus-outline-width` */
        public val focusOutlineWidth: Dp get() = GiroTokens.borderWidthFocus

        /** `--file-upload-focus-outline-offset` */
        public val focusOutlineOffset: Dp get() = GiroTokens.borderWidthMedium

        /** `--file-upload-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconLg

        /** `--file-upload-icon-padding` */
        public val iconPadding: Dp get() = GiroTokens.spaceInsetSm

        /** `--file-upload-icon-gap` */
        public val iconGap: Dp get() = GiroTokens.spaceGapSm

        /** `--file-upload-text-font-size` */
        public val textFontSize: TextUnit get() = GiroTokens.fontSizeLabelMd

        /** `--file-upload-text-font-weight` */
        public val textFontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--file-upload-alert-icon-padding` */
        public val alertIconPadding: Dp get() = GiroTokens.spaceInsetXs

        /** `--file-upload-thumb-size` */
        public val thumbSize: Dp get() = 75.dp

        /** `--file-upload-thumb-padding` */
        public val thumbPadding: Dp get() = GiroTokens.spaceInsetXs

        /** `--file-upload-thumb-name-font-size` */
        public val thumbNameFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--file-upload-thumb-name-font-weight` */
        public val thumbNameFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--file-upload-remove-size` */
        public val removeSize: Dp get() = 20.dp

        /** `--file-upload-remove-icon-size` */
        public val removeIconSize: Dp get() = 12.dp

        /** `--file-upload-remove-offset` */
        public val removeOffset: Dp get() = GiroTokens.spaceInsetXs

        /** `--file-upload-remove-padding` */
        public val removePadding: Dp get() = GiroTokens.spaceInset2xs

        /** `--file-upload-helper-font-size` */
        public val helperFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--file-upload-helper-font-weight` */
        public val helperFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--file-upload-helper-padding-top` */
        public val helperPaddingTop: Dp get() = GiroTokens.spaceStackXs
    }
}

/**
 * Tokens do componente (`--filter-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroFilterSpec(public val colors: GiroColorScheme) {
    /** `--filter-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--filter-border` */
    public val border: Color get() = colors.borderDefault

    /** `--filter-scrollbar-thumb` */
    public val scrollbarThumb: Color get() = colors.borderStrong

    /** `--filter-item-color` */
    public val itemColor: Color get() = colors.textPrimary

    /** `--filter-item-color-selected` */
    public val itemColorSelected: Color get() = colors.textBrand

    /** `--filter-item-icon-color` */
    public val itemIconColor: Color get() = colors.iconPrimary

    /** `--filter-item-background-hover` */
    public val itemBackgroundHover: Color get() = colors.surfaceSunken

    /** `--filter-focus-outline-color` */
    public val focusOutlineColor: Color get() = colors.focusRingDefault

    /** `--filter-feedback-color` */
    public val feedbackColor: Color get() = colors.textPlaceholder

    public companion object {
        /** `--filter-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--filter-padding` */
        public val padding: Dp get() = GiroTokens.spaceInsetMd

        /** `--filter-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--filter-search-padding` */
        public val searchPadding: Dp get() = GiroTokens.spaceInsetXs

        /** `--filter-search-padding-top` */
        public val searchPaddingTop: Dp get() = GiroTokens.spaceInsetMd

        /** `--filter-list-gap` */
        public val listGap: Dp get() = GiroTokens.spaceGapXs

        /** `--filter-item-height` */
        public val itemHeight: Dp get() = GiroTokens.sizeComponentLg

        /** `--filter-item-icon-size` */
        public val itemIconSize: Dp get() = GiroTokens.sizeIconSm

        /** `--filter-item-disabled-opacity` */
        public val itemDisabledOpacity: Float get() = 0.5f

        /** `--filter-item-gap` */
        public val itemGap: Dp get() = GiroTokens.spaceGapXs

        /** `--filter-item-padding-inline` */
        public val itemPaddingInline: Dp get() = GiroTokens.spaceInsetXs

        /** `--filter-item-font-size` */
        public val itemFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--filter-item-font-weight` */
        public val itemFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--filter-focus-outline-width` */
        public val focusOutlineWidth: Dp get() = GiroTokens.borderWidthFocus

        /** `--filter-feedback-font-size` */
        public val feedbackFontSize: TextUnit get() = GiroTokens.fontSizeBodySm

        /** `--filter-feedback-padding-block` */
        public val feedbackPaddingBlock: Dp get() = GiroTokens.spaceInsetSm

        /** `--filter-body-gap` */
        public val bodyGap: Dp get() = GiroTokens.spaceGapLg

        /** `--filter-sheet-max-height` */
        public val sheetMaxHeight: Float get() = GiroBottomSheetSpec.maxHeight

        /** `--filter-footer-gap` */
        public val footerGap: Dp get() = GiroTokens.spaceGapMd

        /** `--filter-footer-padding-block` */
        public val footerPaddingBlock: Dp get() = GiroTokens.spaceInsetMd

        /** `--filter-footer-padding-inline` */
        public val footerPaddingInline: Dp get() = GiroTokens.spaceInsetLg
    }
}

/**
 * Tokens do componente (`--label-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroLabelSpec(public val colors: GiroColorScheme) {
    /** `--label-color-default` */
    public val colorDefault: Color get() = colors.textPrimary

    /** `--label-color-required` */
    public val colorRequired: Color get() = colors.textBrand

    /** `--label-color-error` */
    public val colorError: Color get() = colors.textAlert

    /** `--label-color-disabled` */
    public val colorDisabled: Color get() = colors.textDisabled

    /** `--label-icon-info` */
    public val iconInfo: Color get() = colors.iconBrand

    /** `--label-icon-error` */
    public val iconError: Color get() = colors.iconAlert

    /** `--label-icon-disabled` */
    public val iconDisabled: Color get() = colors.iconDisabled

    public companion object {
        /** `--label-gap` */
        public val gap: Dp get() = GiroTokens.spaceGap2xs

        /** `--label-margin-bottom` */
        public val marginBottom: Dp get() = GiroTokens.spaceStack2xs

        /** `--label-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeBodySm

        /** `--label-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightBody
    }
}

/**
 * Tokens do componente (`--list-item-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroListItemSpec(public val colors: GiroColorScheme) {
    /** `--list-item-color` */
    public val color: Color get() = colors.textPrimary

    /** `--list-item-color-disabled` */
    public val colorDisabled: Color get() = colors.textDisabled

    /** `--list-item-background-hover` */
    public val backgroundHover: Color get() = colors.surfaceSunken

    public companion object {
        /** `--list-item-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--list-item-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--list-item-height` */
        public val height: Dp get() = GiroTokens.sizeComponentLg

        /** `--list-item-spacing` */
        public val spacing: Dp get() = GiroTokens.spaceStackMd

        /** `--list-item-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--list-item-checkbox-padding-start` */
        public val checkboxPaddingStart: Dp get() = GiroTokens.spaceInsetXs

        /** `--list-item-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapXs

        /** `--list-item-text-gap` */
        public val textGap: Dp get() = GiroTokens.spaceGap2xs

        /** `--list-item-title-font-size` */
        public val titleFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--list-item-subtext-font-size` */
        public val subtextFontSize: TextUnit get() = GiroTokens.fontSizeBodySm

        /** `--list-item-children-indent` */
        public val childrenIndent: Dp get() = GiroTokens.spaceInsetMd
    }
}

/**
 * Tokens do componente (`--menu-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroMenuSpec(public val colors: GiroColorScheme) {
    /** `--menu-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--menu-border` */
    public val border: Color get() = colors.borderDefault

    /** `--menu-scrollbar-thumb` */
    public val scrollbarThumb: Color get() = colors.borderStrong

    /** `--menu-item-color` */
    public val itemColor: Color get() = colors.textPrimary

    /** `--menu-item-color-disabled` */
    public val itemColorDisabled: Color get() = colors.textDisabled

    /** `--menu-item-icon-color` */
    public val itemIconColor: Color get() = colors.iconPrimary

    /** `--menu-item-icon-color-disabled` */
    public val itemIconColorDisabled: Color get() = colors.iconDisabled

    /** `--menu-item-background-hover` */
    public val itemBackgroundHover: Color get() = colors.surfaceSunken

    /** `--menu-subtext-color` */
    public val subtextColor: Color get() = colors.textSecondary

    /** `--menu-feedback-color` */
    public val feedbackColor: Color get() = colors.textPlaceholder

    public companion object {
        /** `--menu-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--menu-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--menu-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapMd

        /** `--menu-padding` */
        public val padding: Dp get() = GiroTokens.spaceInsetMd

        /** `--menu-min-width` */
        public val minWidth: Dp get() = 200.dp

        /** `--menu-scrollbar-radius` */
        public val scrollbarRadius: Dp get() = GiroTokens.radiusFull

        /** `--menu-item-height` */
        public val itemHeight: Dp get() = GiroTokens.sizeComponentLg

        /** `--menu-item-font-size` */
        public val itemFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--menu-item-font-weight` */
        public val itemFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--menu-item-gap` */
        public val itemGap: Dp get() = GiroTokens.spaceGapXs

        /** `--menu-item-text-gap` */
        public val itemTextGap: Dp get() = GiroTokens.spaceGap2xs

        /** `--menu-item-padding-inline` */
        public val itemPaddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--menu-subtext-font-size` */
        public val subtextFontSize: TextUnit get() = GiroTokens.fontSizeBodySm

        /** `--menu-feedback-padding-block` */
        public val feedbackPaddingBlock: Dp get() = GiroTokens.spaceInsetSm

        /** `--menu-search-margin` */
        public val searchMargin: Dp get() = GiroTokens.spaceStackXs
    }
}

/**
 * Tokens do componente (`--modal-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroModalSpec(public val colors: GiroColorScheme) {
    /** `--modal-scrollbar-thumb` */
    public val scrollbarThumb: Color get() = colors.borderStrong

    /** `--modal-overlay` */
    public val overlay: Color get() = colors.scrim

    /** `--modal-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--modal-border` */
    public val border: Color get() = colors.borderDefault

    /** `--modal-title-color` */
    public val titleColor: Color get() = colors.textPrimary

    /** `--modal-body-color` */
    public val bodyColor: Color get() = colors.textSecondary

    public companion object {
        /** `--modal-radius` */
        public val radius: Dp get() = GiroTokens.radiusLg

        /** `--modal-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--modal-gutter` */
        public val gutter: Dp get() = GiroTokens.spaceContainerLg

        /** `--modal-padding` */
        public val padding: Dp get() = GiroTokens.spaceContainerMd

        /** `--modal-header-gap` */
        public val headerGap: Dp get() = GiroTokens.spaceGapXs

        /** `--modal-title-font-size` */
        public val titleFontSize: TextUnit get() = GiroTokens.fontSizeTitleMd

        /** `--modal-title-font-weight` */
        public val titleFontWeight: FontWeight get() = GiroTokens.fontWeightTitleStrong

        /** `--modal-body-padding-block` */
        public val bodyPaddingBlock: Dp get() = GiroTokens.spaceContainerSm

        /** `--modal-body-font-size` */
        public val bodyFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--modal-body-font-weight` */
        public val bodyFontWeight: FontWeight get() = GiroTokens.fontWeightBody
    }
}

/**
 * Tokens do componente (`--navigation-bar-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroNavigationBarSpec(public val colors: GiroColorScheme) {
    /** `--navigation-bar-background` */
    public val background: Color get() = colors.surfaceSubtle

    /** `--navigation-bar-indicator-background` */
    public val indicatorBackground: Color get() = colors.surfaceBrandSubtle

    /** `--navigation-bar-icon-color` */
    public val iconColor: Color get() = colors.iconSecondary

    /** `--navigation-bar-icon-color-selected` */
    public val iconColorSelected: Color get() = colors.iconBrand

    /** `--navigation-bar-icon-color-disabled` */
    public val iconColorDisabled: Color get() = colors.iconDisabled

    /** `--navigation-bar-label-color` */
    public val labelColor: Color get() = colors.textSecondary

    /** `--navigation-bar-label-color-selected` */
    public val labelColorSelected: Color get() = colors.textBrand

    /** `--navigation-bar-label-color-disabled` */
    public val labelColorDisabled: Color get() = colors.textDisabled

    public companion object {
        /** `--navigation-bar-height` */
        public val height: Dp get() = 64.dp

        /** `--navigation-bar-indicator-radius` */
        public val indicatorRadius: Dp get() = GiroTokens.radiusFull

        /** `--navigation-bar-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconLg

        /** `--navigation-bar-label-font-size` */
        public val labelFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--navigation-bar-label-font-weight` */
        public val labelFontWeight: FontWeight get() = GiroTokens.fontWeightLabel
    }
}

/**
 * Tokens do componente (`--navigation-drawer-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroNavigationDrawerSpec(public val colors: GiroColorScheme) {
    /** `--navigation-drawer-indicator-background` */
    public val indicatorBackground: Color get() = colors.surfaceBrandSubtle

    /** `--navigation-drawer-icon-color` */
    public val iconColor: Color get() = colors.iconSecondary

    /** `--navigation-drawer-icon-color-selected` */
    public val iconColorSelected: Color get() = colors.iconBrand

    /** `--navigation-drawer-icon-color-disabled` */
    public val iconColorDisabled: Color get() = colors.iconDisabled

    /** `--navigation-drawer-label-color` */
    public val labelColor: Color get() = colors.textPrimary

    /** `--navigation-drawer-label-color-selected` */
    public val labelColorSelected: Color get() = colors.textBrand

    /** `--navigation-drawer-label-color-disabled` */
    public val labelColorDisabled: Color get() = colors.textDisabled

    public companion object {
        /** `--navigation-drawer-width` */
        public val width: Dp get() = 320.dp

        /** `--navigation-drawer-item-height` */
        public val itemHeight: Dp get() = GiroTokens.sizeComponentXl

        /** `--navigation-drawer-indicator-radius` */
        public val indicatorRadius: Dp get() = GiroTokens.radiusFull

        /** `--navigation-drawer-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconLg

        /** `--navigation-drawer-label-font-size` */
        public val labelFontSize: TextUnit get() = GiroTokens.fontSizeLabelLg

        /** `--navigation-drawer-label-font-weight` */
        public val labelFontWeight: FontWeight get() = GiroTokens.fontWeightLabel
    }
}

/**
 * Tokens do componente (`--navigation-rail-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroNavigationRailSpec(public val colors: GiroColorScheme) {
    /** `--navigation-rail-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--navigation-rail-indicator-background` */
    public val indicatorBackground: Color get() = colors.surfaceBrandSubtle

    /** `--navigation-rail-icon-color` */
    public val iconColor: Color get() = colors.iconSecondary

    /** `--navigation-rail-icon-color-selected` */
    public val iconColorSelected: Color get() = colors.iconBrand

    /** `--navigation-rail-label-color` */
    public val labelColor: Color get() = colors.textSecondary

    /** `--navigation-rail-label-color-selected` */
    public val labelColorSelected: Color get() = colors.textBrand

    public companion object {
        /** `--navigation-rail-min-width` */
        public val minWidth: Dp get() = 80.dp

        /** `--navigation-rail-indicator-radius` */
        public val indicatorRadius: Dp get() = GiroTokens.radiusFull

        /** `--navigation-rail-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconLg

        /** `--navigation-rail-label-font-size` */
        public val labelFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--navigation-rail-label-font-weight` */
        public val labelFontWeight: FontWeight get() = GiroTokens.fontWeightLabel
    }
}

/**
 * Tokens do componente (`--popover-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroPopoverSpec(public val colors: GiroColorScheme) {
    /** `--popover-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--popover-close-background` */
    public val closeBackground: Color get() = colors.surfaceDefault

    public companion object {
        /** `--popover-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--popover-close-radius` */
        public val closeRadius: Dp get() = GiroTokens.radiusRound
    }
}

/**
 * Tokens do componente (`--progress-indicator-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroProgressIndicatorSpec(public val colors: GiroColorScheme) {
    /** `--progress-indicator-color` */
    public val color: Color get() = colors.interactivePrimaryDefault

    /** `--progress-indicator-track-color` */
    public val trackColor: Color get() = colors.borderSubtle

    public companion object {
        /** `--progress-indicator-radius` */
        public val radius: Dp get() = GiroTokens.radiusFull

        /** `--progress-indicator-linear-height` */
        public val linearHeight: Dp get() = GiroTokens.borderWidthStrong

        /** `--progress-indicator-circular-size` */
        public val circularSize: Dp get() = GiroTokens.sizeComponentMd

        /** `--progress-indicator-circular-stroke-width` */
        public val circularStrokeWidth: Dp get() = GiroTokens.borderWidthStrong
    }
}

/**
 * Tokens do componente (`--quantity-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroQuantitySpec(public val colors: GiroColorScheme) {
    /** `--quantity-input-color-default` */
    public val inputColorDefault: Color get() = colors.textPrimary

    /** `--quantity-input-color-placeholder` */
    public val inputColorPlaceholder: Color get() = colors.textPlaceholder

    /** `--quantity-input-color-disabled` */
    public val inputColorDisabled: Color get() = colors.textDisabled

    /** `--quantity-focus-outline-color` */
    public val focusOutlineColor: Color get() = colors.focusRingDefault

    public companion object {
        /** `--quantity-gap-sm` */
        public val gapSm: Dp get() = GiroTokens.spaceGap2xs

        /** `--quantity-gap-lg` */
        public val gapLg: Dp get() = GiroTokens.spaceGapXs

        /** `--quantity-input-font-weight` */
        public val inputFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--quantity-input-padding-inline` */
        public val inputPaddingInline: Dp get() = GiroTokens.spaceInsetXs

        /** `--quantity-input-font-size-sm` */
        public val inputFontSizeSm: TextUnit get() = GiroTokens.fontSizeBodySm

        /** `--quantity-input-font-size-lg` */
        public val inputFontSizeLg: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--quantity-disabled-opacity` */
        public val disabledOpacity: Float get() = 0.6f

        /** `--quantity-focus-outline-width` */
        public val focusOutlineWidth: Dp get() = GiroTokens.borderWidthFocus

        /** `--quantity-focus-outline-offset` */
        public val focusOutlineOffset: Dp get() = GiroTokens.spaceInset2xs

        /** `--quantity-focus-radius` */
        public val focusRadius: Dp get() = GiroTokens.radiusXs
    }
}

/**
 * Tokens do componente (`--radio-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroRadioSpec(public val colors: GiroColorScheme) {
    /** `--radio-border-default` */
    public val borderDefault: Color get() = colors.borderStrong

    /** `--radio-border-checked` */
    public val borderChecked: Color get() = colors.borderBrand

    /** `--radio-border-disabled` */
    public val borderDisabled: Color get() = colors.interactivePrimaryDisabled

    /** `--radio-indicator-background-default` */
    public val indicatorBackgroundDefault: Color get() = colors.interactivePrimaryDefault

    /** `--radio-indicator-background-disabled` */
    public val indicatorBackgroundDisabled: Color get() = colors.interactivePrimaryDisabled

    /** `--radio-wrapper-background-hover` */
    public val wrapperBackgroundHover: Color get() = colors.surfaceSunken

    /** `--radio-wrapper-background-pressed` */
    public val wrapperBackgroundPressed: Color get() = colors.surfacePressed

    /** `--radio-label-color-default` */
    public val labelColorDefault: Color get() = colors.textPrimary

    /** `--radio-label-color-disabled` */
    public val labelColorDisabled: Color get() = colors.textDisabled

    public companion object {
        /** `--radio-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapXs

        /** `--radio-radius` */
        public val radius: Dp get() = GiroTokens.radiusMd

        /** `--radio-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthMedium

        /** `--radio-padding` */
        public val padding: Dp get() = GiroTokens.spaceInsetXs

        /** `--radio-indicator-radius` */
        public val indicatorRadius: Dp get() = GiroTokens.radiusRound

        /** `--radio-wrapper-size` */
        public val wrapperSize: Dp get() = 40.dp

        /** `--radio-wrapper-radius` */
        public val wrapperRadius: Dp get() = GiroTokens.radiusRound

        /** `--radio-focus-outline-offset` */
        public val focusOutlineOffset: Dp get() = GiroTokens.borderWidthMedium

        /** `--radio-label-gap` */
        public val labelGap: Dp get() = GiroTokens.spaceGapXs

        /** `--radio-label-font-size` */
        public val labelFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--radio-label-font-weight` */
        public val labelFontWeight: FontWeight get() = GiroTokens.fontWeightBody
    }
}

/**
 * Tokens do componente (`--search-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroSearchSpec(public val colors: GiroColorScheme) {
    /** `--search-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--search-border-default` */
    public val borderDefault: Color get() = colors.borderDefault

    /** `--search-border-hover` */
    public val borderHover: Color get() = colors.borderStrong

    /** `--search-border-focus` */
    public val borderFocus: Color get() = colors.borderBrand

    /** `--search-border-disabled` */
    public val borderDisabled: Color get() = colors.borderDisabled

    /** `--search-color-default` */
    public val colorDefault: Color get() = colors.textPrimary

    /** `--search-color-placeholder` */
    public val colorPlaceholder: Color get() = colors.textPlaceholder

    /** `--search-color-disabled` */
    public val colorDisabled: Color get() = colors.textDisabled

    /** `--search-icon-color-default` */
    public val iconColorDefault: Color get() = colors.iconBrand

    /** `--search-icon-color-disabled` */
    public val iconColorDisabled: Color get() = colors.iconDisabled

    /** `--search-clear-background-hover` */
    public val clearBackgroundHover: Color get() = colors.surfaceSunken

    public companion object {
        /** `--search-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--search-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--search-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--search-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--search-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapMd

        /** `--search-height` */
        public val height: Dp get() = GiroTokens.sizeComponentLg

        /** `--search-border-width-default` */
        public val borderWidthDefault: Dp get() = GiroTokens.borderWidthDefault

        /** `--search-border-width-focus` */
        public val borderWidthFocus: Dp get() = GiroTokens.borderWidthMedium

        /** `--search-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconSm

        /** `--search-icon-offset` */
        public val iconOffset: Dp get() = GiroTokens.spaceInsetMd

        /** `--search-clear-input-padding` */
        public val clearInputPadding: Dp get() = GiroTokens.spaceInsetXl

        /** `--search-clear-size` */
        public val clearSize: Dp get() = 30.dp

        /** `--search-clear-radius` */
        public val clearRadius: Dp get() = GiroTokens.radiusRound
    }
}

/**
 * Tokens do componente (`--select-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroSelectSpec(public val colors: GiroColorScheme) {
    /** `--select-scrollbar-thumb` */
    public val scrollbarThumb: Color get() = colors.borderStrong

    /** `--select-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--select-border-default` */
    public val borderDefault: Color get() = colors.borderDefault

    /** `--select-border-hover` */
    public val borderHover: Color get() = colors.borderStrong

    /** `--select-border-focus` */
    public val borderFocus: Color get() = colors.borderBrand

    /** `--select-border-error` */
    public val borderError: Color get() = colors.borderAlert

    /** `--select-border-disabled` */
    public val borderDisabled: Color get() = colors.borderDisabled

    /** `--select-color-default` */
    public val colorDefault: Color get() = colors.textPrimary

    /** `--select-color-placeholder` */
    public val colorPlaceholder: Color get() = colors.textPlaceholder

    /** `--select-color-disabled` */
    public val colorDisabled: Color get() = colors.textDisabled

    /** `--select-icon-color` */
    public val iconColor: Color get() = colors.iconPrimary

    /** `--select-icon-color-error` */
    public val iconColorError: Color get() = colors.iconAlert

    /** `--select-icon-color-disabled` */
    public val iconColorDisabled: Color get() = colors.iconDisabled

    /** `--select-item-background-hover` */
    public val itemBackgroundHover: Color get() = colors.surfaceSunken

    /** `--select-subtitle-color` */
    public val subtitleColor: Color get() = colors.textSecondary

    /** `--select-helper-color` */
    public val helperColor: Color get() = colors.textPlaceholder

    /** `--select-error-color` */
    public val errorColor: Color get() = colors.textAlert

    /** `--select-feedback-color` */
    public val feedbackColor: Color get() = colors.textPlaceholder

    public companion object {
        /** `--select-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--select-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--select-height` */
        public val height: Dp get() = GiroTokens.sizeComponentLg

        /** `--select-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--select-border-width-default` */
        public val borderWidthDefault: Dp get() = GiroTokens.borderWidthDefault

        /** `--select-border-width-focus` */
        public val borderWidthFocus: Dp get() = GiroTokens.borderWidthMedium

        /** `--select-trigger-padding` */
        public val triggerPadding: Dp get() = GiroTokens.spaceInsetMd

        /** `--select-icon-offset` */
        public val iconOffset: Dp get() = GiroTokens.spaceInsetMd

        /** `--select-icon-gap` */
        public val iconGap: Dp get() = GiroTokens.spaceGapMd

        /** `--select-content-padding` */
        public val contentPadding: Dp get() = GiroTokens.spaceInsetMd

        /** `--select-item-spacing` */
        public val itemSpacing: Dp get() = GiroTokens.spaceStackMd

        /** `--select-item-gap` */
        public val itemGap: Dp get() = GiroTokens.spaceGap2xs

        /** `--select-item-text-gap` */
        public val itemTextGap: Dp get() = GiroTokens.spaceGap2xs

        /** `--select-item-padding-inline` */
        public val itemPaddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--select-subtitle-font-size` */
        public val subtitleFontSize: TextUnit get() = GiroTokens.fontSizeBodySm

        /** `--select-helper-font-size` */
        public val helperFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--select-helper-padding-top` */
        public val helperPaddingTop: Dp get() = GiroTokens.spaceStackXs

        /** `--select-feedback-padding-block` */
        public val feedbackPaddingBlock: Dp get() = GiroTokens.spaceInsetSm

        /** `--select-chevron-gap` */
        public val chevronGap: Dp get() = GiroTokens.spaceGapXs
    }
}

/**
 * Tokens do componente (`--slider-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroSliderSpec(public val colors: GiroColorScheme) {
    /** `--slider-track-color-active` */
    public val trackColorActive: Color get() = colors.interactivePrimaryDefault

    /** `--slider-track-color` */
    public val trackColor: Color get() = colors.borderSubtle

    /** `--slider-track-color-active-disabled` */
    public val trackColorActiveDisabled: Color get() = colors.surfaceBrandSubtle

    /** `--slider-track-color-disabled` */
    public val trackColorDisabled: Color get() = colors.borderSubtle

    /** `--slider-thumb-color` */
    public val thumbColor: Color get() = colors.interactivePrimaryDefault

    /** `--slider-thumb-color-disabled` */
    public val thumbColorDisabled: Color get() = colors.iconDisabled

    /** `--slider-halo-color` */
    public val haloColor: Color get() = colors.surfaceBrandSubtle

    /** `--slider-tick-color-active` */
    public val tickColorActive: Color get() = colors.iconOnBrand

    /** `--slider-tick-color` */
    public val tickColor: Color get() = colors.borderStrong

    /** `--slider-value-indicator-background` */
    public val valueIndicatorBackground: Color get() = colors.surfaceInverseSubtle

    /** `--slider-value-indicator-color` */
    public val valueIndicatorColor: Color get() = colors.textInverse

    public companion object {
        /** `--slider-track-height` */
        public val trackHeight: Dp get() = GiroTokens.borderWidthStrong

        /** `--slider-thumb-size` */
        public val thumbSize: Dp get() = GiroTokens.sizeIconMd

        /** `--slider-halo-size` */
        public val haloSize: Dp get() = GiroTokens.sizeComponentLg

        /** `--slider-value-indicator-font-size` */
        public val valueIndicatorFontSize: TextUnit get() = GiroTokens.fontSizeBodySm
    }
}

/**
 * Tokens do componente (`--switch-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroSwitchSpec(public val colors: GiroColorScheme) {
    /** `--switch-border` */
    public val border: Color get() = colors.borderDefault

    /** `--switch-background-default` */
    public val backgroundDefault: Color get() = colors.surfaceSubtle

    /** `--switch-background-hover` */
    public val backgroundHover: Color get() = colors.surfaceSunken

    /** `--switch-background-disabled` */
    public val backgroundDisabled: Color get() = colors.surfacePressed

    /** `--switch-background-checked` */
    public val backgroundChecked: Color get() = colors.interactivePrimaryDefault

    /** `--switch-background-checked-hover` */
    public val backgroundCheckedHover: Color get() = colors.interactivePrimaryHover

    /** `--switch-background-checked-disabled` */
    public val backgroundCheckedDisabled: Color get() = colors.surfaceBrandSubtle

    /** `--switch-thumb-background-default` */
    public val thumbBackgroundDefault: Color get() = colors.borderStrong

    /** `--switch-thumb-background-checked` */
    public val thumbBackgroundChecked: Color get() = colors.iconOnBrand

    /** `--switch-focus-outline-color` */
    public val focusOutlineColor: Color get() = colors.focusRingDefault

    public companion object {
        /** `--switch-radius` */
        public val radius: Dp get() = GiroTokens.radiusFull

        /** `--switch-padding` */
        public val padding: Dp get() = GiroTokens.spaceInset2xs

        /** `--switch-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--switch-thumb-radius` */
        public val thumbRadius: Dp get() = GiroTokens.radiusRound

        /** `--switch-focus-outline-width` */
        public val focusOutlineWidth: Dp get() = GiroTokens.borderWidthFocus
    }
}

/**
 * Tokens do componente (`--tab-bar-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroTabBarSpec(public val colors: GiroColorScheme) {
    /** `--tab-bar-divider-color` */
    public val dividerColor: Color get() = colors.borderSubtle

    /** `--tab-bar-indicator-color` */
    public val indicatorColor: Color get() = colors.interactivePrimaryDefault

    /** `--tab-bar-label-color` */
    public val labelColor: Color get() = colors.textSecondary

    /** `--tab-bar-label-color-selected` */
    public val labelColorSelected: Color get() = colors.textBrand

    /** `--tab-bar-background-hover` */
    public val backgroundHover: Color get() = colors.surfaceSubtle

    /** `--tab-bar-background-pressed` */
    public val backgroundPressed: Color get() = colors.surfaceSunken

    public companion object {
        /** `--tab-bar-height` */
        public val height: Dp get() = GiroTokens.sizeComponentXl

        /** `--tab-bar-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--tab-bar-divider-width` */
        public val dividerWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--tab-bar-indicator-width` */
        public val indicatorWidth: Dp get() = GiroTokens.borderWidthMedium

        /** `--tab-bar-label-font-size` */
        public val labelFontSize: TextUnit get() = GiroTokens.fontSizeLabelMd

        /** `--tab-bar-label-font-weight` */
        public val labelFontWeight: FontWeight get() = GiroTokens.fontWeightLabel
    }
}

/**
 * Tokens do componente (`--table-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroTableSpec(public val colors: GiroColorScheme) {
    /** `--table-scrollbar-thumb` */
    public val scrollbarThumb: Color get() = colors.borderStrong

    /** `--table-color` */
    public val color: Color get() = colors.textPrimary

    /** `--table-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--table-border` */
    public val border: Color get() = colors.borderDefault

    /** `--table-head-background` */
    public val headBackground: Color get() = colors.surfaceSubtle

    /** `--table-row-background-hover` */
    public val rowBackgroundHover: Color get() = colors.surfaceSubtle

    /** `--table-skeleton-base` */
    public val skeletonBase: Color get() = colors.surfaceSunken

    /** `--table-skeleton-highlight` */
    public val skeletonHighlight: Color get() = colors.surfaceSubtle

    /** `--table-sort-color-hover` */
    public val sortColorHover: Color get() = colors.textBrand

    /** `--table-bulk-clear-color` */
    public val bulkClearColor: Color get() = colors.textAlert

    /** `--table-bulk-clear-background-hover` */
    public val bulkClearBackgroundHover: Color get() = colors.surfaceAlertSubtle

    /** `--table-header-background` */
    public val headerBackground: Color get() = colors.surfaceSubtle

    /** `--table-pagination-background` */
    public val paginationBackground: Color get() = colors.surfaceSubtle

    /** `--table-pagination-select-background` */
    public val paginationSelectBackground: Color get() = colors.surfaceSubtle

    /** `--table-pagination-button-background-hover` */
    public val paginationButtonBackgroundHover: Color get() = colors.surfaceSunken

    /** `--table-pagination-button-color-disabled` */
    public val paginationButtonColorDisabled: Color get() = colors.iconDisabled

    /** `--table-empty-icon-background` */
    public val emptyIconBackground: Color get() = colors.surfaceBrandSubtle

    /** `--table-empty-icon-color` */
    public val emptyIconColor: Color get() = colors.iconBrand

    public companion object {
        /** `--table-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--table-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--table-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--table-head-height` */
        public val headHeight: Dp get() = GiroTokens.sizeComponentLg

        /** `--table-head-font-weight` */
        public val headFontWeight: FontWeight get() = GiroTokens.fontWeightLabelStrong

        /** `--table-cell-padding-block` */
        public val cellPaddingBlock: Dp get() = GiroTokens.spaceInsetXs

        /** `--table-cell-padding-inline` */
        public val cellPaddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--table-cell-content-gap` */
        public val cellContentGap: Dp get() = GiroTokens.spaceGapXs

        /** `--table-row-height` */
        public val rowHeight: Dp get() = GiroTokens.sizeComponentLg

        /** `--table-sort-gap` */
        public val sortGap: Dp get() = GiroTokens.spaceGap2xs

        /** `--table-bulk-gap` */
        public val bulkGap: Dp get() = GiroTokens.spaceGapMd

        /** `--table-bulk-margin-bottom` */
        public val bulkMarginBottom: Dp get() = GiroTokens.spaceStackLg

        /** `--table-bulk-info-gap` */
        public val bulkInfoGap: Dp get() = GiroTokens.spaceGapSm

        /** `--table-bulk-clear-padding` */
        public val bulkClearPadding: Dp get() = GiroTokens.spaceInset2xs

        /** `--table-bulk-buttons-gap` */
        public val bulkButtonsGap: Dp get() = GiroTokens.spaceGapXs

        /** `--table-bulk-label-font-size` */
        public val bulkLabelFontSize: TextUnit get() = GiroTokens.fontSizeLabelLg

        /** `--table-bulk-label-font-weight` */
        public val bulkLabelFontWeight: FontWeight get() = GiroTokens.fontWeightLabelStrong

        /** `--table-header-padding-block` */
        public val headerPaddingBlock: Dp get() = GiroTokens.spaceInsetSm

        /** `--table-header-padding-inline` */
        public val headerPaddingInline: Dp get() = GiroTokens.spaceInsetLg

        /** `--table-header-gap` */
        public val headerGap: Dp get() = GiroTokens.spaceGapMd

        /** `--table-filter-label-font-size` */
        public val filterLabelFontSize: TextUnit get() = GiroTokens.fontSizeLabelLg

        /** `--table-filter-label-font-weight` */
        public val filterLabelFontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--table-pagination-height` */
        public val paginationHeight: Dp get() = GiroTokens.sizeComponentLg

        /** `--table-pagination-font-size` */
        public val paginationFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--table-pagination-gap` */
        public val paginationGap: Dp get() = GiroTokens.spaceGapXs

        /** `--table-pagination-padding-inline` */
        public val paginationPaddingInline: Dp get() = GiroTokens.spaceInsetXs

        /** `--table-pagination-info-offset` */
        public val paginationInfoOffset: Dp get() = GiroTokens.spaceGapLg

        /** `--table-pagination-controls-gap` */
        public val paginationControlsGap: Dp get() = GiroTokens.spaceGapMd

        /** `--table-pagination-controls-padding-end` */
        public val paginationControlsPaddingEnd: Dp get() = GiroTokens.spaceInsetMd

        /** `--table-pagination-select-padding-block` */
        public val paginationSelectPaddingBlock: Dp get() = GiroTokens.spaceInset2xs

        /** `--table-pagination-select-padding-inline` */
        public val paginationSelectPaddingInline: Dp get() = GiroTokens.spaceInsetXs

        /** `--table-pagination-button-radius` */
        public val paginationButtonRadius: Dp get() = GiroTokens.radiusXs

        /** `--table-empty-padding` */
        public val emptyPadding: Dp get() = GiroTokens.spaceContainerLg

        /** `--table-empty-icon-radius` */
        public val emptyIconRadius: Dp get() = GiroTokens.radiusRound

        /** `--table-empty-gap` */
        public val emptyGap: Dp get() = GiroTokens.spaceGapXs

        /** `--table-empty-title-margin` */
        public val emptyTitleMargin: Dp get() = GiroTokens.spaceStackXl

        /** `--table-empty-title-font-size` */
        public val emptyTitleFontSize: TextUnit get() = GiroTokens.fontSizeTitleLg

        /** `--table-empty-title-font-weight` */
        public val emptyTitleFontWeight: FontWeight get() = GiroTokens.fontWeightTitleStrong

        /** `--table-empty-caption-font-size` */
        public val emptyCaptionFontSize: TextUnit get() = GiroTokens.fontSizeTitleMd

        /** `--table-empty-caption-font-weight` */
        public val emptyCaptionFontWeight: FontWeight get() = GiroTokens.fontWeightBody
    }
}

/**
 * Tokens do componente (`--text-area-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroTextAreaSpec(public val colors: GiroColorScheme) {
    /** `--text-area-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--text-area-border-default` */
    public val borderDefault: Color get() = colors.borderDefault

    /** `--text-area-border-hover` */
    public val borderHover: Color get() = colors.borderStrong

    /** `--text-area-border-focus` */
    public val borderFocus: Color get() = colors.borderBrand

    /** `--text-area-border-error` */
    public val borderError: Color get() = colors.borderAlert

    /** `--text-area-border-disabled` */
    public val borderDisabled: Color get() = colors.borderDisabled

    /** `--text-area-color-default` */
    public val colorDefault: Color get() = colors.textPrimary

    /** `--text-area-color-placeholder` */
    public val colorPlaceholder: Color get() = colors.textPlaceholder

    /** `--text-area-color-disabled` */
    public val colorDisabled: Color get() = colors.textDisabled

    /** `--text-area-helper-color-default` */
    public val helperColorDefault: Color get() = colors.textPlaceholder

    /** `--text-area-helper-color-error` */
    public val helperColorError: Color get() = colors.textAlert

    public companion object {
        /** `--text-area-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--text-area-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--text-area-line-height` */
        public val lineHeight: Float get() = 1.5f

        /** `--text-area-min-height` */
        public val minHeight: Dp get() = 70.dp

        /** `--text-area-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--text-area-padding-block` */
        public val paddingBlock: Dp get() = GiroTokens.spaceInsetSm

        /** `--text-area-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--text-area-border-width-default` */
        public val borderWidthDefault: Dp get() = GiroTokens.borderWidthDefault

        /** `--text-area-border-width-focus` */
        public val borderWidthFocus: Dp get() = GiroTokens.borderWidthMedium

        /** `--text-area-helper-font-size` */
        public val helperFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--text-area-helper-padding-top` */
        public val helperPaddingTop: Dp get() = GiroTokens.spaceStackXs
    }
}

/**
 * Tokens do componente (`--text-field-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroTextFieldSpec(public val colors: GiroColorScheme) {
    /** `--text-field-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--text-field-border-default` */
    public val borderDefault: Color get() = colors.borderDefault

    /** `--text-field-border-hover` */
    public val borderHover: Color get() = colors.borderStrong

    /** `--text-field-border-focus` */
    public val borderFocus: Color get() = colors.borderBrand

    /** `--text-field-border-error` */
    public val borderError: Color get() = colors.borderAlert

    /** `--text-field-border-disabled` */
    public val borderDisabled: Color get() = colors.borderDisabled

    /** `--text-field-border-attached` */
    public val borderAttached: Color get() = colors.borderSubtle

    /** `--text-field-color-default` */
    public val colorDefault: Color get() = colors.textPrimary

    /** `--text-field-color-placeholder` */
    public val colorPlaceholder: Color get() = colors.textPlaceholder

    /** `--text-field-color-disabled` */
    public val colorDisabled: Color get() = colors.textDisabled

    /** `--text-field-icon-color-error` */
    public val iconColorError: Color get() = colors.iconAlert

    /** `--text-field-icon-color-disabled` */
    public val iconColorDisabled: Color get() = colors.iconDisabled

    /** `--text-field-clear-background-hover` */
    public val clearBackgroundHover: Color get() = colors.surfaceSunken

    /** `--text-field-helper-color-default` */
    public val helperColorDefault: Color get() = colors.textPlaceholder

    /** `--text-field-helper-color-attached` */
    public val helperColorAttached: Color get() = colors.textPrimary

    /** `--text-field-helper-color-error` */
    public val helperColorError: Color get() = colors.textAlert

    public companion object {
        /** `--text-field-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--text-field-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--text-field-height` */
        public val height: Dp get() = GiroTokens.sizeComponentLg

        /** `--text-field-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--text-field-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--text-field-border-width-default` */
        public val borderWidthDefault: Dp get() = GiroTokens.borderWidthDefault

        /** `--text-field-border-width-focus` */
        public val borderWidthFocus: Dp get() = GiroTokens.borderWidthMedium

        /** `--text-field-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconSm

        /** `--text-field-icon-offset` */
        public val iconOffset: Dp get() = GiroTokens.spaceInsetMd

        /** `--text-field-clear-radius` */
        public val clearRadius: Dp get() = GiroTokens.radiusRound

        /** `--text-field-helper-font-size` */
        public val helperFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--text-field-helper-padding-top` */
        public val helperPaddingTop: Dp get() = GiroTokens.spaceStackXs
    }
}

/**
 * Tokens do componente (`--toast-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroToastSpec(public val colors: GiroColorScheme) {
    /** `--toast-background` */
    public val background: Color get() = colors.surfaceInverseSubtle

    /** `--toast-color` */
    public val color: Color get() = colors.textInverse

    /** `--toast-close-color` */
    public val closeColor: Color get() = colors.iconInverse

    /** `--toast-icon-info` */
    public val iconInfo: Color get() = colors.iconOnInverseBrand

    /** `--toast-icon-success` */
    public val iconSuccess: Color get() = colors.iconOnInverseSuccess

    /** `--toast-icon-alert` */
    public val iconAlert: Color get() = colors.iconOnInverseAlert

    public companion object {
        /** `--toast-viewport-gap` */
        public val viewportGap: Dp get() = GiroTokens.spaceGapMd

        /** `--toast-viewport-padding-lg` */
        public val viewportPaddingLg: Dp get() = GiroTokens.spaceContainer2xl

        /** `--toast-viewport-padding-md` */
        public val viewportPaddingMd: Dp get() = GiroTokens.spaceContainerLg

        /** `--toast-viewport-padding-sm` */
        public val viewportPaddingSm: Dp get() = GiroTokens.spaceContainerSm

        /** `--toast-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--toast-min-height` */
        public val minHeight: Dp get() = GiroTokens.sizeComponentXl

        /** `--toast-padding-block` */
        public val paddingBlock: Dp get() = GiroTokens.spaceInsetXs

        /** `--toast-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--toast-title-font-size` */
        public val titleFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--toast-title-font-weight` */
        public val titleFontWeight: FontWeight get() = GiroTokens.fontWeightBody

        /** `--toast-title-gap` */
        public val titleGap: Dp get() = GiroTokens.spaceGapLg

        /** `--toast-icon-gap` */
        public val iconGap: Dp get() = GiroTokens.spaceGapMd
    }
}

/**
 * Tokens do componente (`--toggle-button-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroToggleButtonSpec(public val colors: GiroColorScheme) {
    /** `--toggle-button-off-background-default` */
    public val offBackgroundDefault: Color get() = colors.surfaceDefault

    /** `--toggle-button-off-background-hover` */
    public val offBackgroundHover: Color get() = colors.surfaceSunken

    /** `--toggle-button-off-background-pressed` */
    public val offBackgroundPressed: Color get() = colors.surfacePressed

    /** `--toggle-button-off-background-disabled` */
    public val offBackgroundDisabled: Color get() = colors.surfaceDefault

    /** `--toggle-button-off-color-default` */
    public val offColorDefault: Color get() = colors.textBrand

    /** `--toggle-button-off-color-disabled` */
    public val offColorDisabled: Color get() = colors.textDisabled

    /** `--toggle-button-off-border-default` */
    public val offBorderDefault: Color get() = colors.borderDefault

    /** `--toggle-button-off-border-disabled` */
    public val offBorderDisabled: Color get() = colors.borderSubtle

    /** `--toggle-button-on-background-default` */
    public val onBackgroundDefault: Color get() = colors.interactivePrimaryDefault

    /** `--toggle-button-on-background-hover` */
    public val onBackgroundHover: Color get() = colors.interactivePrimaryHover

    /** `--toggle-button-on-background-pressed` */
    public val onBackgroundPressed: Color get() = colors.interactivePrimaryPressed

    /** `--toggle-button-on-background-disabled` */
    public val onBackgroundDisabled: Color get() = colors.surfaceSubtle

    /** `--toggle-button-on-color-default` */
    public val onColorDefault: Color get() = colors.textOnBrand

    /** `--toggle-button-on-border-default` */
    public val onBorderDefault: Color get() = colors.borderStrong

    /** `--toggle-button-on-border-hover` */
    public val onBorderHover: Color get() = colors.borderStrong

    /** `--toggle-button-on-border-pressed` */
    public val onBorderPressed: Color get() = colors.borderStrong

    /** `--toggle-button-focus-outline-color` */
    public val focusOutlineColor: Color get() = colors.borderDefault

    public companion object {
        /** `--toggle-button-off-border-width` */
        public val offBorderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--toggle-button-focus-outline-width` */
        public val focusOutlineWidth: Dp get() = GiroTokens.borderWidthStrong

        /** `--toggle-button-focus-outline-offset` */
        public val focusOutlineOffset: Dp get() = GiroTokens.borderWidthMedium

        /** `--toggle-button-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapXs

        /** `--toggle-button-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm

        /** `--toggle-button-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeLabelMd

        /** `--toggle-button-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--toggle-button-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--toggle-button-icon-size` */
        public val iconSize: Dp get() = GiroTokens.sizeIconSm

        /** `--toggle-button-lg-height` */
        public val lgHeight: Dp get() = GiroTokens.sizeComponentLg

        /** `--toggle-button-lg-padding-inline-with-icon` */
        public val lgPaddingInlineWithIcon: Dp get() = GiroTokens.spaceInsetMd

        /** `--toggle-button-sm-height` */
        public val smHeight: Dp get() = GiroTokens.sizeComponentMd

        /** `--toggle-button-sm-padding-inline-with-icon` */
        public val smPaddingInlineWithIcon: Dp get() = GiroTokens.spaceInsetXs
    }
}

/**
 * Tokens do componente (`--tooltip-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroTooltipSpec(public val colors: GiroColorScheme) {
    /** `--tooltip-background` */
    public val background: Color get() = colors.surfaceInverseSubtle

    /** `--tooltip-color` */
    public val color: Color get() = colors.textInverse

    public companion object {
        /** `--tooltip-font-size` */
        public val fontSize: TextUnit get() = GiroTokens.fontSizeBodySm

        /** `--tooltip-padding-block` */
        public val paddingBlock: Dp get() = GiroTokens.spaceInsetSm

        /** `--tooltip-padding-inline` */
        public val paddingInline: Dp get() = GiroTokens.spaceInsetMd

        /** `--tooltip-radius` */
        public val radius: Dp get() = GiroTokens.radiusSm
    }
}

/**
 * Tokens do componente (`--verification-code-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroVerificationCodeSpec(public val colors: GiroColorScheme) {
    /** `--verification-code-input-caret-color` */
    public val inputCaretColor: Color get() = colors.textBrand

    /** `--verification-code-input-border-default` */
    public val inputBorderDefault: Color get() = colors.borderDefault

    /** `--verification-code-input-border-hover` */
    public val inputBorderHover: Color get() = colors.borderStrong

    /** `--verification-code-input-border-focus` */
    public val inputBorderFocus: Color get() = colors.borderBrand

    /** `--verification-code-input-border-error` */
    public val inputBorderError: Color get() = colors.borderAlert

    /** `--verification-code-input-border-disabled` */
    public val inputBorderDisabled: Color get() = colors.borderDisabled

    /** `--verification-code-input-color-disabled` */
    public val inputColorDisabled: Color get() = colors.textDisabled

    /** `--verification-code-error-color` */
    public val errorColor: Color get() = colors.textAlert

    public companion object {
        /** `--verification-code-gap` */
        public val gap: Dp get() = GiroTokens.spaceGapXs

        /** `--verification-code-input-width` */
        public val inputWidth: Dp get() = 40.dp

        /** `--verification-code-input-height` */
        public val inputHeight: Dp get() = GiroTokens.sizeComponentLg

        /** `--verification-code-input-radius` */
        public val inputRadius: Dp get() = GiroTokens.radiusSm

        /** `--verification-code-input-font-size` */
        public val inputFontSize: TextUnit get() = GiroTokens.fontSizeBodyMd

        /** `--verification-code-input-border-width-default` */
        public val inputBorderWidthDefault: Dp get() = GiroTokens.borderWidthDefault

        /** `--verification-code-input-border-width-focus` */
        public val inputBorderWidthFocus: Dp get() = GiroTokens.borderWidthMedium

        /** `--verification-code-error-margin-top` */
        public val errorMarginTop: Dp get() = GiroTokens.spaceStackXs

        /** `--verification-code-error-font-size` */
        public val errorFontSize: TextUnit get() = GiroTokens.fontSizeLabelSm

        /** `--verification-code-error-font-weight` */
        public val errorFontWeight: FontWeight get() = GiroTokens.fontWeightBody
    }
}

/**
 * Tokens do componente (`--virtual-keyboard-*`). As cores vêm do [GiroColorScheme] do tema; as medidas são
 * constantes.
 */
@Immutable
public class GiroVirtualKeyboardSpec(public val colors: GiroColorScheme) {
    /** `--virtual-keyboard-background` */
    public val background: Color get() = colors.surfaceDefault

    /** `--virtual-keyboard-border` */
    public val border: Color get() = colors.borderDefault

    /** `--virtual-keyboard-fixed-border` */
    public val fixedBorder: Color get() = colors.borderSubtle

    /** `--virtual-keyboard-key-background` */
    public val keyBackground: Color get() = colors.surfaceSunken

    /** `--virtual-keyboard-action-background` */
    public val actionBackground: Color get() = colors.interactivePrimaryDefault

    /** `--virtual-keyboard-action-color` */
    public val actionColor: Color get() = colors.textOnBrand

    /** `--virtual-keyboard-popup-background` */
    public val popupBackground: Color get() = colors.surfaceSunken

    /** `--virtual-keyboard-popup-border` */
    public val popupBorder: Color get() = colors.borderStrong

    /** `--virtual-keyboard-option-background-hover` */
    public val optionBackgroundHover: Color get() = colors.surfaceSubtle

    /** `--virtual-keyboard-option-focus-outline-color` */
    public val optionFocusOutlineColor: Color get() = colors.focusRingDefault

    public companion object {
        /** `--virtual-keyboard-font-weight` */
        public val fontWeight: FontWeight get() = GiroTokens.fontWeightLabel

        /** `--virtual-keyboard-padding` */
        public val padding: Dp get() = GiroTokens.spaceInset2xs

        /** `--virtual-keyboard-border-width` */
        public val borderWidth: Dp get() = GiroTokens.borderWidthDefault

        /** `--virtual-keyboard-fixed-radius` */
        public val fixedRadius: Dp get() = GiroTokens.radiusMd

        /** `--virtual-keyboard-field-padding` */
        public val fieldPadding: Dp get() = GiroTokens.spaceInsetXs

        /** `--virtual-keyboard-key-radius` */
        public val keyRadius: Dp get() = GiroTokens.radiusSm

        /** `--virtual-keyboard-key-radius-compact` */
        public val keyRadiusCompact: Dp get() = GiroTokens.radiusXs

        /** `--virtual-keyboard-key-margin` */
        public val keyMargin: Dp get() = GiroTokens.spaceGap2xs

        /** `--virtual-keyboard-key-gap` */
        public val keyGap: Dp get() = GiroTokens.spaceGap2xs

        /** `--virtual-keyboard-popup-radius` */
        public val popupRadius: Dp get() = GiroTokens.radiusSm

        /** `--virtual-keyboard-popup-padding` */
        public val popupPadding: Dp get() = GiroTokens.spaceInset2xs

        /** `--virtual-keyboard-popup-gap` */
        public val popupGap: Dp get() = GiroTokens.spaceGap2xs

        /** `--virtual-keyboard-option-padding-inline` */
        public val optionPaddingInline: Dp get() = GiroTokens.spaceInsetXs

        /** `--virtual-keyboard-option-padding-inline-compact` */
        public val optionPaddingInlineCompact: Dp get() = GiroTokens.spaceInset2xs

        /** `--virtual-keyboard-option-radius` */
        public val optionRadius: Dp get() = GiroTokens.radiusSm

        /** `--virtual-keyboard-option-focus-outline-width` */
        public val optionFocusOutlineWidth: Dp get() = GiroTokens.borderWidthFocus
    }
}

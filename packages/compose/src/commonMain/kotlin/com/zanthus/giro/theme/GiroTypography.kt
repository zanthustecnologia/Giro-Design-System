package com.zanthus.giro.theme

import androidx.compose.material3.Typography
import androidx.compose.runtime.Composable
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.unit.TextUnit
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.figtree_bold
import com.zanthus.giro.resources.figtree_medium
import com.zanthus.giro.resources.figtree_regular
import com.zanthus.giro.resources.figtree_semibold
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.Font

/** A Figtree, a fonte da marca Giro, que vem no pacote. */
@Composable
internal fun figtree(): FontFamily = FontFamily(
    Font(Res.font.figtree_regular, FontWeight.Normal),
    Font(Res.font.figtree_medium, FontWeight.Medium),
    Font(Res.font.figtree_semibold, FontWeight.SemiBold),
    Font(Res.font.figtree_bold, FontWeight.Bold),
)

/**
 * A tipografia do Giro na fonte da marca. Cada papel do Material recebe o passo do Giro de tamanho mais
 * próximo, e não o de mesmo nome: a escala do Giro vai até 96, e com o nome tudo ficaria um passo maior.
 * A tabela é a mesma do Flutter (packages/flutter/lib/src/theme/README.md).
 */
internal fun giroTypography(fontFamily: FontFamily): Typography {
    fun style(size: TextUnit, lineHeight: TextUnit, weight: FontWeight, letterSpacing: TextUnit) = TextStyle(
        fontFamily = fontFamily,
        fontSize = size,
        lineHeight = lineHeight,
        fontWeight = weight,
        letterSpacing = letterSpacing,
        // O texto fica no meio da linha, como no CSS.
        lineHeightStyle = LineHeightStyle(LineHeightStyle.Alignment.Center, LineHeightStyle.Trim.None),
    )

    val displaySm = style(GiroTokens.fontSizeDisplaySm, GiroTokens.fontLineHeightDisplaySm, GiroTokens.fontWeightDisplay, GiroTokens.fontLetterSpacingDisplay)
    val headingLg = style(GiroTokens.fontSizeHeadingLg, GiroTokens.fontLineHeightHeadingLg, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading)
    val headingMd = style(GiroTokens.fontSizeHeadingMd, GiroTokens.fontLineHeightHeadingMd, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading)
    val headingSm = style(GiroTokens.fontSizeHeadingSm, GiroTokens.fontLineHeightHeadingSm, GiroTokens.fontWeightHeading, GiroTokens.fontLetterSpacingHeading)
    // O título não tem espaçamento próprio: usa o do corpo.
    val titleLg = style(GiroTokens.fontSizeTitleLg, GiroTokens.fontLineHeightTitleLg, GiroTokens.fontWeightTitle, GiroTokens.fontLetterSpacingBody)
    val titleMd = style(GiroTokens.fontSizeTitleMd, GiroTokens.fontLineHeightTitleMd, GiroTokens.fontWeightTitle, GiroTokens.fontLetterSpacingBody)
    val bodyMd = style(GiroTokens.fontSizeBodyMd, GiroTokens.fontLineHeightBodyMd, GiroTokens.fontWeightBody, GiroTokens.fontLetterSpacingBody)
    val bodySm = style(GiroTokens.fontSizeBodySm, GiroTokens.fontLineHeightBodySm, GiroTokens.fontWeightBody, GiroTokens.fontLetterSpacingBody)
    val labelLg = style(GiroTokens.fontSizeLabelLg, GiroTokens.fontLineHeightLabelLg, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel)
    val labelMd = style(GiroTokens.fontSizeLabelMd, GiroTokens.fontLineHeightLabelMd, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel)
    val labelSm = style(GiroTokens.fontSizeLabelSm, GiroTokens.fontLineHeightLabelSm, GiroTokens.fontWeightLabel, GiroTokens.fontLetterSpacingLabel)

    return Typography(
        displayLarge = displaySm,
        displayMedium = headingLg,
        displaySmall = headingMd,
        headlineLarge = headingMd,
        headlineMedium = headingSm,
        headlineSmall = titleLg,
        titleLarge = titleMd,
        titleMedium = labelLg,
        titleSmall = labelMd,
        bodyLarge = bodyMd,
        bodyMedium = bodySm,
        // O Giro não tem corpo de 12: o tamanho do rótulo pequeno, no peso do corpo e com a entrelinha de 16.
        // A do rótulo (12) serve para uma linha só, e a ajuda de um campo pode ter várias.
        bodySmall = style(GiroTokens.fontSizeLabelSm, GiroTokens.fontLineHeightLabelMd, GiroTokens.fontWeightBody, GiroTokens.fontLetterSpacingBody),
        labelLarge = labelMd,
        labelMedium = labelSm,
        labelSmall = labelSm,
    )
}

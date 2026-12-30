package com.zanthus.giro.showcase.stories

import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.graphics.vector.ImageVector
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonSize
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroIconPosition
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

internal object ButtonStory : Story("Button", "Dispara uma ação, como salvar, criar ou excluir.") {
    private val text by text("text", "Rótulo do botão. Só com ícone, vira o nome lido pelo leitor de tela.", "Salvar")
    private val variant by choice(
        "variant",
        "Filled para a ação principal, Outlined para a secundária, Text para a de menor peso. Bar é só o ícone, para as barras.",
        GiroButtonVariant.entries,
    )
    private val size by choice("size", "Altura do botão: Lg (padrão) ou Sm, para áreas densas.", GiroButtonSize.entries)
    private val icon by choice<ImageVector?>(
        "icon",
        "Ícone ao lado do rótulo.",
        mapOf("nenhum" to null, "Add" to ShowcaseIcons.Add20Regular, "ArrowRight" to ShowcaseIcons.ArrowRight20Regular),
    )
    private val iconPosition by choice("iconPosition", "Lado do ícone em relação ao rótulo.", GiroIconPosition.entries)
    private val iconOnly by toggle("iconOnly", "Mostra só o ícone; o texto continua como nome acessível. Precisa de icon.")
    private val fullWidth by toggle("fullWidth", "Ocupa toda a largura disponível.")
    private val enabled by toggle("enabled", "Desligado, o botão não responde ao toque.", initial = true)
    private val loading by toggle("loading", "O spinner toma o lugar do conteúdo, e o botão mantém a largura e não responde ao toque.")

    @Composable
    override fun Playground() {
        val image = icon ?: ShowcaseIcons.Add20Regular.takeIf { variant == GiroButtonVariant.Bar }
        GiroButton(
            text = text,
            onClick = {},
            variant = variant,
            size = size,
            icon = image?.let { { Icon(it, null) } },
            iconPosition = iconPosition,
            iconOnly = iconOnly && image != null,
            fullWidth = fullWidth,
            enabled = enabled,
            loading = loading,
        )
    }

    @Composable
    override fun Variations() {
        for (size in GiroButtonSize.entries) {
            for (variant in GiroButtonVariant.entries - GiroButtonVariant.Bar) {
                Example("$variant, $size") {
                    Examples {
                        GiroButton("Salvar", onClick = {}, variant = variant, size = size)
                        GiroButton("Criar", onClick = {}, variant = variant, size = size, icon = { Icon(ShowcaseIcons.Add20Regular, null) })
                        GiroButton(
                            text = "Avançar",
                            onClick = {},
                            variant = variant,
                            size = size,
                            icon = { Icon(ShowcaseIcons.ArrowRight20Regular, null) },
                            iconPosition = GiroIconPosition.Right,
                        )
                        GiroButton("Excluir", onClick = {}, variant = variant, size = size, iconOnly = true, icon = { Icon(ShowcaseIcons.Delete20Regular, null) })
                        GiroButton("Desabilitado", onClick = {}, variant = variant, size = size, enabled = false)
                        GiroButton("Carregando", onClick = {}, variant = variant, size = size, loading = true)
                    }
                }
            }
        }
    }
}

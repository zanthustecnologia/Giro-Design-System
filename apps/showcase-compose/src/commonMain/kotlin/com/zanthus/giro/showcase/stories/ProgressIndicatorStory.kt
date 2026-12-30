package com.zanthus.giro.showcase.stories

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import com.zanthus.giro.components.GiroProgressIndicator
import com.zanthus.giro.components.GiroProgressVariant
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story

internal object ProgressIndicatorStory : Story("ProgressIndicator", "Mostra que algo está carregando, e quanto falta quando se sabe.") {
    private val variant by choice("variant", "Linear no topo da área que carrega. Circular numa área ainda vazia.", GiroProgressVariant.entries)
    private val progress by choice<Float?>(
        "progress",
        "O andamento, de 0 a 1. Sem ele, o indicador corre sem parar.",
        mapOf("null" to null, "0f" to 0f, "0.4f" to 0.4f, "1f" to 1f),
    )

    @Composable
    override fun Playground() = GiroProgressIndicator(named("Carregando"), progress, variant)

    @Composable
    override fun Variations() {
        Example("Linear: 0, 40% e 100%") {
            for (progress in listOf(0f, 0.4f, 1f)) GiroProgressIndicator(named("Enviando"), progress)
        }
        Example("Circular: 0, 40% e 100%") {
            Examples {
                for (progress in listOf(0f, 0.4f, 1f)) GiroProgressIndicator(named("Enviando"), progress, GiroProgressVariant.Circular)
            }
        }
        Example("Sem saber quanto falta") {
            GiroProgressIndicator(named("Carregando"))
            GiroProgressIndicator(named("Carregando"), variant = GiroProgressVariant.Circular)
        }
    }

    private fun named(name: String) = Modifier.semantics { contentDescription = name }
}

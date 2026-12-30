package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import com.zanthus.giro.components.GiroVerificationCode
import com.zanthus.giro.components.GiroVerificationCodeType
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Examples
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.tokens.GiroTokens

internal object VerificationCodeStory : Story("VerificationCode", "Recebe um código de verificação, uma caixa por caractere.") {
    private var value by text("value", "O código.")
    private val type by choice("type", "O que o código aceita.", GiroVerificationCodeType.entries)
    private val error by text("errorMessage", "Com uma mensagem, as caixas ficam com a borda de erro.")
    private val enabled by toggle("enabled", "Desligado, não aceita texto.", initial = true)
    private val readOnly by toggle("readOnly", "Mostra o código sem deixar mudar.")

    @Composable
    override fun Playground() {
        var completed by remember { mutableStateOf<String?>(null) }
        Column(verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStackXs)) {
            GiroVerificationCode(
                value = value,
                onValueChange = { value = it },
                type = type,
                onCompleted = { completed = it },
                errorMessage = error.ifEmpty { null },
                enabled = enabled,
                readOnly = readOnly,
            )
            Text(completed?.let { "Código completo: $it" } ?: "Preencha as seis caixas.")
        }
    }

    @Composable
    override fun Variations() = Examples(Alignment.Top) {
        Sample("Vazio", "")
        Sample("Pela metade", "482")
        Sample("Com letras", "G1R", type = GiroVerificationCodeType.Alphanumeric)
        Sample("Com erro", "482193", error = "O código não confere.")
        Sample("Com quatro caixas", "4821", length = 4)
        Sample("Desabilitado", "482193", enabled = false)
    }

    @Composable
    private fun Sample(
        title: String,
        initial: String,
        length: Int = 6,
        type: GiroVerificationCodeType = GiroVerificationCodeType.Numeric,
        error: String? = null,
        enabled: Boolean = true,
    ) {
        var code by remember { mutableStateOf(initial) }
        Example(title) { GiroVerificationCode(code, { code = it }, length = length, type = type, errorMessage = error, enabled = enabled) }
    }
}

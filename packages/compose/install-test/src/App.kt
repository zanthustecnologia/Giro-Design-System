package com.example.app

import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.graphics.Color
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroCard
import com.zanthus.giro.components.GiroCheckbox
import com.zanthus.giro.components.GiroTextField
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroBrand

/** O que o README do pacote ensina a fazer. */
@Composable
fun App() = GiroTheme(brand = GiroBrand(brandPrimary500 = Color(0xFF0B7A75))) {
    var name by remember { mutableStateOf("") }
    var accepted by remember { mutableStateOf(false) }
    GiroCard {
        Column {
            GiroTextField(value = name, onValueChange = { name = it }, label = "Nome")
            GiroCheckbox(checked = accepted, onCheckedChange = { accepted = it }, label = "Aceito os termos")
            GiroButton(text = "Salvar", onClick = { name = "Salvo" })
        }
    }
}

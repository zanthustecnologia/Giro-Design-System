package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroToastHost
import com.zanthus.giro.components.GiroToastState
import com.zanthus.giro.components.GiroToastType
import com.zanthus.giro.components.rememberGiroToastState
import com.zanthus.giro.showcase.ShowcaseIcons
import com.zanthus.giro.showcase.Story

internal object ToastStory : Story("Toast", "Um aviso que passa, sobre o que acabou de acontecer.") {
    private val title by text("title", "O aviso.", "Protótipo salvo")
    private val type by choice("type", "O assunto, que escolhe o ícone e a cor dele.", GiroToastType.entries)
    private val stays by toggle("durationMillis = null", "Fica até alguém fechar. Sem isto, some em 5 segundos.")

    override val animatesIn = true

    @Composable
    override fun Playground() {
        val toasts = rememberGiroToastState()
        Stage(toasts) {
            if (stays) GiroButton("Mostrar aviso", onClick = { toasts.show(title, type, durationMillis = null) })
            else GiroButton("Mostrar aviso", onClick = { toasts.show(title, type) })
        }
    }

    @Composable
    override fun Variations() {
        val toasts = remember {
            GiroToastState().apply {
                show("O link vale por um dia", durationMillis = null)
                show("Protótipo salvo", GiroToastType.Success, durationMillis = null)
                show("O contraste do texto está abaixo do mínimo. Confira as cores antes de compartilhar.", GiroToastType.Alert, durationMillis = null)
                show("Comentário apagado", icon = { Icon(ShowcaseIcons.Delete20Regular, null) }, durationMillis = null)
            }
        }
        Stage(toasts)
    }

    /** Um pedaço de tela: num app, o host fica por cima da tela inteira. */
    @Composable
    private fun Stage(toasts: GiroToastState, content: @Composable () -> Unit = {}) = Box(Modifier.fillMaxWidth().heightIn(min = 320.dp)) {
        content()
        GiroToastHost(toasts, Modifier.align(Alignment.BottomStart))
    }
}

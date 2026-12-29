package com.zanthus.giro.showcase

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import com.zanthus.giro.showcase.stories.stories

internal enum class StoryTab(val id: String, val title: String) {
    Playground("playground", "Playground"),
    Variations("variacoes", "Variações"),
}

/** O que está na tela. Na web é também o endereço, para dar link a um componente. */
internal class Location {
    var story: Story by mutableStateOf(stories.first())
    var tab: StoryTab by mutableStateOf(StoryTab.Playground)
    var darkTheme: Boolean by mutableStateOf(false)

    /** `button/variacoes?theme=dark`. O que não existe mais cai no padrão, em vez de dar erro. */
    var path: String
        get() = "${story.id}/${tab.id}" + if (darkTheme) "?theme=dark" else ""
        set(value) {
            val (id, tabId) = (value.substringBefore('?').split('/') + "" + "")
            story = stories.find { it.id == id } ?: stories.first()
            tab = StoryTab.entries.find { it.id == tabId } ?: StoryTab.Playground
            darkTheme = "theme=dark" in value.substringAfter('?', "").split('&')
        }
}

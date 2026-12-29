import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.v2.runComposeUiTest
import com.example.app.App
import kotlin.test.Test

@OptIn(ExperimentalTestApi::class)
class AppTest {
    @Test
    fun `o app abre com o Giro instalado`() = runComposeUiTest {
        setContent { App() }

        onNodeWithText("Salvar").performClick()

        onNodeWithText("Salvo").assertIsDisplayed()
    }
}

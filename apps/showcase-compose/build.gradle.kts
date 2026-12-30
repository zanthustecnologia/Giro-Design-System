import com.android.build.api.dsl.KotlinMultiplatformAndroidLibraryTarget
import org.jetbrains.kotlin.gradle.ExperimentalWasmDsl
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

// Faz parte do build de packages/compose (settings.gradle.kts): as versões vêm de lá.
plugins {
    alias(libs.plugins.kotlin.multiplatform)
    alias(libs.plugins.compose.compiler)
    alias(libs.plugins.compose)
    alias(libs.plugins.android.kmp.library) apply false
}

// Como na biblioteca: sem o SDK do Android, o build segue com desktop e web.
val hasAndroidSdk = findProject(":showcase-android") != null
if (hasAndroidSdk) apply(plugin = libs.plugins.android.kmp.library.get().pluginId)

kotlin {
    compilerOptions { allWarningsAsErrors = true }

    // Desktop: abre numa janela, sem emulador nem navegador, e roda os testes.
    jvm("desktop") {
        compilerOptions { jvmTarget = JvmTarget.JVM_17 }
    }

    // Web: o showcase publicado.
    @OptIn(ExperimentalWasmDsl::class)
    wasmJs {
        outputModuleName = "showcase"
        browser {
            commonWebpackConfig { outputFileName = "showcase.js" }
        }
        binaries.executable()
    }

    sourceSets {
        commonMain.dependencies {
            // Só a API pública do Giro, como num app.
            implementation(project(":"))
        }
        named("desktopMain") {
            dependencies { implementation(compose.desktop.currentOs) }
        }
        named("desktopTest") {
            dependencies {
                implementation(libs.kotlin.test)
                implementation(libs.compose.ui.test)
            }
        }
    }
}

// Android: a tela fica aqui (androidMain), e o app que a abre, em android/.
if (hasAndroidSdk) {
    kotlin.extensions.configure<KotlinMultiplatformAndroidLibraryTarget> {
        namespace = "com.zanthus.giro.showcase"
        compileSdk = libs.versions.android.compileSdk.get().toInt()
        minSdk = libs.versions.android.minSdk.get().toInt()
        compilerOptions { jvmTarget = JvmTarget.JVM_17 }
    }
    dependencies { "androidMainImplementation"(libs.activity.compose) }
}

compose.desktop {
    application { mainClass = "com.zanthus.giro.showcase.MainKt" }
}

tasks.withType<Test>().configureEach {
    inputs.file("../../packages/compose/components.json").withPathSensitivity(PathSensitivity.RELATIVE)
    // As imagens do ScreenshotTest. Com -Pscreenshots=update, ele as grava em vez de comparar.
    inputs.files(fileTree("screenshots")).withPathSensitivity(PathSensitivity.RELATIVE)
    systemProperty("screenshots", providers.gradleProperty("screenshots").getOrElse("check"))
    // As imagens têm textos do Giro, como "Salvar", e a máquina da CI está em inglês.
    systemProperty("user.language", "pt")
    workingDir = projectDir
}

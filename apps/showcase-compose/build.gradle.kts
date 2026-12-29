import org.jetbrains.kotlin.gradle.ExperimentalWasmDsl
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

// Faz parte do build de packages/compose (settings.gradle.kts): as versões vêm de lá.
plugins {
    alias(libs.plugins.kotlin.multiplatform)
    alias(libs.plugins.compose.compiler)
    alias(libs.plugins.compose)
}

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

compose.desktop {
    application { mainClass = "com.zanthus.giro.showcase.MainKt" }
}

tasks.withType<Test>().configureEach {
    inputs.file("../../packages/compose/components.json").withPathSensitivity(PathSensitivity.RELATIVE)
    workingDir = projectDir
}

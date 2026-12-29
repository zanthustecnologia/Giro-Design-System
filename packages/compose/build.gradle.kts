import com.android.build.api.dsl.KotlinMultiplatformAndroidLibraryTarget
import org.jetbrains.kotlin.gradle.ExperimentalWasmDsl
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.targets.js.npm.LockFileMismatchReport
import org.jetbrains.kotlin.gradle.targets.wasm.npm.WasmNpmExtension

plugins {
    alias(libs.plugins.kotlin.multiplatform)
    alias(libs.plugins.compose.compiler)
    alias(libs.plugins.compose)
    alias(libs.plugins.android.kmp.library) apply false
}

group = "com.zanthus"
// A versão tem uma fonte só: o package.json, que o changesets muda junto com os outros pacotes.
version = Regex(""""version":\s*"([^"]+)"""").find(providers.fileContents(layout.projectDirectory.file("package.json")).asText.get())!!.groupValues[1]

// O alvo Android precisa do SDK do Android. Sem ele, o scripts/compose.mjs avisa e o build segue
// com desktop e web, para não travar quem só mexe nos componentes. Na CI ele é obrigatório.
val androidSdk = providers.environmentVariable("ANDROID_HOME").orNull?.takeIf { file(it).isDirectory }
if (androidSdk != null) apply(plugin = libs.plugins.android.kmp.library.get().pluginId)

kotlin {
    explicitApi()
    compilerOptions { allWarningsAsErrors = true }

    // Desktop: roda os testes sem emulador.
    jvm("desktop") {
        compilerOptions { jvmTarget = JvmTarget.JVM_17 }
    }

    // Web: o showcase publicado no Hub.
    @OptIn(ExperimentalWasmDsl::class)
    wasmJs { browser() }

    sourceSets {
        commonMain.dependencies {
            api(libs.compose.foundation)
            api(libs.compose.material3)
            api(libs.compose.ui)
            implementation(libs.compose.resources)
        }
        named("desktopTest") {
            dependencies {
                implementation(libs.kotlin.test)
                implementation(libs.compose.ui.test)
                implementation(compose.desktop.currentOs)
            }
        }
    }
}

if (androidSdk != null) {
    kotlin.extensions.configure<KotlinMultiplatformAndroidLibraryTarget> {
        namespace = "com.zanthus.giro"
        compileSdk = libs.versions.android.compileSdk.get().toInt()
        minSdk = libs.versions.android.minSdk.get().toInt()
        // As fontes do pacote entram nos assets do app.
        androidResources.enable = true
        compilerOptions { jvmTarget = JvmTarget.JVM_17 }
    }
}

compose.resources {
    packageOfResClass = "com.zanthus.giro.resources"
}

// O lock do npm do build web fica fora do Git: guarda a versão do pacote e o caminho no formato de cada
// sistema, e quebraria a CI a cada lançamento. As dependências dele já têm versão exata, a do Kotlin.
extensions.configure<WasmNpmExtension> {
    packageLockMismatchReport = LockFileMismatchReport.NONE
    packageLockAutoReplace = true
}

tasks.withType<Test>().configureEach {
    // Os testes comparam os tokens com o CSS gerado: mudou o CSS, rodam de novo.
    inputs.dir("../tokens/build/css").withPathSensitivity(PathSensitivity.RELATIVE)
    workingDir = projectDir
}

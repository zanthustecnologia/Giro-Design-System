// Um app vazio que instala o pacote do Giro como um produto instalaria: pelo repositório Maven, e não
// pelo código. As versões são as mínimas que o README promete, e não as do build da biblioteca.
// Subiu o mínimo, mude aqui e no README. O Gradle também é o do app (gradle/wrapper): o da biblioteca é
// novo demais para este plugin do Android.
pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
    plugins {
        id("org.jetbrains.kotlin.jvm") version "2.2.20"
        id("org.jetbrains.kotlin.android") version "2.2.20"
        id("org.jetbrains.kotlin.plugin.compose") version "2.2.20"
        id("com.android.application") version "8.13.2"
    }
}

dependencyResolutionManagement {
    repositories {
        maven("../build/repo") { content { includeGroup("com.zanthus") } }
        google()
        mavenCentral()
    }
}

rootProject.name = "install-test"

include(":desktop")
if (providers.environmentVariable("ANDROID_HOME").orNull?.let { file(it).isDirectory } == true) include(":android")

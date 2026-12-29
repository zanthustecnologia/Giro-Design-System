// Um build só para a biblioteca (esta pasta) e o showcase (apps/showcase-compose): as mesmas
// versões, o mesmo Gradle, e o showcase usa sempre o código atual da biblioteca.
pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "giro-compose"

include(":showcase")
project(":showcase").projectDir = file("../../apps/showcase-compose")

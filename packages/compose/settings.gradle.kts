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

// O app Android do showcase, que só existe com o SDK do Android.
if (providers.environmentVariable("ANDROID_HOME").orNull?.let { file(it).isDirectory } == true) {
    include(":showcase-android")
    project(":showcase-android").projectDir = file("../../apps/showcase-compose/android")
}

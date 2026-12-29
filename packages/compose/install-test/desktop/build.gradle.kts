plugins {
    id("org.jetbrains.kotlin.jvm")
    id("org.jetbrains.kotlin.plugin.compose")
}

sourceSets.main { kotlin.srcDir("../src") }

val os = System.getProperty("os.name").lowercase()
val target = when {
    "win" in os -> "windows"
    "mac" in os -> "macos"
    else -> "linux"
} + if (System.getProperty("os.arch") == "aarch64") "-arm64" else "-x64"

dependencies {
    implementation(rootProject.extra["giro"] as String)
    testImplementation(kotlin("test"))
    testImplementation("org.jetbrains.compose.ui:ui-test:1.11.1")
    testImplementation("org.jetbrains.compose.desktop:desktop-jvm-$target:1.11.1")
}

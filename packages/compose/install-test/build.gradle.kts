// Os plugins ficam na raiz, para os dois apps usarem os mesmos.
plugins {
    id("org.jetbrains.kotlin.jvm") apply false
    id("org.jetbrains.kotlin.android") apply false
    id("org.jetbrains.kotlin.plugin.compose") apply false
    id("com.android.application") apply false
}

val giroVersion = Regex(""""version":\s*"([^"]+)"""").find(file("../package.json").readText())!!.groupValues[1]
extra["giro"] = "com.zanthus:giro-compose:$giroVersion"

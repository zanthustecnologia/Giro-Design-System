// O app Android do showcase: só o que o Android pede de um app. A tela está em ../src.
plugins { alias(libs.plugins.android.application) }

android {
    namespace = "com.zanthus.giro.showcase.app"
    compileSdk = libs.versions.android.compileSdk.get().toInt()
    defaultConfig {
        applicationId = "com.zanthus.giro.showcase"
        minSdk = libs.versions.android.minSdk.get().toInt()
        targetSdk = libs.versions.android.compileSdk.get().toInt()
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies { implementation(project(":showcase")) }

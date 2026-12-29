plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "com.example.app"
    compileSdk = 35
    defaultConfig {
        minSdk = 24
        targetSdk = 35
    }
    sourceSets["main"].kotlin.srcDir("../src")
    // Com o R8, como numa versão de loja: ele tira o que acha sem uso.
    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

kotlin { jvmToolchain(17) }

dependencies {
    implementation(rootProject.extra["giro"] as String)
    implementation("androidx.activity:activity-compose:1.10.1")
}

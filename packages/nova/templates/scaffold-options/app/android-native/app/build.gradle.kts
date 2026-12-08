plugins {
  alias(libs.plugins.android.application)
  alias(libs.plugins.compose.compiler)
  alias(libs.plugins.kotlin.serialization)
}

// Upload signing: a per-app <APP>_UPLOAD_* value wins, then the account-level ANDROID_UPLOAD_* value.
// <APP> is the application ID in upper snake case. Each key is read as a Gradle property
// (-P, ORG_GRADLE_PROJECT_*, ~/.gradle/gradle.properties, or gradle.properties); when that
// is missing or blank, the environment variable is used. Keep these values out of version control.
// Release builds are signed only when all four values are set. With none set, release builds
// stay unsigned. With only some set, release builds fail early and name the missing keys.
val uploadSigningPrefix = "[__ANDROID_APPLICATION_ID__]".uppercase().replace('.', '_')
val uploadSigningValue: (String) -> String? = { name ->
  listOf("${uploadSigningPrefix}_UPLOAD_$name", "ANDROID_UPLOAD_$name").firstNotNullOfOrNull { key ->
    providers.gradleProperty(key).orNull?.takeIf { it.isNotBlank() } ?: providers.environmentVariable(key).orNull?.takeIf { it.isNotBlank() }
  }
}
val uploadSigningFields = listOf("STORE_FILE", "STORE_PASSWORD", "KEY_ALIAS", "KEY_PASSWORD")
val uploadSigningValues = uploadSigningFields.associateWith { field -> uploadSigningValue(field) }
val uploadSigningMissingFields = uploadSigningFields.filter { field -> uploadSigningValues[field] == null }
val uploadSigningComplete = uploadSigningMissingFields.isEmpty()
val uploadSigningPartial = uploadSigningMissingFields.isNotEmpty() && uploadSigningMissingFields.size < uploadSigningFields.size
val uploadStoreFile = uploadSigningValues["STORE_FILE"]?.let { path ->
  if (path.startsWith("~/")) System.getProperty("user.home") + path.substring(1) else path
}

android {
  namespace = "[__ANDROID_APPLICATION_ID__]"
  compileSdk = [__SCAFFOLD_VERSION_ANDROID_COMPILE_SDK__]

  defaultConfig {
    applicationId = "[__ANDROID_APPLICATION_ID__]"
    minSdk = [__SCAFFOLD_VERSION_ANDROID_MIN_SDK__]
    targetSdk = [__SCAFFOLD_VERSION_ANDROID_TARGET_SDK__]
    versionCode = 1
    versionName = "[__WORKSPACE_VERSION__]"
  }

  signingConfigs {
    if (uploadSigningComplete) {
      create("upload") {
        storeFile = file(requireNotNull(uploadStoreFile))
        storePassword = uploadSigningValues["STORE_PASSWORD"]
        keyAlias = uploadSigningValues["KEY_ALIAS"]
        keyPassword = uploadSigningValues["KEY_PASSWORD"]
      }
    }
  }

  buildTypes {
    release {
      if (uploadSigningComplete) {
        signingConfig = signingConfigs.getByName("upload")
      }
      isMinifyEnabled = false
      proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
    }
  }

  compileOptions {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
  }

  buildFeatures {
    compose = true
    aidl = false
    buildConfig = false
    shaders = false
  }

  packaging {
    resources {
      excludes += "/META-INF/{AL2.0,LGPL2.1}"
    }
  }
}

// A partial upload-signing setup fails release packaging and signing and names the missing keys,
// never their values. Debug builds, unit tests (release included), lint, and IDE sync keep working.
if (uploadSigningPartial) {
  val uploadSigningMissingKeys = uploadSigningMissingFields.joinToString("; ") { field -> "${uploadSigningPrefix}_UPLOAD_$field or ANDROID_UPLOAD_$field" }
  val verifyUploadSigning = tasks.register("verifyUploadSigning") {
    doLast {
      throw GradleException("Upload signing is only partly configured. Missing: $uploadSigningMissingKeys. Set them, or remove the other upload-signing values to build an unsigned release.")
    }
  }

  tasks.named { name -> name == "packageRelease" || name == "packageReleaseBundle" || name == "signReleaseBundle" }.configureEach {
    dependsOn(verifyUploadSigning)
  }
}

kotlin {
    jvmToolchain(17)
}

dependencies {
  val composeBom = platform(libs.androidx.compose.bom)
  implementation(composeBom)

  // Core Android dependencies.
  implementation(libs.androidx.core.ktx)
  implementation(libs.androidx.lifecycle.runtime.ktx)
  implementation(libs.androidx.activity.compose)

  // Architecture components.
  implementation(libs.androidx.lifecycle.runtime.compose)
  implementation(libs.androidx.lifecycle.viewmodel.compose)

  // Compose.
  implementation(libs.androidx.compose.ui)
  implementation(libs.androidx.compose.ui.tooling.preview)
  implementation(libs.androidx.compose.material3)
  // Tooling.
  debugImplementation(libs.androidx.compose.ui.tooling)

  // Local tests: JUnit and coroutines.
  testImplementation(libs.junit)
  testImplementation(libs.kotlinx.coroutines.test)

  // Navigation.
  implementation(libs.androidx.navigation3.ui)
  implementation(libs.androidx.navigation3.runtime)
  implementation(libs.androidx.lifecycle.viewmodel.navigation3)
}

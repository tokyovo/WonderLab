package com.tokyovo.wonderlab.crashreports

import android.content.Context
import android.content.pm.PackageManager
import android.content.pm.Signature
import android.os.Build
import io.sentry.Sentry
import io.sentry.SentryOptions
import io.sentry.react.RNSentrySDK
import java.io.File
import java.security.MessageDigest

// Starts Sentry's native side: it notices crashes in Kotlin, Java and C++, keeps
// reports while there is no internet, and sends them, those of JavaScript too.
class CrashReports(private val context: Context) {
  // Google Play signs its version with a key of its own and takes no app signed with
  // this one, so a version from there never counts as a test. Neither does an app
  // whose signer cannot be read.
  val testBuild: Boolean by lazy { runCatching { signers().any { sha256(it) == TEST_KEY } }.getOrDefault(false) }

  // Gives what only the phone knows about this build: Build in src/crash-report.ts.
  fun start(dsn: String, tags: Map<String, String>): Map<String, String> {
    val app = context.packageManager.getPackageInfo(context.packageName, 0)
    @Suppress("DEPRECATION")
    val code = app.versionCode.toString()
    val release = "${context.packageName}@${app.versionName}+$code"
    val environment = if (testBuild) "test" else "store"

    RNSentrySDK.init(context) { options ->
      options.dsn = dsn
      options.release = release
      options.dist = code
      options.environment = environment

      // The rule that counts. The settings below only keep Sentry from
      // collecting what this would leave out anyway.
      options.beforeSend = SentryOptions.BeforeSendCallback { event, hint ->
        hint.clearAttachments()
        safeEvent(event)
      }

      options.isSendDefaultPii = false
      options.isAttachServerName = false
      options.isSendModules = false
      options.isAttachThreads = false
      options.isAttachScreenshot = false
      options.isAttachViewHierarchy = false
      options.isCollectAdditionalContext = false
      options.isEnableRootCheck = false

      // Crashes only: no visits, no counts of dropped reports, no slow or stuck screens.
      options.isEnableAutoSessionTracking = false
      options.isSendClientReports = false
      options.isAnrEnabled = false
      options.isTombstoneEnabled = false
      options.isEnableAutoActivityLifecycleTracing = false
      options.isEnableFramesTracking = false
      options.isEnablePerformanceV2 = false
      options.logs.isEnabled = false
      options.metrics.isEnabled = false

      // No trail of what happened before the crash.
      options.maxBreadcrumbs = 0
      options.enableAllAutoBreadcrumbs(false)
      options.isEnableUserInteractionBreadcrumbs = false
      options.isEnableScopePersistence = false
    }
    // Kept by the part that catches C++ crashes, so they name the update that crashed
    // and not the one that sends the report at the next start.
    Sentry.configureScope { scope -> tags.forEach { (key, value) -> scope.setTag(key, value) } }
    return mapOf("release" to release, "dist" to code, "environment" to environment, "os" to Build.VERSION.RELEASE)
  }

  fun stop() {
    Sentry.close()
    // Reports that still wait, and the random number Sentry makes for each phone.
    // CrashReport.kt never lets that number out.
    File(context.cacheDir, "sentry").deleteRecursively()
    File(context.filesDir, "INSTALLATION").delete()
  }

  @Suppress("DEPRECATION", "PackageManagerGetSignatures")
  private fun signers(): List<Signature> {
    val packages = context.packageManager
    return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
      packages.getPackageInfo(context.packageName, PackageManager.GET_SIGNING_CERTIFICATES).signingInfo?.apkContentsSigners
    } else {
      packages.getPackageInfo(context.packageName, PackageManager.GET_SIGNATURES).signatures
    }.orEmpty().toList()
  }

  private fun sha256(signer: Signature): String =
    MessageDigest.getInstance("SHA-256").digest(signer.toByteArray()).joinToString("") { "%02x".format(it) }

  private companion object {
    // The debug key of Expo's template. It is public, and signs every APK we hand out ourselves.
    const val TEST_KEY = "fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c"
  }
}

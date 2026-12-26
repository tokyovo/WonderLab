package com.tokyovo.wonderlab.crashreports

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

// What src/crash-report-phone.ts calls. Both run off the main thread.
class CrashReportsModule : Module() {
  private val reports by lazy { CrashReports(requireNotNull(appContext.reactContext).applicationContext) }

  override fun definition() = ModuleDefinition {
    Name("WonderLabCrashReports")

    Constant("testBuild") { reports.testBuild }

    AsyncFunction("start") { dsn: String, tags: Map<String, String> ->
      reports.start(dsn, tags)
    }

    AsyncFunction("stop") {
      reports.stop()
    }
  }
}

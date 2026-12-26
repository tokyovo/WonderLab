package com.tokyovo.wonderlab.crashreports

import android.os.Build
import io.sentry.SentryEvent
import io.sentry.SentryLevel
import io.sentry.protocol.DebugImage
import io.sentry.protocol.DebugMeta
import io.sentry.protocol.Geo
import io.sentry.protocol.Mechanism
import io.sentry.protocol.OperatingSystem
import io.sentry.protocol.SdkVersion
import io.sentry.protocol.SentryException
import io.sentry.protocol.SentryStackFrame
import io.sentry.protocol.SentryStackTrace
import io.sentry.protocol.User

// What a report of a native crash may say, and nothing else. As in
// src/crash-report.ts it is a new report with the few fields named here. So the
// user, the random number of the phone, its model, breadcrumbs, attachments and
// the contents of memory registers stay on the phone.
fun safeEvent(event: SentryEvent) = SentryEvent(event.timestamp).apply {
  eventId = event.eventId
  platform = event.platform
  level = SentryLevel.FATAL
  release = event.release
  dist = event.dist
  environment = event.environment
  TAGS.forEach { key -> event.getTag(key)?.let { setTag(key, it) } }
  contexts.setOperatingSystem(OperatingSystem().apply {
    name = "Android"
    version = Build.VERSION.RELEASE
  })
  exceptions = event.exceptions.orEmpty().takeLast(CAUSES).map(::safeException)
  debugMeta = DebugMeta().apply { images = event.debugMeta?.images.orEmpty().map(::safeImage) }
  // Sentry looks up the city that a report came from, also when told not to keep
  // the internet address. It does not when the report has a place, even an empty one.
  user = User().apply { geo = Geo() }
  sdk = SdkVersion("sentry.java.android.react-native", event.sdk?.version ?: "0")
}

private val TAGS = listOf("runtime", "update", "commit")
private const val CAUSES = 5
private const val FRAMES = 100

private fun safeException(exception: SentryException) = SentryException().apply {
  type = exception.type
  module = exception.module
  value = safeMessage(exception.value)
  mechanism = Mechanism().apply {
    type = exception.mechanism?.type
    isHandled = exception.mechanism?.isHandled
  }
  stacktrace = SentryStackTrace(exception.stacktrace?.frames.orEmpty().takeLast(FRAMES).map(::safeFrame))
}

// Names and places in the code. For C++ these are addresses in a library, which
// mean something only together with the list of libraries.
private fun safeFrame(frame: SentryStackFrame) = SentryStackFrame().apply {
  module = frame.module
  function = frame.function
  filename = fileName(frame.filename)
  lineno = frame.lineno
  isInApp = frame.isInApp
  isNative = frame.isNative
  platform = frame.platform
  `package` = fileName(frame.`package`)
  instructionAddr = frame.instructionAddr
}

private fun safeImage(image: DebugImage) = DebugImage().apply {
  type = image.type
  debugId = image.debugId
  codeId = image.codeId
  codeFile = fileName(image.codeFile)
  imageAddr = image.imageAddr
  imageSize = image.imageSize
  arch = image.arch
}

// The folder of an installed app has a random name of its own on every phone.
private fun fileName(path: String?): String? = path?.substringAfterLast('/')

// A message can quote anything, a child's name too. Only sentences of Android
// itself that name code pass.
private val SENTENCES = listOf(
  Regex("""Attempt to (invoke (virtual|interface|direct) method|(read from|write to) field) '[\w$.<>()\[\], ]{1,200}' on a null object reference( in method '[\w$.<>()\[\], ]{1,200}')?"""),
  Regex("""(length|size)=\d+; (index|regionStart)=-?\d+"""),
  Regex("""[\w$.]{1,150} cannot be cast to [\w$.]{1,150}""")
)

private fun safeMessage(message: String?): String? = message?.takeIf { text -> SENTENCES.any { it.matches(text) } }

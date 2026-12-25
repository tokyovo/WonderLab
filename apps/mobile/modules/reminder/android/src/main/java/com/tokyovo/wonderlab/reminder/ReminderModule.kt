package com.tokyovo.wonderlab.reminder

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

// What src/reminder-phone.ts calls.
class ReminderModule : Module() {
  private val reminders by lazy { Reminders(requireNotNull(appContext.reactContext)) }

  override fun definition() = ModuleDefinition {
    Name("WonderLabReminder")

    Function("isAllowed") {
      reminders.isAllowed()
    }

    Function("plan") { notice: String ->
      reminders.plan(notice)
    }
  }
}

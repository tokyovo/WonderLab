package com.tokyovo.wonderlab.reminder

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

// Android wakes this for the alarm, and after a restart, an update or a move to
// another time zone, when the next alarm has to be set again.
class ReminderReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    val reminders = Reminders(context)
    if (intent.action == Reminders.REMIND) reminders.showIfDue()
    reminders.setNextAlarm()
  }
}

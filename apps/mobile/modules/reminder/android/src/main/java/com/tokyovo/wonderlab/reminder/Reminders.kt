package com.tokyovo.wonderlab.reminder

import android.app.ActivityManager
import android.app.ActivityManager.RunningAppProcessInfo
import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import org.json.JSONObject
import java.util.Calendar
import java.util.TimeZone

// Keeps the notice the app planned, sets an alarm for its next day, and shows
// the message. Which days those are is decided in src/reminder.ts.
class Reminders(private val context: Context) {
  private val saved = context.getSharedPreferences("wonderlab.reminder", Context.MODE_PRIVATE)
  private val messages = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
  private val alarms = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager

  fun isAllowed() = messages.areNotificationsEnabled()

  // The app is open, so a message still on the screen has done its work.
  fun plan(notice: String) {
    saved.edit().putString(NOTICE, notice).apply()
    messages.cancel(MESSAGE_ID)
    setNextAlarm()
  }

  // One alarm at a time. It is not an exact one: Android may move it a little.
  fun setNextAlarm() {
    val now = System.currentTimeMillis()
    val lastShown = saved.getInt(LAST_SHOWN, -1)
    val next = savedNotice()?.run { days.filter { it != lastShown }.map(::timeOn).filter { it > now }.minOrNull() }
    val alarm = PendingIntent.getBroadcast(
      context,
      0,
      Intent(context, ReminderReceiver::class.java).setAction(REMIND),
      PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )
    if (next == null) {
      alarms.cancel(alarm)
    } else {
      alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, alarm)
    }
  }

  // A late alarm, for example from a phone that was asleep or changed its time
  // zone, stays silent rather than ring in the evening or at night.
  fun showIfDue() {
    val notice = savedNotice() ?: return
    val now = System.currentTimeMillis()
    val today = ((now + TimeZone.getDefault().getOffset(now)) / DAY_MS).toInt()
    val time = notice.timeOn(today)
    if (today !in notice.days || today == saved.getInt(LAST_SHOWN, -1)) return
    if (now < time || now >= time + LATEST_MS || isAppOnScreen()) return
    messages.notify(MESSAGE_ID, message(notice))
    saved.edit().putInt(LAST_SHOWN, today).apply()
  }

  private fun message(notice: Notice): Notification {
    val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      // Low means no sound and no buzz.
      messages.createNotificationChannel(NotificationChannel(CHANNEL, notice.channel, NotificationManager.IMPORTANCE_LOW))
      Notification.Builder(context, CHANNEL)
    } else {
      @Suppress("DEPRECATION")
      Notification.Builder(context).setPriority(Notification.PRIORITY_LOW)
    }
    val open = context.packageManager.getLaunchIntentForPackage(context.packageName)
    return builder
      .setSmallIcon(R.drawable.wonderlab_reminder)
      .setColor(NAVY)
      .setContentTitle(notice.title)
      .setContentText(notice.text)
      .setStyle(Notification.BigTextStyle().bigText(notice.text))
      .setContentIntent(open?.let { PendingIntent.getActivity(context, 0, it, PendingIntent.FLAG_IMMUTABLE) })
      .setAutoCancel(true)
      .build()
  }

  private fun isAppOnScreen(): Boolean {
    val process = RunningAppProcessInfo()
    ActivityManager.getMyMemoryState(process)
    return process.importance == RunningAppProcessInfo.IMPORTANCE_FOREGROUND
  }

  private fun savedNotice(): Notice? {
    val json = JSONObject(saved.getString(NOTICE, null) ?: return null)
    val days = json.getJSONArray("days")
    return Notice(
      days = List(days.length(), days::getInt),
      hour = json.getInt("hour"),
      title = json.getString("title"),
      text = json.getString("text"),
      channel = json.getString("channel")
    )
  }

  // ReminderNotice in src/reminder.ts.
  private class Notice(val days: List<Int>, val hour: Int, val title: String, val text: String, val channel: String) {
    // Days count from 1 January 1970 in the phone's own calendar.
    fun timeOn(day: Int): Long = Calendar.getInstance().run {
      clear()
      set(1970, Calendar.JANUARY, 1, hour, 0)
      add(Calendar.DAY_OF_MONTH, day)
      timeInMillis
    }
  }

  companion object {
    const val REMIND = "com.tokyovo.wonderlab.REMIND"
    private const val CHANNEL = "review"
    private const val MESSAGE_ID = 1
    private const val NOTICE = "notice"
    private const val LAST_SHOWN = "lastShown"
    private const val DAY_MS = 86_400_000L
    private const val LATEST_MS = 3 * 3_600_000L
    private const val NAVY = 0xFF243E73.toInt()
  }
}

// Android daily reminder. Does nothing useful in a browser: check isAndroidApp() first.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import type { Routine } from '../shared/contracts';

// One fixed ID, so setting up again replaces the reminder instead of adding another.
const REMINDER_ID = 1;

export const isAndroidApp = () => Capacitor.isNativePlatform();

export async function getReminderTime(): Promise<string | null> {
  const { notifications } = await LocalNotifications.getPending();
  const found = notifications.find((n) => n.id === REMINDER_ID);
  if (!found) return null;
  const time = (found.extra as { time?: unknown } | undefined)?.time;
  return typeof time === 'string' ? time : null;
}

export async function setReminder(routine: Routine, time: string): Promise<'set' | 'denied' | 'invalid'> {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!match) return 'invalid';
  let { display } = await LocalNotifications.checkPermissions();
  if (display !== 'granted') ({ display } = await LocalNotifications.requestPermissions());
  if (display !== 'granted') return 'denied';
  await cancelReminder();
  await LocalNotifications.schedule({
    notifications: [{
      id: REMINDER_ID,
      title: routine.label,
      body: 'Tap to see what to do.',
      schedule: { on: { hour: Number(match[1]), minute: Number(match[2]) }, allowWhileIdle: true },
      extra: { routineId: routine.id, time },
    }],
  });
  return 'set';
}

export async function cancelReminder(): Promise<void> {
  await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
}

/** Calls open() with the screen to show when a reminder is tapped. */
export function onReminderTap(routines: readonly Routine[], open: (path: string) => void): () => void {
  const handle = LocalNotifications.addListener('localNotificationActionPerformed', ({ notification }) => {
    const id = (notification.extra as { routineId?: unknown } | undefined)?.routineId;
    open(routines.some((r) => r.id === id) ? '/app/routine/' : '/app/');
  });
  return () => { void handle.then((h) => h.remove()); };
}

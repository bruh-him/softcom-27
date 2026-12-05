// The only code that talks to Android notifications. Does nothing in a browser.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import type { MyData } from '../core/myData';
import { planReminders, type Screen } from '../core/reminders';

const CHANNEL = 'my-helper';
const OPEN_KEY = 'my-helper.open';
export const OPEN_EVENT = 'my-helper-open';

export const isAndroidApp = () => Capacitor.isNativePlatform();

export async function cancelReminders(): Promise<void> {
  const pending = (await LocalNotifications.getPending()).notifications;
  if (pending.length) await LocalNotifications.cancel({ notifications: pending.map(({ id }) => ({ id })) });
}

/** Replaces everything scheduled with the plan for this data. ask=true may show Android permission screens. */
export async function reschedule(data: MyData, ask: boolean): Promise<'set' | 'denied'> {
  let { display } = await LocalNotifications.checkPermissions();
  if (display !== 'granted' && ask) ({ display } = await LocalNotifications.requestPermissions());
  if (display !== 'granted') return 'denied';

  await cancelReminders();
  await LocalNotifications.createChannel({ id: CHANNEL, name: 'My Helper reminders', importance: 5, vibration: true });
  const exact = ask || (await LocalNotifications.checkExactNotificationSetting()).exact_alarm === 'granted';
  const notifications = planReminders(data, new Date()).map((r) => ({
    id: r.id, channelId: CHANNEL, title: r.title, body: r.body,
    schedule: { at: r.at, allowWhileIdle: true }, isExactNotification: exact, extra: { open: r.open },
  }));
  if (notifications.length) await LocalNotifications.schedule({ notifications });
  return 'set';
}

/** Remembers which panel a tapped reminder asked for, and tells an open screen. */
export function onReminderTap(goHome: () => void): () => void {
  const handle = LocalNotifications.addListener('localNotificationActionPerformed', ({ notification }) => {
    const open = (notification.extra as { open?: unknown } | undefined)?.open;
    if (open === 'family' || open === 'habits' || open === 'places') sessionStorage.setItem(OPEN_KEY, open);
    goHome();
    window.dispatchEvent(new Event(OPEN_EVENT));
  });
  return () => { void handle.then((h) => h.remove()); };
}

export function takeRequestedScreen(): Screen | null {
  const value = sessionStorage.getItem(OPEN_KEY) as Screen | null;
  sessionStorage.removeItem(OPEN_KEY);
  return value;
}

// Android reminders. Times are chosen by the app from the onboarding answers, never typed by the person.
// Does nothing useful in a browser: check isAndroidApp() first.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications, type LocalNotificationSchema } from '@capacitor/local-notifications';
import { planDays, type DayAnswers, type Plan } from '../core/reminderPlan';
import type { Routine } from '../shared/contracts';

const KEY = 'my-helper.reminders';
const CHANNEL = 'routine';
const DAYS = 30;
const OLD_ID = 1; // The single daily reminder of version 1.0.
const TEST_ID = 2;

export type Saved = { answers: DayAnswers; plan: Plan; on: boolean; doneOn?: string };

export const isAndroidApp = () => Capacitor.isNativePlatform();

export function readSaved(): Saved | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null;
    return s && s.answers && s.plan ? s : null;
  } catch {
    return null;
  }
}
const write = (s: Saved) => localStorage.setItem(KEY, JSON.stringify(s));

const pad = (n: number) => String(n).padStart(2, '0');
export const localDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// One stable ID per calendar date, so rescheduling replaces instead of adding.
const dayId = (date: string) => 1000 + Math.round(Date.parse(date) / 86_400_000);

async function allowed(ask: boolean): Promise<boolean> {
  let { display } = await LocalNotifications.checkPermissions();
  if (display !== 'granted' && ask) ({ display } = await LocalNotifications.requestPermissions());
  return display === 'granted';
}

async function notification(routine: Routine, id: number, at: Date, askExact: boolean): Promise<LocalNotificationSchema> {
  // Importance 5 makes Android show the reminder as a pop-up.
  await LocalNotifications.createChannel({ id: CHANNEL, name: 'Routine reminders', importance: 5, vibration: true });
  const exact = askExact || (await LocalNotifications.checkExactNotificationSetting()).exact_alarm === 'granted';
  return {
    id,
    channelId: CHANNEL,
    title: routine.label,
    body: 'Tap to see what to do.',
    schedule: { at, allowWhileIdle: true },
    isExactNotification: exact,
    extra: { routineId: routine.id },
  };
}

async function cancelAll(): Promise<void> {
  const { notifications } = await LocalNotifications.getPending();
  if (notifications.length) await LocalNotifications.cancel({ notifications: notifications.map(({ id }) => ({ id })) });
}

/** Schedules the next 30 days from the saved answers. askExact may open Android's "Alarms & reminders" screen. */
async function schedule(routine: Routine, saved: Saved, askExact: boolean): Promise<void> {
  const now = new Date();
  const days = Array.from({ length: DAYS }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i));
  const plan = planDays(saved.answers, days.map(localDate), saved.plan, Math.random);
  write({ ...saved, plan });
  await cancelAll();
  const notifications: LocalNotificationSchema[] = [];
  for (const day of days) {
    const date = localDate(day);
    const minute = plan[date];
    if (minute === undefined || date === saved.doneOn) continue;
    const at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), Math.floor(minute / 60), minute % 60);
    if (at > now) notifications.push(await notification(routine, dayId(date), at, askExact));
  }
  if (notifications.length) await LocalNotifications.schedule({ notifications });
}

export async function turnOn(routine: Routine, answers: DayAnswers): Promise<'set' | 'denied' | 'no_free_time'> {
  const previous = readSaved();
  const saved: Saved = { answers, plan: previous?.plan ?? {}, on: true, doneOn: previous?.doneOn };
  if (Object.keys(planDays(answers, ['2000-01-01'], {}, () => 0)).length === 0) return 'no_free_time';
  if (!(await allowed(true))) return 'denied';
  await schedule(routine, saved, true);
  return 'set';
}

export async function turnOff(): Promise<void> {
  const saved = readSaved();
  if (saved) write({ ...saved, on: false });
  await cancelAll();
  await LocalNotifications.cancel({ notifications: [{ id: OLD_ID }] });
}

/** Call when the app opens, to keep 30 days scheduled. */
export async function topUp(routine: Routine): Promise<void> {
  const saved = readSaved();
  if (saved?.on && (await allowed(false))) await schedule(routine, saved, false);
}

/** No more reminders today once the routine is done. */
export async function stopForToday(date: string): Promise<void> {
  const saved = readSaved();
  if (saved) write({ ...saved, doneOn: date });
  await LocalNotifications.cancel({ notifications: [{ id: dayId(date) }, { id: TEST_ID }] });
}

export async function sendTest(routine: Routine): Promise<boolean> {
  if (!(await allowed(true))) return false;
  const at = new Date(Date.now() + 60_000);
  await LocalNotifications.schedule({ notifications: [await notification(routine, TEST_ID, at, true)] });
  return true;
}

/** Calls open() with the screen to show when a reminder is tapped. */
export function onReminderTap(routines: readonly Routine[], open: (path: string) => void): () => void {
  const handle = LocalNotifications.addListener('localNotificationActionPerformed', ({ notification }) => {
    const id = (notification.extra as { routineId?: unknown } | undefined)?.routineId;
    open(routines.some((r) => r.id === id) ? '/app/routine/' : '/app/');
  });
  return () => { void handle.then((h) => h.remove()); };
}

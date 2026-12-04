'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { isAndroidApp, onReminderTap } from '../notifications/reminders';
import { routines } from '../shared/fixtures';

/** Inside the Android app: skip the download page and open the routine from a reminder. */
export function NativeBridge() {
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (isAndroidApp()) return onReminderTap(routines, (to) => router.push(to));
  }, [router]);

  useEffect(() => {
    if (isAndroidApp() && path === '/') router.replace('/app/');
  }, [path, router]);

  return null;
}
